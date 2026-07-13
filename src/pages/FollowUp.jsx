import { useState } from "react";
import { Calendar, Clock, CheckCircle, AlertCircle, Search, Filter } from "lucide-react";

export default function FollowUp() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const [records, setRecords] = useState([
    { id: 1, name: "Srinivas Reddy", date: "Today, 10:00 AM", type: "BP Monitor", status: "pending", risk: "high" },
    { id: 2, name: "Lakshmi Devi", date: "Tomorrow, 09:30 AM", type: "Sugar Test", status: "upcoming", risk: "medium" },
    { id: 3, name: "Ramesh Babu", date: "2 days ago", type: "General Checkup", status: "missed", risk: "high" },
    { id: 4, name: "Venkatesh", date: "Today, 11:15 AM", type: "Medication Refill", status: "completed", risk: "low" },
  ]);

  const handleMarkCompleted = (id) => {
    setRecords(records.map(r => r.id === id ? { ...r, status: "completed" } : r));
  };

  const filtered = records.filter(r => {
    if (activeTab === "upcoming") return r.status === "upcoming" || r.status === "pending";
    if (activeTab === "missed") return r.status === "missed";
    return r.status === "completed";
  });

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Follow-up Care</h1>
          <p className="text-gray-500 mt-1">Manage patient visits and ensure continuity of care.</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={(e) => {
              const btn = e.currentTarget;
              const originalContent = btn.innerHTML;
              btn.innerHTML = '<div class="w-4 h-4 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div> Syncing...';
              btn.disabled = true;
              setTimeout(() => {
                btn.innerHTML = '✓ Synced';
                setTimeout(() => {
                  btn.innerHTML = originalContent;
                  btn.disabled = false;
                }, 2000);
              }, 1500);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium shadow-sm cursor-pointer disabled:opacity-50"
          >
            <Calendar size={16} /> Sync Calendar
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center bg-gray-50/50">
          <div className="flex bg-gray-100 p-1 rounded-lg w-full md:w-auto">
            <button 
              className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'upcoming' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('upcoming')}
            >
              Upcoming
            </button>
            <button 
              className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'missed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('missed')}
            >
              Missed
            </button>
            <button 
              className={`flex-1 md:flex-none px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${activeTab === 'completed' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}
              onClick={() => setActiveTab('completed')}
            >
              Completed
            </button>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input type="text" placeholder="Search patients..." className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
            </div>
            <button className="px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50">
              <Filter size={16} />
            </button>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No records found for this category.</div>
          ) : (
            filtered.map(record => (
              <div key={record.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${record.status === 'missed' ? 'bg-red-100 text-red-600' : record.status === 'completed' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}`}>
                    {record.status === 'missed' ? <AlertCircle size={20} /> : record.status === 'completed' ? <CheckCircle size={20} /> : <Clock size={20} />}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                      {record.name}
                      <span className={`w-2 h-2 rounded-full ${record.risk === 'high' ? 'bg-red-500' : record.risk === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                    </h3>
                    <p className="text-sm text-gray-500">{record.type} · {record.date}</p>
                  </div>
                </div>
                
                <div className="flex gap-2 w-full md:w-auto">
                  {record.status !== 'completed' && (
                    <button 
                      onClick={() => handleMarkCompleted(record.id)}
                      className="flex-1 md:flex-none px-4 py-2 bg-green-50 text-green-700 hover:bg-green-100 font-medium text-sm rounded-lg transition-colors border border-green-200/50"
                    >
                      Mark Completed
                    </button>
                  )}
                  {record.status === 'missed' && (
                    <button 
                      onClick={() => {
                        const btn = document.getElementById(`sms-btn-${record.id}`);
                        if(btn) {
                          btn.innerText = "Sending...";
                          btn.disabled = true;
                          setTimeout(() => {
                            btn.innerText = "SMS Sent ✓";
                            btn.className = "flex-1 md:flex-none px-4 py-2 bg-green-50 text-green-700 font-medium text-sm rounded-lg border border-green-200 transition-colors";
                          }, 1500);
                        }
                      }}
                      id={`sms-btn-${record.id}`}
                      className="flex-1 md:flex-none px-4 py-2 bg-white text-gray-700 hover:bg-gray-50 font-medium text-sm rounded-lg transition-colors border border-gray-200 cursor-pointer disabled:opacity-50"
                    >
                      Send SMS Reminder
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
