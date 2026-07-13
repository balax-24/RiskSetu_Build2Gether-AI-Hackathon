import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Download } from "lucide-react";
import { subscribeToPatients } from "../lib/patientsApi";
import { VILLAGE_NAMES } from "../lib/villages";
import RiskBadge from "../components/RiskBadge";

export default function PatientList() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [villageFilter, setVillageFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  useEffect(() => {
    const unsub = subscribeToPatients((data) => {
      setPatients(data);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      if (search && !p.name?.toLowerCase().includes(search.toLowerCase())) return false;
      if (villageFilter !== "all" && p.village !== villageFilter) return false;
      if (riskFilter !== "all" && p.riskLevel !== riskFilter) return false;
      return true;
    });
  }, [patients, search, villageFilter, riskFilter]);

  const exportToCSV = () => {
    if (filtered.length === 0) return;
    const headers = ["Name,Age,Gender,Village,RiskLevel,ReferralStatus"];
    const rows = filtered.map(p => 
      `"${p.name || ''}",${p.age || ''},${p.gender || ''},"${p.village || ''}",${p.riskLevel || ''},${p.referralStatus || ''}`
    );
    const csvContent = headers.concat(rows).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `RiskSetu_Patients_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Patient Records</h1>
        <button 
          onClick={exportToCSV}
          disabled={filtered.length === 0}
          className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            className="w-full h-11 pl-10 pr-4 rounded-lg border border-slate-300 focus:border-medblue-500 outline-none text-sm"
            placeholder="Search by name…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="h-11 px-3 rounded-lg border border-slate-300 text-sm"
          value={villageFilter}
          onChange={(e) => setVillageFilter(e.target.value)}
        >
          <option value="all">All Villages</option>
          {VILLAGE_NAMES.map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
        <select
          className="h-11 px-3 rounded-lg border border-slate-300 text-sm"
          value={riskFilter}
          onChange={(e) => setRiskFilter(e.target.value)}
        >
          <option value="all">All Risk Levels</option>
          <option value="red">High Risk</option>
          <option value="yellow">Moderate Risk</option>
          <option value="green">Low Risk</option>
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-card overflow-hidden">
        {loading ? (
          <p className="text-center text-slate-400 py-12 text-sm">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="text-center text-slate-400 py-12 text-sm">No matching patients.</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-100">
                <th className="px-6 py-3 font-semibold">Name</th>
                <th className="px-6 py-3 font-semibold">Age / Gender</th>
                <th className="px-6 py-3 font-semibold">Village</th>
                <th className="px-6 py-3 font-semibold">Risk</th>
                <th className="px-6 py-3 font-semibold">Referral</th>
                <th className="px-6 py-3 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-6 py-3.5 font-medium text-slate-800">{p.name}</td>
                  <td className="px-6 py-3.5 text-slate-500">{p.age} / {p.gender}</td>
                  <td className="px-6 py-3.5 text-slate-500">{p.village}</td>
                  <td className="px-6 py-3.5"><RiskBadge level={p.riskLevel} /></td>
                  <td className="px-6 py-3.5 text-slate-500 capitalize">{p.referralStatus}</td>
                  <td className="px-6 py-3.5 text-right">
                    <Link to={`/result/${p.id}`} className="text-medblue-600 font-semibold text-xs">View →</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
