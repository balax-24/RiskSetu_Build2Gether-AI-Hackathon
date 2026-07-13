import { useState } from "react";
import { PhoneCall, AlertOctagon, MapPin, Navigation, Ambulance, CheckCircle2 } from "lucide-react";

export default function Emergency() {
  const [callStatus, setCallStatus] = useState("idle"); // idle, calling, dispatched
  const [navTarget, setNavTarget] = useState(null);

  const emergencies = [
    { id: 1, type: "Suspected Stroke", time: "10 mins ago", location: "Kalluru Village", status: "Ambulance Dispatched" },
    { id: 2, type: "Severe Chest Pain", time: "1 hour ago", location: "Pulicherla", status: "Admitted at PHC" },
  ];

  const handleCall = () => {
    setCallStatus("calling");
    setTimeout(() => {
      setCallStatus("dispatched");
      setTimeout(() => setCallStatus("idle"), 4000);
    }, 2000);
  };

  const handleNav = (target) => {
    setNavTarget(target);
    setTimeout(() => setNavTarget(null), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6 relative">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          <AlertOctagon className="text-red-600" size={32} />
          Emergency Response
        </h1>
      </div>

      {navTarget && (
        <div className="absolute top-0 left-0 right-0 z-50 flex justify-center animate-in slide-in-from-top-10">
          <div className="bg-gray-900 text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-xl">
            <Navigation size={18} className="text-blue-400" />
            <span className="font-medium">Opening Maps for navigation to {navTarget}...</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-red-600 rounded-2xl shadow-lg p-6 text-white flex flex-col items-center justify-center text-center space-y-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Ambulance size={120} />
          </div>
          <div className="relative z-10 w-full">
            <h2 className="text-2xl font-bold mb-2">Call Ambulance</h2>
            <p className="text-red-100 mb-6">Dispatch an emergency vehicle to the current GPS location instantly.</p>
            
            <button 
              onClick={handleCall}
              disabled={callStatus !== "idle"}
              className="w-full bg-white text-red-600 font-bold text-lg py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-sm cursor-pointer disabled:opacity-90 disabled:cursor-default"
            >
              {callStatus === "idle" && <><PhoneCall size={24} /> 108 Emergency</>}
              {callStatus === "calling" && <><div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div> Connecting...</>}
              {callStatus === "dispatched" && <><CheckCircle2 size={24} className="text-green-600" /> <span className="text-green-700">Ambulance Dispatched!</span></>}
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900">Nearest Facilities (GPS)</h2>
          
          <div className="space-y-4">
            <div className="flex items-start justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex gap-3">
                <div className="mt-1"><MapPin className="text-blue-600" size={20} /></div>
                <div>
                  <h3 className="font-semibold text-gray-900">Pulicherla Primary Health Centre</h3>
                  <p className="text-sm text-gray-500">4.2 km away · Open 24/7</p>
                  <div className="mt-2 flex gap-2">
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded uppercase tracking-wide">Doctors Available</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleNav("Pulicherla PHC")}
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer"
              >
                <Navigation size={20} />
              </button>
            </div>
            
            <div className="flex items-start justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex gap-3">
                <div className="mt-1"><MapPin className="text-blue-600" size={20} /></div>
                <div>
                  <h3 className="font-semibold text-gray-900">District Hospital, Chittoor</h3>
                  <p className="text-sm text-gray-500">22.5 km away · Tertiary Care</p>
                  <div className="mt-2 flex gap-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-semibold rounded uppercase tracking-wide">ICU Available</span>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleNav("District Hospital")}
                className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 cursor-pointer"
              >
                <Navigation size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-bold text-gray-900">Recent Emergency Referrals</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {emergencies.map((e) => (
            <div key={e.id} className="p-6 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{e.type}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                  <span className="flex items-center gap-1"><AlertOctagon size={14} /> {e.time}</span>
                  <span className="flex items-center gap-1"><MapPin size={14} /> {e.location}</span>
                </div>
              </div>
              <span className={`px-3 py-1 text-xs font-semibold rounded-full ${e.status.includes("Admitted") ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {e.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
