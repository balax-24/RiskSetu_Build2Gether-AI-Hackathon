import { useState } from "react";
import { VILLAGE_NAMES } from "../lib/villages";
import { createPatient } from "../lib/patientsApi";
import { runRiskEngine } from "../lib/riskEngine";

const generateRandomPatient = () => {
  const age = Math.floor(Math.random() * 60) + 20;
  const gender = Math.random() > 0.5 ? "male" : "female";
  const village = VILLAGE_NAMES[Math.floor(Math.random() * VILLAGE_NAMES.length)];
  
  const isHighRisk = Math.random() > 0.6;
  const isModRisk = Math.random() > 0.5;

  let systolicBP = Math.floor(Math.random() * (139 - 110 + 1)) + 110;
  let diastolicBP = Math.floor(Math.random() * (89 - 70 + 1)) + 70;
  let bmi = (Math.random() * (24.9 - 18.5) + 18.5).toFixed(1);

  let smoking = false;
  let familyHistory = false;
  let symptoms = [];

  if (isHighRisk) {
    systolicBP = Math.floor(Math.random() * (180 - 160 + 1)) + 160;
    diastolicBP = Math.floor(Math.random() * (110 - 100 + 1)) + 100;
    bmi = (Math.random() * (40 - 30) + 30).toFixed(1);
    smoking = true;
    familyHistory = true;
    symptoms = ["chest-pain"];
  } else if (isModRisk) {
    systolicBP = Math.floor(Math.random() * (159 - 140 + 1)) + 140;
    diastolicBP = Math.floor(Math.random() * (99 - 90 + 1)) + 90;
    bmi = (Math.random() * (29.9 - 25) + 25).toFixed(1);
    familyHistory = Math.random() > 0.5;
  }

  const heightCm = Math.floor(Math.random() * (180 - 150 + 1)) + 150;
  const weightKg = (parseFloat(bmi) * Math.pow(heightCm / 100, 2)).toFixed(1);

  const input = {
    age,
    gender,
    systolicBP,
    diastolicBP,
    bmi: parseFloat(bmi),
    smoking,
    alcohol: false,
    activityLevel: isHighRisk ? "low" : "moderate",
    familyHistory,
    symptoms,
    distanceToPhcKm: Math.floor(Math.random() * 15) + 1,
    priorMissedVisits: Math.floor(Math.random() * 3),
    occupation: "farmer"
  };

  const riskResult = runRiskEngine(input);

  return {
    name: `Demo Patient ${Math.floor(Math.random() * 1000)}`,
    village,
    phone: "9876543210",
    heightCm,
    weightKg,
    ...input,
    riskScore: riskResult.score,
    riskLevel: riskResult.level,
    riskFactors: riskResult.factors,
    recommendation: riskResult.recommendation,
    doctorSummary: riskResult.doctorSummary,
    dropoutRiskPct: riskResult.dropoutRiskPct,
    referralStatus: "pending"
  };
};

export default function Admin() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSeed = async () => {
    setLoading(true);
    setStatus("Seeding 30 patients...");
    try {
      const promises = [];
      for (let i = 0; i < 30; i++) {
        promises.push(createPatient(generateRandomPatient()));
      }
      await Promise.all(promises);
      setStatus("Successfully seeded 30 patients.");
    } catch (err) {
      console.error(err);
      setStatus("Error seeding data: " + err.message);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>
      <p className="mb-4 text-gray-600">Use this page to manage the prototype database.</p>
      
      <div className="bg-white p-6 rounded shadow border border-gray-200">
        <h2 className="text-xl font-semibold mb-2">Seed Demo Data</h2>
        <p className="text-sm text-gray-500 mb-4">
          Generates 30 random patients with varied risk levels and assigns them to the demo villages.
        </p>
        <button
          onClick={handleSeed}
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
        >
          {loading ? "Seeding..." : "Seed Data"}
        </button>
        {status && <p className="mt-4 font-medium text-green-700">{status}</p>}
      </div>
    </div>
  );
}
