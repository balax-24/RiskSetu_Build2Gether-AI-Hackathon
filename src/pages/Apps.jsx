import { Link } from "react-router-dom";
import { Stethoscope, Building2, Bell, PhoneCall, Bot, FileDown, Camera, Calendar, BookOpen, Activity, LayoutDashboard, Map, Rocket } from "lucide-react";

export default function Apps() {
  const modules = [
    { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Patient Screening", path: "/screening", icon: Activity, color: "text-red-500", bg: "bg-red-100" },
    { title: "GIS Map", path: "/map", icon: Map, color: "text-green-600", bg: "bg-green-100" },
    { title: "Doctor Dashboard", path: "/doctor", icon: Stethoscope, color: "text-indigo-600", bg: "bg-indigo-100" },
    { title: "District Hub", path: "/district", icon: Building2, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "Follow-Up Care", path: "/followup", icon: Calendar, color: "text-teal-600", bg: "bg-teal-100" },
    { title: "Emergency", path: "/emergency", icon: PhoneCall, color: "text-rose-600", bg: "bg-rose-100" },
    { title: "AI Assistant", path: "/ai-assistant", icon: Bot, color: "text-cyan-600", bg: "bg-cyan-100" },
    { title: "Notifications", path: "/notifications", icon: Bell, color: "text-amber-500", bg: "bg-amber-100" },
    { title: "Scanner / OCR", path: "/camera", icon: Camera, color: "text-slate-700", bg: "bg-slate-200" },
    { title: "Digital Health Record", path: "/record", icon: Activity, color: "text-sky-600", bg: "bg-sky-100" },
    { title: "Health Education", path: "/education", icon: BookOpen, color: "text-lime-600", bg: "bg-lime-100" },
    { title: "Export Reports", path: "/reports", icon: FileDown, color: "text-fuchsia-600", bg: "bg-fuchsia-100" },
    { title: "Future Roadmap", path: "/roadmap", icon: Rocket, color: "text-blue-900", bg: "bg-blue-100" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">All Modules</h1>
          <p className="text-gray-500 mt-1">Explore the complete 26-module prototype ecosystem.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {modules.map((m, i) => (
          <Link key={i} to={m.path} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-200 transition-all group flex flex-col items-center text-center gap-3">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${m.bg} ${m.color}`}>
              <m.icon size={28} />
            </div>
            <span className="font-semibold text-gray-800 text-sm">{m.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
