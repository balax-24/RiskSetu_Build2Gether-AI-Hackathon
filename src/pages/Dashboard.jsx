import { useEffect, useMemo, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Users, AlertTriangle, ClipboardList, MapPin, Radio } from "lucide-react";
import { subscribeToPatients } from "../lib/patientsApi";
import { seedDemoData } from "../lib/seedData";
import StatCard from "../components/StatCard";
import RiskBadge from "../components/RiskBadge";

function isToday(ts) {
  if (!ts?.toDate) return false;
  const d = ts.toDate();
  const now = new Date();
  return d.toDateString() === now.toDateString();
}

export default function Dashboard() {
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

  const stats = useMemo(() => {
    const today = patients.filter((p) => isToday(p.createdAt));
    const highRisk = patients.filter((p) => p.riskLevel === "red");
    const pendingReferrals = patients.filter((p) => p.riskLevel !== "green" && p.referralStatus === "pending");
    const villages = new Set(patients.map((p) => p.village));
    return {
      today: today.length,
      highRisk: highRisk.length,
      pendingReferrals: pendingReferrals.length,
      villages: villages.size,
    };
  }, [patients]);

  const villageAlerts = useMemo(() => {
    const byVillage = {};
    patients.forEach((p) => {
      if (p.riskLevel === "red" || p.riskLevel === "yellow") {
        byVillage[p.village] = (byVillage[p.village] || 0) + 1;
      }
    });
    return Object.entries(byVillage)
      .filter(([, count]) => count > 5)
      .sort((a, b) => b[1] - a[1]);
  }, [patients]);

  const recent = patients.slice(0, 8);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">District Dashboard</h1>
          {isAutoSeeding && (
            <span className="text-xs font-semibold bg-purple-100 text-purple-700 px-3 py-1 rounded-full animate-pulse flex items-center gap-1">
              <span className="w-3 h-3 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></span>
              Seeding Demo Patients...
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-riskgreen bg-green-50 dark:bg-green-900/30 px-3 py-1.5 rounded-full">
          <Radio className="w-3.5 h-3.5" /> Live sync active
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard label="Today's Screenings" value={stats.today} icon={ClipboardList} />
        <StatCard label="High Risk (Red)" value={stats.highRisk} icon={AlertTriangle} accent="text-riskred" />
        <StatCard label="Pending Referrals" value={stats.pendingReferrals} icon={Users} />
        <StatCard label="Villages Covered" value={stats.villages} icon={MapPin} />
      </div>

      {villageAlerts.length > 0 && (
        <div className="mb-8 space-y-3">
          {villageAlerts.map(([village, count]) => (
            <div key={village} className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-yellow-900">
                  {village}: {count} high-risk patients detected
                </p>
                <p className="text-xs text-yellow-700 mt-0.5">
                  Recommend: additional screening camp, extra BP machines, ASHA worker support.
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Recent Screenings</h2>
          <Link to="/patients" className="text-sm text-medblue-600 font-semibold">View all →</Link>
        </div>
        {loading ? (
          <p className="text-center text-slate-400 py-10 text-sm">Loading…</p>
        ) : recent.length === 0 ? (
          <p className="text-center text-slate-400 py-10 text-sm">
            No screenings yet.{" "}
            <Link to="/screening" className="text-medblue-600 font-semibold">Screen your first patient →</Link>
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recent.map((p) => (
              <div key={p.id} className="flex items-center justify-between px-6 py-3.5">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                  <p className="text-xs text-slate-500">{p.age} yrs · {p.village}</p>
                </div>
                <RiskBadge level={p.riskLevel} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
