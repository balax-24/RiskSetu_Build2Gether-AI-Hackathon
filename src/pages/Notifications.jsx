import { useState } from "react";
import { Bell, Activity, FileText, Calendar, CheckCircle, X } from "lucide-react";

export default function Notifications() {
  const [notifs, setNotifs] = useState([
    { id: 1, type: "urgent", icon: Activity, title: "High Risk Referral Pending", time: "10 mins ago", desc: "Dr. Aravind hasn't reviewed Ramesh Kumar's referral yet. Please follow up." },
    { id: 2, type: "reminder", icon: Calendar, title: "Follow-up Visit Today", time: "2 hours ago", desc: "Lakshmi Devi is scheduled for a BP checkup at 10:00 AM." },
    { id: 3, type: "system", icon: CheckCircle, title: "Offline Sync Complete", time: "5 hours ago", desc: "14 records have been successfully synchronized with the central server." },
    { id: 4, type: "info", icon: FileText, title: "New Lab Reports Available", time: "1 day ago", desc: "Blood work for patient UID PAT-8492 has been uploaded." },
  ]);

  const handleMarkAllRead = () => {
    setNotifs([]);
  };

  const handleDismiss = (id) => {
    setNotifs(notifs.filter(n => n.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
            <Bell className="text-blue-600" size={32} />
            Notifications {notifs.length > 0 && <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{notifs.length}</span>}
          </h1>
          <p className="text-gray-500 mt-1">Stay updated on patient care and system status.</p>
        </div>
        {notifs.length > 0 && (
          <button 
            onClick={handleMarkAllRead}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100 overflow-hidden">
        {notifs.length === 0 ? (
          <div className="p-12 text-center text-gray-500">
            <Bell size={48} className="mx-auto mb-4 text-gray-300" />
            <h3 className="font-bold text-lg text-gray-900">All caught up!</h3>
            <p>You have no new notifications.</p>
          </div>
        ) : (
          notifs.map(n => (
            <div key={n.id} className="p-5 flex gap-4 hover:bg-gray-50/50 transition-colors cursor-pointer group relative">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${n.type === 'urgent' ? 'bg-red-100 text-red-600' : n.type === 'reminder' ? 'bg-yellow-100 text-yellow-600' : n.type === 'system' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                <n.icon size={20} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors pr-6">{n.title}</h3>
                  <span className="text-xs font-medium text-gray-500">{n.time}</span>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{n.desc}</p>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); handleDismiss(n.id); }}
                className="absolute top-4 right-4 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
