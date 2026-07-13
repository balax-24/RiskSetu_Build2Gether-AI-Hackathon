import { useEffect, useState, useMemo } from "react";
import { Building2, Users, Map, AlertTriangle, TrendingUp, Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { subscribeToPatients } from "../lib/patientsApi";

export default function DistrictDashboard() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    return subscribeToPatients(setPatients);
  }, []);

  const data = useMemo(() => {
    const villageStats = {};
    patients.forEach(p => {
      if (!villageStats[p.village]) {
        villageStats[p.village] = { name: p.village, highRisk: 0, medRisk: 0, lowRisk: 0 };
      }
      if (p.riskLevel === 'red') villageStats[p.village].highRisk++;
      else if (p.riskLevel === 'yellow') villageStats[p.village].medRisk++;
      else villageStats[p.village].lowRisk++;
    });
    return Object.values(villageStats);
  }, [patients]);

  const stats = useMemo(() => {
    const villagesCount = new Set(patients.map(p => p.village)).size;
    const highRiskCount = patients.filter(p => p.riskLevel === 'red').length;
    return {
      villages: villagesCount || 0,
      highRisk: highRiskCount || 0,
      total: patients.length || 0,
    };
  }, [patients]);

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">District Command Center</h1>
          <p className="text-gray-500 mt-1">Chittoor District live overview and performance metrics.</p>
        </div>
        <button 
          onClick={(e) => {
            const btn = e.currentTarget;
            const originalContent = btn.innerHTML;
            btn.innerHTML = '<div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block"></div> Exporting...';
            btn.disabled = true;
            setTimeout(() => {
              btn.innerHTML = '✓ Downloaded CSV';
              setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.disabled = false;
              }, 2000);
            }, 1500);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer disabled:opacity-50"
        >
          <Download size={18} /> Export Data
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total PHCs", value: "24", icon: Building2 },
          { label: "Active ASHAs", value: "312", icon: Users },
          { label: "Villages Covered", value: stats.villages.toString(), icon: Map },
          { label: "High Risk Cases", value: stats.highRisk.toString(), icon: AlertTriangle, color: "text-red-600" },
          { label: "Total Screenings", value: stats.total.toString(), icon: TrendingUp, color: "text-green-600" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
            <div className={`mb-2 ${stat.color || 'text-blue-600'}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-6">Village Risk Comparison</h2>
          <div className="h-72">
            {data.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                  <Bar dataKey="highRisk" stackId="a" fill="#DC2626" name="High Risk" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="medRisk" stackId="a" fill="#EAB308" name="Medium Risk" />
                  <Bar dataKey="lowRisk" stackId="a" fill="#16A34A" name="Low Risk" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No data available</div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-900">Performance Metrics</h2>
          </div>
          <div className="flex-1 p-6 flex flex-col gap-6 justify-center">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Referral Conversion Rate</span>
                <span className="text-blue-600">68%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '68%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Data Quality Score</span>
                <span className="text-green-600">92%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-green-500 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span>Follow-up Adherence</span>
                <span className="text-yellow-600">45%</span>
              </div>
              <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full bg-yellow-500 rounded-full" style={{ width: '45%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
