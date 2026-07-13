import { useState, useEffect, useRef } from "react";
import { Users, FileText, CheckCircle, Clock, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";
import { subscribeToPatients, updateReferralStatus } from "../lib/patientsApi";
import { seedDemoData } from "../lib/seedData";

export default function DoctorDashboard() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAutoSeeding, setIsAutoSeeding] = useState(false);
  const hasCheckedSeed = useRef(false);

  useEffect(() => {
    const unsub = subscribeToPatients(async (data) => {
      if (data.length === 0 && !hasCheckedSeed.current) {
        hasCheckedSeed.current = true;
        setIsAutoSeeding(true);
        try {
          await seedDemoData();
        } catch (e) {
          console.error("Auto seed failed", e);
        }
        setIsAutoSeeding(false);
      } else {
        hasCheckedSeed.current = true;
        setPatients(data);
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const pendingReferrals = patients.filter(p => p.referralStatus === "pending");
  const highRiskCases = patients.filter(p => p.riskLevel === "red");

  const handleApprove = async (id) => {
    await updateReferralStatus(id, "approved");
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Doctor's Dashboard</h1>
            {isAutoSeeding && (
              <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full animate-pulse flex items-center gap-1 mt-1">
                <span className="w-3 h-3 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></span>
                Seeding Demo Patients...
              </span>
            )}
          </div>
          <p className="text-gray-500 mt-1">Review pending referrals and approve treatments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Pending Referrals", value: loading ? "-" : pendingReferrals.length, icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100" },
          { label: "High Risk Cases", value: loading ? "-" : highRiskCases.length, icon: ShieldAlert, color: "text-red-600", bg: "bg-red-100" },
          { label: "Today's Consultations", value: loading ? "-" : "28", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
          { label: "Prescriptions Written", value: loading ? "-" : "112", icon: FileText, color: "text-green-600", bg: "bg-green-100" }
        ].map((stat, i) => (
          <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${stat.bg} ${stat.color} dark:bg-opacity-20`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-gray-100 dark:border-slate-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Action Required: Pending Referrals</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-slate-800/50 text-gray-500 dark:text-slate-400 text-sm border-b border-gray-100 dark:border-slate-800">
                <th className="p-4 font-medium">Patient</th>
                <th className="p-4 font-medium">Village / Location</th>
                <th className="p-4 font-medium">Risk Score</th>
                <th className="p-4 font-medium">Reason</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800 text-sm">
              {loading ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500 dark:text-slate-400">
                    Loading referrals...
                  </td>
                </tr>
              ) : pendingReferrals.length === 0 ? (
                <tr>
                  <td colSpan="5" className="p-8 text-center text-gray-500 dark:text-slate-400">
                    No pending referrals. You are all caught up!
                  </td>
                </tr>
              ) : (
                pendingReferrals.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/30">
                    <td className="p-4">
                      <p className="font-semibold text-gray-900 dark:text-white">{row.name}</p>
                      <p className="text-xs text-gray-500 dark:text-slate-400">{row.age} yrs • {row.gender}</p>
                    </td>
                    <td className="p-4 text-gray-600 dark:text-slate-400">{row.village}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-bold ${row.riskLevel === 'red' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'}`}>
                        {row.riskScore} PTS
                      </span>
                    </td>
                    <td className="p-4 text-gray-700 dark:text-slate-300">Requires follow-up</td>
                    <td className="p-4 text-right space-x-2">
                      <Link to={`/result/${row.id}`}>
                        <button className="px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 transition-colors">
                          View History
                        </button>
                      </Link>
                      <button 
                        onClick={() => handleApprove(row.id)}
                        className="px-3 py-1.5 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700 inline-flex items-center gap-1 transition-colors"
                      >
                        <CheckCircle size={14} /> Approve
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
