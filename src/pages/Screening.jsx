import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Check, AlertTriangle, Loader2, Mic } from "lucide-react";
import { VILLAGE_NAMES } from "../lib/villages";
import { runRiskEngine, checkDataQuality, SYMPTOM_OPTIONS } from "../lib/riskEngine";
import { createPatient } from "../lib/patientsApi";

const STEPS = ["Patient", "Vitals", "Lifestyle", "Symptoms", "Follow-up", "Analyze"];

const ANALYZE_CHECKLIST = [
  "Checking Blood Pressure",
  "Checking BMI",
  "Checking Family History",
  "Checking Lifestyle Factors",
  "Generating Clinical Recommendation",
];

const initialForm = {
  name: "",
  age: "",
  gender: "male",
  village: VILLAGE_NAMES[0],
  phone: "",
  occupation: "",
  systolicBP: "",
  diastolicBP: "",
  heightCm: "",
  weightKg: "",
  waistCm: "",
  smoking: false,
  alcohol: false,
  activityLevel: "moderate",
  familyHistory: false,
  symptoms: [],
  distanceToPhcKm: "",
  priorMissedVisits: "0",
};

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function VoiceInput({ onResult }) {
  const [isListening, setIsListening] = useState(false);
  
  if (!SpeechRecognition) return null;

  const startListening = (e) => {
    e.preventDefault();
    if (isListening) return;
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      onResult(text);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    
    recognition.start();
  };

  return (
    <button 
      onClick={startListening} 
      className={`p-1.5 rounded-md transition-colors ${isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}
      title="Dictate with Voice"
      type="button"
    >
      <Mic className="w-3.5 h-3.5" />
    </button>
  );
}

function Field({ label, children, required, onVoiceInput }) {
  return (
    <label className="block mb-4">
      <div className="flex justify-between items-end mb-1.5">
        <span className="block text-sm font-medium text-slate-700">
          {label} {required && <span className="text-riskred">*</span>}
        </span>
        {onVoiceInput && <VoiceInput onResult={onVoiceInput} />}
      </div>
      {children}
    </label>
  );
}

const inputCls =
  "w-full h-12 px-4 rounded-lg border border-slate-300 focus:border-medblue-500 focus:ring-2 focus:ring-medblue-100 outline-none text-base";

export default function Screening() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState(initialForm);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzeIdx, setAnalyzeIdx] = useState(0);
  const [qualityWarning, setQualityWarning] = useState(null);
  const [forceProceed, setForceProceed] = useState(false);
  const [error, setError] = useState(null);

  const bmi = useMemo(() => {
    const h = parseFloat(form.heightCm);
    const w = parseFloat(form.weightKg);
    if (!h || !w) return null;
    const m = h / 100;
    return +(w / (m * m)).toFixed(1);
  }, [form.heightCm, form.weightKg]);

  const set = (key) => (e) => {
    const val = e?.target ? (e.target.type === "checkbox" ? e.target.checked : e.target.value) : e;
    setForm((f) => ({ ...f, [key]: val }));
  };

  const toggleSymptom = (id) => {
    setForm((f) => ({
      ...f,
      symptoms: f.symptoms.includes(id) ? f.symptoms.filter((s) => s !== id) : [...f.symptoms, id],
    }));
  };

  const canGoNext = () => {
    if (step === 0) return form.name && form.age && form.village;
    if (step === 1) return form.systolicBP && form.diastolicBP && form.heightCm && form.weightKg;
    if (step === 4) return form.distanceToPhcKm !== "";
    return true;
  };

  const buildInput = () => ({
    age: parseInt(form.age, 10),
    gender: form.gender,
    systolicBP: parseInt(form.systolicBP, 10),
    diastolicBP: parseInt(form.diastolicBP, 10),
    bmi: bmi ?? 0,
    waistCm: form.waistCm ? parseFloat(form.waistCm) : null,
    smoking: form.smoking,
    alcohol: form.alcohol,
    activityLevel: form.activityLevel,
    familyHistory: form.familyHistory,
    symptoms: form.symptoms,
    distanceToPhcKm: parseFloat(form.distanceToPhcKm) || 0,
    priorMissedVisits: parseInt(form.priorMissedVisits, 10) || 0,
    occupation: form.occupation,
  });

  const goToAnalyze = () => {
    const input = buildInput();
    const warning = checkDataQuality(input);
    if (warning && !forceProceed) {
      setQualityWarning(warning);
      return;
    }
    setQualityWarning(null);
    setStep(5);
    runAnalysis(input);
  };

  const runAnalysis = async (input) => {
    setAnalyzing(true);
    setError(null);
    setAnalyzeIdx(0);

    // Animated checklist (pure UI theater over an instant computation)
    for (let i = 0; i < ANALYZE_CHECKLIST.length; i++) {
      setAnalyzeIdx(i);
      await new Promise((r) => setTimeout(r, 420));
    }

    try {
      const result = runRiskEngine(input);
      const id = await createPatient({
        name: form.name,
        age: input.age,
        gender: input.gender,
        village: form.village,
        phone: form.phone || null,
        occupation: form.occupation || "unspecified",
        systolicBP: input.systolicBP,
        diastolicBP: input.diastolicBP,
        heightCm: parseFloat(form.heightCm),
        weightKg: parseFloat(form.weightKg),
        bmi: input.bmi,
        waistCm: input.waistCm,
        smoking: input.smoking,
        alcohol: input.alcohol,
        activityLevel: input.activityLevel,
        familyHistory: input.familyHistory,
        symptoms: input.symptoms,
        distanceToPhcKm: input.distanceToPhcKm,
        priorMissedVisits: input.priorMissedVisits,
        riskScore: result.score,
        riskLevel: result.level,
        riskFactors: result.factors,
        recommendation: result.recommendation,
        doctorSummary: result.doctorSummary,
        dropoutRiskPct: result.dropoutRiskPct,
        referralStatus: "pending",
      });
      navigate(`/result/${id}`);
    } catch (e) {
      console.error(e);
      setError("Could not save this screening. Check your connection and try again.");
      setAnalyzing(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {STEPS.map((s, i) => (
            <div key={s} className={`text-xs font-medium ${i <= step ? "text-medblue-600" : "text-slate-400"}`}>
              {s}
            </div>
          ))}
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-medblue-600 rounded-full transition-all duration-300"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8">
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-5">Patient Details</h2>
            <Field label="Full name" required onVoiceInput={(t) => setForm(f => ({...f, name: t}))}>
              <input className={inputCls} value={form.name} onChange={set("name")} placeholder="e.g. Lakshmi Devi" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Age" required onVoiceInput={(t) => setForm(f => ({...f, age: t.replace(/[^0-9]/g, '')}))}>
                <input type="number" className={inputCls} value={form.age} onChange={set("age")} placeholder="45" />
              </Field>
              <Field label="Gender" required>
                <select className={inputCls} value={form.gender} onChange={set("gender")}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </Field>
            </div>
            <Field label="Village" required>
              <select className={inputCls} value={form.village} onChange={set("village")}>
                {VILLAGE_NAMES.map((v) => (
                  <option key={v} value={v}>{v}</option>
                ))}
              </select>
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Phone (optional)">
                <input className={inputCls} value={form.phone} onChange={set("phone")} placeholder="98xxxxxxxx" />
              </Field>
              <Field label="Occupation">
                <input className={inputCls} value={form.occupation} onChange={set("occupation")} placeholder="e.g. farmer" />
              </Field>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-5">Vitals</h2>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Systolic BP" required onVoiceInput={(t) => setForm(f => ({...f, systolicBP: t.replace(/[^0-9]/g, '')}))}>
                <input type="number" className={inputCls} value={form.systolicBP} onChange={set("systolicBP")} placeholder="120" />
              </Field>
              <Field label="Diastolic BP" required onVoiceInput={(t) => setForm(f => ({...f, diastolicBP: t.replace(/[^0-9]/g, '')}))}>
                <input type="number" className={inputCls} value={form.diastolicBP} onChange={set("diastolicBP")} placeholder="80" />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Height (cm)" required>
                <input type="number" className={inputCls} value={form.heightCm} onChange={set("heightCm")} placeholder="165" />
              </Field>
              <Field label="Weight (kg)" required>
                <input type="number" className={inputCls} value={form.weightKg} onChange={set("weightKg")} placeholder="68" />
              </Field>
            </div>
            {bmi && (
              <div className="mb-4 px-4 py-3 bg-medblue-50 rounded-lg text-sm text-medblue-700 font-medium">
                Calculated BMI: {bmi}
              </div>
            )}
            <Field label="Waist circumference in cm (optional)">
              <input type="number" className={inputCls} value={form.waistCm} onChange={set("waistCm")} placeholder="90" />
            </Field>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-5">Lifestyle & History</h2>
            <ToggleRow label="Uses tobacco" checked={form.smoking} onChange={set("smoking")} />
            <ToggleRow label="Consumes alcohol" checked={form.alcohol} onChange={set("alcohol")} />
            <ToggleRow
              label="Family history of diabetes / hypertension / heart disease"
              checked={form.familyHistory}
              onChange={set("familyHistory")}
            />
            <Field label="Physical activity level">
              <select className={inputCls} value={form.activityLevel} onChange={set("activityLevel")}>
                <option value="low">Low</option>
                <option value="moderate">Moderate</option>
                <option value="high">High</option>
              </select>
            </Field>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Symptoms</h2>
            <p className="text-sm text-slate-500 mb-4">Select any that apply. Leave blank if none.</p>
            <div className="space-y-2">
              {SYMPTOM_OPTIONS.map((s) => (
                <label
                  key={s.id}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border cursor-pointer transition-colors ${
                    form.symptoms.includes(s.id)
                      ? "border-medblue-500 bg-medblue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="w-5 h-5 accent-medblue-600"
                    checked={form.symptoms.includes(s.id)}
                    onChange={() => toggleSymptom(s.id)}
                  />
                  <span className="text-sm font-medium text-slate-700">{s.label}</span>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-5">Follow-up Context</h2>
            <p className="text-sm text-slate-500 mb-4">
              Used to estimate this patient's likelihood of missing a PHC follow-up.
            </p>
            <Field label="Distance to nearest PHC (km)" required>
              <input
                type="number"
                className={inputCls}
                value={form.distanceToPhcKm}
                onChange={set("distanceToPhcKm")}
                placeholder="6"
              />
            </Field>
            <Field label="Prior missed visits">
              <input
                type="number"
                className={inputCls}
                value={form.priorMissedVisits}
                onChange={set("priorMissedVisits")}
                placeholder="0"
              />
            </Field>
          </div>
        )}

        {step === 5 && (
          <div className="py-6">
            <h2 className="text-xl font-bold text-slate-900 mb-6 text-center">
              {analyzing ? "Analyzing…" : "Analysis Complete"}
            </h2>
            <div className="space-y-3 max-w-sm mx-auto">
              {ANALYZE_CHECKLIST.map((label, i) => (
                <div key={label} className="flex items-center gap-3">
                  {i < analyzeIdx || !analyzing ? (
                    <Check className="w-5 h-5 text-riskgreen shrink-0" />
                  ) : i === analyzeIdx ? (
                    <Loader2 className="w-5 h-5 text-medblue-600 animate-spin shrink-0" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-slate-200 shrink-0" />
                  )}
                  <span className={`text-sm ${i <= analyzeIdx ? "text-slate-700" : "text-slate-400"}`}>{label}</span>
                </div>
              ))}
            </div>
            {error && (
              <div className="mt-6 text-center text-sm text-riskred bg-red-50 rounded-lg py-3 px-4">{error}</div>
            )}
          </div>
        )}

        {/* Data quality warning modal-ish inline block */}
        {qualityWarning && (
          <div className="mt-4 border border-yellow-300 bg-yellow-50 rounded-lg p-4 flex gap-3">
            <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-yellow-800 font-medium">{qualityWarning}</p>
              <div className="mt-3 flex gap-2">
                <button
                  onClick={() => setQualityWarning(null)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-md bg-white border border-yellow-300 text-yellow-800"
                >
                  Let me recheck
                </button>
                <button
                  onClick={() => {
                    setForceProceed(true);
                    setQualityWarning(null);
                    setStep(5);
                    runAnalysis(buildInput());
                  }}
                  className="text-xs font-semibold px-3 py-1.5 rounded-md bg-yellow-600 text-white"
                >
                  Proceed anyway
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Nav buttons */}
        {step < 5 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 disabled:opacity-0"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            {step === 4 ? (
              <button
                onClick={goToAnalyze}
                disabled={!canGoNext()}
                className="flex items-center gap-1 px-6 py-2.5 rounded-lg text-sm font-semibold bg-medblue-600 text-white disabled:bg-slate-200 disabled:text-slate-400"
              >
                Analyze <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canGoNext()}
                className="flex items-center gap-1 px-6 py-2.5 rounded-lg text-sm font-semibold bg-medblue-600 text-white disabled:bg-slate-200 disabled:text-slate-400"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ToggleRow({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between py-3 border-b border-slate-100 cursor-pointer">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input type="checkbox" className="w-5 h-5 accent-medblue-600" checked={checked} onChange={onChange} />
    </label>
  );
}
