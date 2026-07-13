import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Zap, Layers, Radio } from "lucide-react";
import AppLogo from "../components/AppLogo";

const STATS = [
  { value: "77%", label: "of deaths in India are NCD-related", note: "Public health data" },
  { value: "<60 sec", label: "per patient screening", note: "Prototype benchmark" },
  { value: "3", label: "risk tiers, fully explainable", note: "Green / Yellow / Red" },
  { value: "Live", label: "CHW-to-district sync", note: "Real-time via Firestore" },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Explainable Risk, Not a Black Box",
    desc: "Every classification shows exactly which factors drove it — built for CHW and clinician trust.",
  },
  {
    icon: Zap,
    title: "Under 60 Seconds Per Patient",
    desc: "A guided wizard built for field conditions — large touch targets, minimal typing.",
  },
  {
    icon: Layers,
    title: "Beyond the Referral",
    desc: "Predicts follow-up dropout risk so CHWs can re-engage patients before they fall out of care.",
  },
  {
    icon: Radio,
    title: "Real-Time District Visibility",
    desc: "Screenings sync instantly to a live dashboard — village-level hotspots, not monthly reports.",
  },
];

export default function Landing() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-medblue-50 to-white dark:from-slate-950 dark:to-slate-900 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center opacity-0 animate-fade-in-up">
          <div className="inline-block bg-medblue-100 dark:bg-blue-900/50 text-medblue-700 dark:text-blue-200 text-xs font-semibold px-3 py-1 rounded-full mb-6 transition-transform hover:scale-105 cursor-pointer">
            MiniAI MedTech Hackathon — Build2Gether
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight flex flex-col items-center gap-4">
            <AppLogo className="w-20 h-20 sm:w-24 sm:h-24 transform transition-transform hover:scale-105 hover:rotate-3 duration-300 drop-shadow-2xl" withText={false} />
            RiskSetu
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Empowering Community Health Workers with AI-assisted, explainable
            early detection of chronic disease risk — in rural and underserved India.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <Link
              to="/screening"
              className="inline-flex items-center gap-2 bg-medblue-600 hover:bg-medblue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-md hover:shadow-lg"
            >
              Start Screening <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-semibold px-6 py-3 rounded-xl transition-all hover:scale-105 shadow-sm hover:shadow-md"
            >
              View Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="max-w-6xl mx-auto px-6 -mt-2 pb-16 opacity-0 animate-fade-in-delayed">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {STATS.map((s, index) => (
            <div key={s.label} className="bg-white dark:bg-slate-900 rounded-xl shadow-card hover:shadow-cardhover transition-shadow p-5 text-center transform hover:-translate-y-1 duration-300" style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}>
              <div className="text-2xl sm:text-3xl font-extrabold text-medblue-600 dark:text-blue-400">{s.value}</div>
              <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{s.label}</div>
              <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-24 opacity-0 animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white text-center mb-2">
          A complete screening-to-follow-up pipeline
        </h2>
        <p className="text-center text-slate-500 dark:text-slate-400 mb-10 max-w-xl mx-auto">
          Not just a risk calculator — a decision-support platform for the entire NCD care journey.
        </p>
        <div className="grid sm:grid-cols-2 gap-5">
          {FEATURES.map(({ icon: Icon, title, desc }, idx) => (
            <div key={title} className="bg-white dark:bg-slate-900 rounded-xl shadow-card hover:shadow-cardhover transition-all duration-300 p-6 transform hover:-translate-y-1">
              <div className="w-10 h-10 rounded-lg bg-medblue-50 dark:bg-slate-800 text-medblue-600 dark:text-blue-400 flex items-center justify-center mb-4 transition-transform hover:scale-110">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1.5">{title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
