import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { VILLAGES } from "../lib/villages";
import { subscribeToPatients } from "../lib/patientsApi";

const createIcon = (color, isPatient = false) => {
  return L.divIcon({
    className: "custom-icon",
    html: `<div style="background-color: ${color}; width: ${isPatient ? '14px' : '24px'}; height: ${isPatient ? '14px' : '24px'}; border-radius: 50%; border: ${isPatient ? '2px' : '3px'} solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: isPatient ? [14, 14] : [24, 24],
    iconAnchor: isPatient ? [7, 7] : [12, 12],
    popupAnchor: isPatient ? [0, -7] : [0, -12],
  });
};

const RISK_COLORS = {
  green: "#16A34A",
  yellow: "#EAB308",
  red: "#DC2626",
  default: "#9CA3AF"
};

// Simple pseudo-random generator to ensure consistent scatter positions for demo data
const seededRandom = (seed) => {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
};

export default function VillageMap() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    return subscribeToPatients(setPatients);
  }, []);

  const getVillageData = (villageName) => {
    const villagePatients = patients.filter(p => p.village === villageName);
    const total = villagePatients.length;
    
    if (total === 0) return { total: 0, highRisk: 0, dominant: "default" };

    let green = 0, yellow = 0, red = 0;
    villagePatients.forEach(p => {
      if (p.riskLevel === "green") green++;
      if (p.riskLevel === "yellow") yellow++;
      if (p.riskLevel === "red") red++;
    });

    const highRisk = red + yellow;
    let dominant = "green";
    if (red > green && red >= yellow) dominant = "red";
    else if (yellow > green) dominant = "yellow";

    // If red + yellow > 5, this triggers the resource recommendation
    const needsResources = highRisk > 5;

    return { total, highRisk, dominant, needsResources };
  };

  const centerLat = 12.7925;
  const centerLng = 80.1200;

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-3xl font-semibold">Patient Level Hotspot Map</h2>
        <div className="flex gap-4 text-sm font-medium bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#DC2626]"></div> High Risk</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#EAB308]"></div> Moderate</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#16A34A]"></div> Low Risk</div>
        </div>
      </div>
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 h-[600px] w-full overflow-hidden">
        <MapContainer center={[centerLat, centerLng]} zoom={12} style={{ height: "100%", width: "100%", borderRadius: "8px" }}>
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          />
          {/* Individual Patient Markers */}
          {patients.map((p, idx) => {
            const village = VILLAGES.find(v => v.name === p.village);
            if (!village) return null;

            // Generate a consistent scatter based on patient ID or index
            const randLat = seededRandom(idx * 2) - 0.5;
            const randLng = seededRandom(idx * 2 + 1) - 0.5;
            // Scatter radius ~2-3km (0.02 degrees)
            const pLat = village.lat + (randLat * 0.03);
            const pLng = village.lng + (randLng * 0.03);

            const icon = createIcon(RISK_COLORS[p.riskLevel || 'default'], true);

            return (
              <Marker key={p.id} position={[pLat, pLng]} icon={icon}>
                <Popup>
                  <div className="p-1 min-w-[150px]">
                    <h3 className="font-bold text-sm mb-1">{p.name}</h3>
                    <p className="m-0 text-xs text-gray-600">{p.age} y/o {p.gender}</p>
                    <p className="m-0 text-xs text-gray-600 mb-2">Village: {p.village}</p>
                    <div className={`text-xs font-semibold px-2 py-1 inline-block rounded ${p.riskLevel === 'red' ? 'bg-red-100 text-red-700' : p.riskLevel === 'yellow' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                      {p.riskLevel === 'red' ? 'High Risk' : p.riskLevel === 'yellow' ? 'Moderate Risk' : 'Low Risk'}
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
          
          {/* Village Aggregate Outlines (Optional Context) */}
          {VILLAGES.map((v) => {
            const data = getVillageData(v.name);
            if (data.total === 0) return null;
            return (
              <Marker key={`agg-${v.name}`} position={[v.lat, v.lng]} opacity={0.6}>
                <Popup>
                  <div className="p-1">
                    <h3 className="font-bold text-lg">{v.name} Center</h3>
                    <p className="m-0 text-sm">Total Screened: <strong>{data.total}</strong></p>
                    <p className="m-0 text-sm text-red-600">High Risk (Red/Yellow): <strong>{data.highRisk}</strong></p>
                    {data.needsResources && (
                      <div className="mt-2 text-xs font-semibold text-yellow-800 bg-yellow-100 p-2 rounded border border-yellow-200">
                        ⚠ Recommend: additional screening camp, extra BP machines.
                      </div>
                    )}
                  </div>
                </Popup>
              </Marker>
            )
          })}
        </MapContainer>
      </div>
    </div>
  );
}
