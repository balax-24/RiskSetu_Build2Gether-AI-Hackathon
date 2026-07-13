// riskEngine.js
// Pure, deterministic, rule-based NCD risk scoring engine.
// No API calls, no side effects — every output is fully explainable from its inputs.
// Guideline-aligned thresholds (WHO / ICMR-style NCD risk stratification), NOT a trained ML model.
// See RiskSetu_Project_Spec.md §6 for full rule documentation.

/**
 * @typedef {Object} ScreeningInput
 * @property {number} age
 * @property {'male'|'female'|'other'} gender
 * @property {number} systolicBP
 * @property {number} diastolicBP
 * @property {number} bmi
 * @property {number|null} waistCm
 * @property {boolean} smoking
 * @property {boolean} alcohol
 * @property {'low'|'moderate'|'high'} activityLevel
 * @property {boolean} familyHistory
 * @property {string[]} symptoms
 * @property {number} distanceToPhcKm
 * @property {number} priorMissedVisits
 * @property {string} occupation
 */

export const SYMPTOM_OPTIONS = [
  { id: "chest_pain", label: "Chest pain / discomfort" },
  { id: "excessive_thirst", label: "Excessive thirst or urination" },
  { id: "blurred_vision", label: "Blurred vision" },
  { id: "numbness", label: "Numbness or tingling (hands/feet)" },
  { id: "shortness_of_breath", label: "Shortness of breath" },
  { id: "fatigue", label: "Unusual fatigue" },
];

const HIGH_DROPOUT_OCCUPATIONS = ["daily-wage", "farmer", "construction", "agriculture"];

/**
 * Checks for physiologically implausible entries BEFORE scoring.
 * Returns a warning string, or null if data looks plausible.
 */
export function checkDataQuality(input) {
  const { systolicBP, diastolicBP, bmi, age } = input;

  if (systolicBP != null && diastolicBP != null && systolicBP < diastolicBP) {
    return "BP values appear swapped (systolic is lower than diastolic) — please recheck.";
  }
  if (systolicBP > 220 || systolicBP < 70) {
    return "Systolic BP reading looks unusual — please recheck the measurement.";
  }
  if (diastolicBP > 140 || diastolicBP < 40) {
    return "Diastolic BP reading looks unusual — please recheck the measurement.";
  }
  if (bmi < 12 || bmi > 60) {
    return "BMI looks unusual for the height/weight entered — please recheck.";
  }
  if (age < 1 || age > 120) {
    return "Age entry looks unusual — please recheck.";
  }
  return null;
}

/**
 * Core scoring function. Returns { score, factors } where factors is a list
 * of { label, points } contributing to the score — the raw material for the
 * explainability UI.
 */
function computeScore(input) {
  const factors = [];
  let score = 0;

  const add = (label, points) => {
    score += points;
    factors.push({ label, points });
  };

  // Age
  if (input.age > 60) {
    add("Age over 60", 2);
  } else if (input.age > 45) {
    add("Age over 45", 1);
  }

  // BMI
  if (input.bmi >= 30) {
    add("Obesity (BMI ≥ 30)", 2);
  } else if (input.bmi >= 25) {
    add("Overweight (BMI ≥ 25)", 1);
  }

  // Blood pressure
  const sys = input.systolicBP;
  const dia = input.diastolicBP;
  if (sys >= 160 || dia >= 100) {
    add("Stage 2 Hypertension (BP ≥ 160/100)", 3);
  } else if (sys >= 140 || dia >= 90) {
    add("Stage 1 Hypertension (BP ≥ 140/90)", 2);
  }

  // Smoking
  if (input.smoking) {
    add("Tobacco use", 1);
  }

  // Family history
  if (input.familyHistory) {
    add("Family history of NCDs", 1);
  }

  // Waist circumference
  if (input.waistCm) {
    const threshold = input.gender === "female" ? 80 : 90;
    if (input.waistCm > threshold) {
      add("Elevated waist circumference", 1);
    }
  }

  // Symptoms
  if (input.symptoms && input.symptoms.length > 0) {
    add(`Symptom(s) present: ${input.symptoms.length}`, 2);
  }

  // Activity level
  if (input.activityLevel === "low") {
    add("Low physical activity", 1);
  }

  return { score, factors };
}

function levelFromScore(score) {
  if (score >= 6) return "red";
  if (score >= 3) return "yellow";
  return "green";
}

const RECOMMENDATIONS = {
  green: "Routine monitoring. Re-screen in 3 months.",
  yellow: "Refer to PHC within 7 days.",
  red: "Urgent — same-day referral to PHC recommended.",
};

const LEVEL_SENTENCE = {
  green: "Overall risk classified as LOW.",
  yellow: "Overall risk classified as MODERATE.",
  red: "Overall risk classified as HIGH.",
};

/**
 * Builds a normalized list of { label, weight } where weight is a % of total
 * score contributed by that factor — this is what renders as "+35% High BP" etc.
 */
function buildExplainabilityFactors(factors, score) {
  if (score === 0) return [];
  return factors
    .map((f) => ({
      label: f.label,
      weight: Math.round((f.points / score) * 100),
    }))
    .sort((a, b) => b.weight - a.weight);
}

/**
 * Template-based doctor summary generator (NOT an LLM call — deterministic NLG).
 */
function generateDoctorSummary(input, level, factors) {
  const conditionPhrases = [];
  const sys = input.systolicBP;
  const dia = input.diastolicBP;

  if (sys >= 140 || dia >= 90) conditionPhrases.push("uncontrolled hypertension");
  if (input.bmi >= 30) conditionPhrases.push("obesity");
  else if (input.bmi >= 25) conditionPhrases.push("overweight status");
  if (input.smoking) conditionPhrases.push("tobacco use");
  if (input.familyHistory) conditionPhrases.push("family history of NCDs");
  if (input.symptoms && input.symptoms.length > 0) conditionPhrases.push("reported symptoms");

  const conditionsList =
    conditionPhrases.length === 0
      ? "no major risk factors identified on screening"
      : conditionPhrases.length === 1
      ? conditionPhrases[0]
      : conditionPhrases.slice(0, -1).join(", ") + ", and " + conditionPhrases[conditionPhrases.length - 1];

  return `${input.age}-year-old ${input.gender} with ${conditionsList}. ${LEVEL_SENTENCE[level]} ${RECOMMENDATIONS[level]}`;
}

/**
 * Rule-based dropout / missed-follow-up estimate. Explicitly a heuristic,
 * never presented as a validated clinical prediction.
 */
function computeDropoutRisk(input) {
  let base = 10;

  if (input.distanceToPhcKm > 10) base += 25;
  else if (input.distanceToPhcKm > 5) base += 15;

  base += Math.min(input.priorMissedVisits * 20, 40);

  if (input.age > 65 || input.age < 25) base += 10;

  const occ = (input.occupation || "").toLowerCase();
  if (HIGH_DROPOUT_OCCUPATIONS.some((o) => occ.includes(o))) base += 15;

  return Math.min(base, 95);
}

/**
 * Main entry point. Runs data quality check + scoring + all derived outputs.
 * @param {ScreeningInput} input
 * @returns {{
 *   score: number,
 *   level: 'green'|'yellow'|'red',
 *   factors: {label:string, weight:number}[],
 *   recommendation: string,
 *   doctorSummary: string,
 *   dropoutRiskPct: number,
 *   dataQualityWarning: string|null
 * }}
 */
export function runRiskEngine(input) {
  const dataQualityWarning = checkDataQuality(input);
  const { score, factors } = computeScore(input);
  const level = levelFromScore(score);
  const explainFactors = buildExplainabilityFactors(factors, score);
  const doctorSummary = generateDoctorSummary(input, level, factors);
  const dropoutRiskPct = computeDropoutRisk(input);

  return {
    score,
    level,
    factors: explainFactors,
    recommendation: RECOMMENDATIONS[level],
    doctorSummary,
    dropoutRiskPct,
    dataQualityWarning,
  };
}
