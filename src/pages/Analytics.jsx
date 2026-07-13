import { useEffect, useState } from "react";
import { subscribeToPatients } from "../lib/patientsApi";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const RISK_COLORS = {
  green: "#16A34A",
  yellow: "#EAB308",
  red: "#DC2626",
};

export default function Analytics() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    return subscribeToPatients(setPatients);
  }, []);

  const riskData = patients.reduce(
    (acc, p) => {
      acc[p.riskLevel] = (acc[p.riskLevel] || 0) + 1;
      return acc;
    },
    { green: 0, yellow: 0, red: 0 }
  );

  const pieData = [
    { name: "Low (Green)", value: riskData.green, color: RISK_COLORS.green },
    { name: "Moderate (Yellow)", value: riskData.yellow, color: RISK_COLORS.yellow },
    { name: "High (Red)", value: riskData.red, color: RISK_COLORS.red },
  ].filter((d) => d.value > 0);

  const villageDataRaw = patients.reduce((acc, p) => {
    acc[p.village] = (acc[p.village] || 0) + 1;
    return acc;
  }, {});
  const villageData = Object.keys(villageDataRaw).map((name) => ({ name, count: villageDataRaw[name] }));

  const genderDataRaw = patients.reduce((acc, p) => {
    acc[p.gender] = (acc[p.gender] || 0) + 1;
    return acc;
  }, {});
  const genderData = Object.keys(genderDataRaw).map((name) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), count: genderDataRaw[name] }));

  const ageDataRaw = { "<30": 0, "30-45": 0, "45-60": 0, "60+": 0 };
  patients.forEach((p) => {
    if (p.age < 30) ageDataRaw["<30"]++;
    else if (p.age <= 45) ageDataRaw["30-45"]++;
    else if (p.age <= 60) ageDataRaw["45-60"]++;
    else ageDataRaw["60+"]++;
  });
  const ageData = Object.keys(ageDataRaw).map((name) => ({ name, count: ageDataRaw[name] }));

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <h2 className="text-3xl font-semibold mb-6">Analytics Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium mb-4">Risk Level Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium mb-4">Patients per Village</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={villageData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: "#f3f4f6" }} />
                <Bar dataKey="count" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium mb-4">Gender Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={genderData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: "#f3f4f6" }} />
                <Bar dataKey="count" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-medium mb-4">Age Bracket Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageData}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip cursor={{ fill: "#f3f4f6" }} />
                <Bar dataKey="count" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
