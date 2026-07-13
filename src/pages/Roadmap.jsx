import { Clock, ShieldCheck, Smartphone, Globe, Stethoscope, BrainCircuit, Activity } from "lucide-react";

export default function Roadmap() {
  const items = [
    {
      title: "ABDM Integration",
      description: "Seamlessly link patient records with India's Ayushman Bharat Digital Mission (ABHA IDs) for persistent, portable health records.",
      icon: ShieldCheck,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "SMS Reminders",
      description: "Automated local-language SMS alerts to patients for upcoming PHC follow-ups and medication adherence.",
      icon: Smartphone,
      color: "text-green-600",
      bg: "bg-green-100"
    },
    {
      title: "Multi-Language & Voice Input",
      description: "Tamil, Hindi, and Telugu UI support. Voice-to-text data entry allowing CHWs to speak findings naturally.",
      icon: Globe,
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Telemedicine Handoff",
      description: "Direct video-consultation link for Red-level patients to speak with a district doctor immediately from the CHW's device.",
      icon: Stethoscope,
      color: "text-red-600",
      bg: "bg-red-100"
    },
    {
      title: "Validated ML Risk Model",
      description: "Transitioning from heuristic rule-engine to a clinically-validated ML model trained on local district epidemiological data.",
      icon: BrainCircuit,
      color: "text-indigo-600",
      bg: "bg-indigo-100"
    },
    {
      title: "Doctor-Facing Dashboard",
      description: "A specialized portal for PHC doctors to review inbound referrals, triage cases, and update outcomes.",
      icon: Activity,
      color: "text-teal-600",
      bg: "bg-teal-100"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-10">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Platform Roadmap</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          The prototype demonstrates the core risk-screening workflow. Here is what we are building next for the production release.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.bg} ${item.color}`}>
                <Icon size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
