import { useState } from "react";
import { useAuth } from "../lib/AuthContext";
import { Activity, Calendar, FileUp, Clock, AlertTriangle, FileText, UploadCloud, ChevronRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function PatientDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data for patient
  const patientData = {
    name: user?.name || "Ramesh Kumar",
    id: "P-8472",
    age: 45,
    bloodGroup: "O+",
    lastScreening: "2023-10-12",
    riskStatus: "Moderate Risk",
    history: [
      { id: 1, date: "2023-10-12", type: "Full Screening", result: "Hypertension detected. Advised follow-up.", doctor: "Dr. Aravind" },
      { id: 2, date: "2023-04-05", type: "Vitals Check", result: "BP slightly elevated (135/85).", doctor: "ASHA Worker Sunita" },
      { id: 3, date: "2022-11-20", type: "Initial Registration", result: "Base vitals recorded. Healthy.", doctor: "PHC Admin" }
    ],
    appointments: [
      { id: 1, date: "2023-10-25", time: "10:00 AM", doctor: "Dr. Aravind", type: "Follow-up", status: "Upcoming" }
    ],
    files: [
      { id: 1, name: "blood_test_oct23.pdf", date: "2023-10-14", size: "1.2 MB" },
      { id: 2, name: "old_prescription.jpg", date: "2023-04-06", size: "850 KB" }
    ]
  };

  const [uploadedFiles, setUploadedFiles] = useState(patientData.files);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = (e) => {
    e.preventDefault();
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      const newFile = {
        id: Date.now(),
        name: `new_record_${Date.now()}.pdf`,
        date: new Date().toISOString().split('T')[0],
        size: "2.4 MB"
      };
      setUploadedFiles([newFile, ...uploadedFiles]);
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto space-y-6 pb-24">
      {/* Header Profile Section */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-2xl font-bold">
            {patientData.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{patientData.name}</h1>
            <p className="text-gray-500 text-sm flex items-center gap-2">
              <span>ID: {patientData.id}</span>
              <span>•</span>
              <span>{patientData.age} Years</span>
              <span>•</span>
              <span className="font-medium text-red-500">{patientData.bloodGroup}</span>
            </p>
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl border border-orange-100 flex items-center gap-2 flex-1 md:flex-none justify-center font-medium">
            <AlertTriangle size={18} />
            {patientData.riskStatus}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white rounded-xl border border-gray-100 p-1 shadow-sm overflow-x-auto hide-scrollbar">
        {[
          { id: "overview", label: "Overview", icon: Activity },
          { id: "history", label: "Health History", icon: Clock },
          { id: "appointments", label: "Appointments", icon: Calendar },
          { id: "records", label: "My Records", icon: FileUp }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab.id 
                ? "bg-blue-600 text-white shadow-sm" 
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            }`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 min-h-[400px]">
        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="text-blue-600" size={20} />
                Upcoming Appointments
              </h2>
              {patientData.appointments.length > 0 ? (
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 text-blue-700 p-3 rounded-xl text-center min-w-[70px]">
                      <div className="text-xs font-bold uppercase">{new Date(patientData.appointments[0].date).toLocaleString('default', { month: 'short' })}</div>
                      <div className="text-xl font-black">{new Date(patientData.appointments[0].date).getDate()}</div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{patientData.appointments[0].type} with {patientData.appointments[0].doctor}</h4>
                      <p className="text-gray-500 text-sm flex items-center gap-1 mt-1">
                        <Clock size={14} /> {patientData.appointments[0].time}
                      </p>
                    </div>
                  </div>
                  <button className="bg-white text-blue-600 border border-blue-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-50 transition-colors">
                    Reschedule
                  </button>
                </div>
              ) : (
                <p className="text-gray-500 italic">No upcoming appointments.</p>
              )}
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Activity className="text-green-600" size={20} />
                Recent Health Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Blood Pressure</div>
                  <div className="text-2xl font-bold text-gray-900">135/85 <span className="text-sm font-normal text-gray-500">mmHg</span></div>
                  <div className="text-xs text-orange-600 mt-2 font-medium flex items-center gap-1">
                    <AlertTriangle size={12} /> Slightly Elevated
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">Blood Sugar (F)</div>
                  <div className="text-2xl font-bold text-gray-900">98 <span className="text-sm font-normal text-gray-500">mg/dL</span></div>
                  <div className="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
                    <CheckCircle2 size={12} /> Normal Range
                  </div>
                </div>
                <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
                  <div className="text-sm text-gray-500 mb-1">BMI</div>
                  <div className="text-2xl font-bold text-gray-900">24.5</div>
                  <div className="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
                    <CheckCircle2 size={12} /> Normal Weight
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Medical Timeline</h2>
            <div className="relative border-l-2 border-gray-100 ml-3 md:ml-4 space-y-8 pb-4">
              {patientData.history.map((item, index) => (
                <div key={item.id} className="relative pl-6 md:pl-8">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-100 border-2 border-blue-600"></div>
                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
                      <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{item.type}</h4>
                      <span className="text-sm text-gray-500 font-medium bg-white px-2 py-1 rounded-md border border-gray-100">{item.date}</span>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{item.result}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <User size={14} /> Conducted by {item.doctor}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "appointments" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Manage Appointments</h2>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                Book New
              </button>
            </div>
            
            <div className="space-y-4">
              {patientData.appointments.map(apt => (
                <div key={apt.id} className="border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-300 transition-colors">
                  <div className="flex gap-4">
                    <div className="bg-gray-50 p-3 rounded-xl text-center min-w-[70px] border border-gray-100">
                      <div className="text-xs text-gray-500 uppercase">{new Date(apt.date).toLocaleString('default', { month: 'short' })}</div>
                      <div className="text-xl font-bold text-gray-900">{new Date(apt.date).getDate()}</div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{apt.type}</h4>
                      <p className="text-sm text-gray-600">Doctor: {apt.doctor}</p>
                      <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                        <Clock size={12} /> {apt.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="bg-amber-50 text-amber-700 px-3 py-1 rounded-full text-xs font-medium border border-amber-200">
                      {apt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "records" && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">Upload New Record</h2>
              <div 
                className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer group"
                onClick={handleFileUpload}
              >
                {isUploading ? (
                  <div className="flex flex-col items-center justify-center space-y-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <p className="text-sm font-medium text-blue-600">Uploading securely...</p>
                  </div>
                ) : (
                  <>
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                      <UploadCloud size={24} />
                    </div>
                    <h3 className="text-gray-900 font-medium mb-1">Click to upload or drag and drop</h3>
                    <p className="text-gray-500 text-sm">PDF, JPG, PNG (Max 10MB)</p>
                  </>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4">My Documents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {uploadedFiles.map(file => (
                  <div key={file.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:shadow-md transition-shadow group">
                    <div className="bg-gray-50 text-gray-400 p-3 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <FileText size={24} />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <h4 className="font-medium text-gray-900 text-sm truncate">{file.name}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{file.date} • {file.size}</p>
                    </div>
                    <button className="text-gray-400 hover:text-blue-600 transition-colors">
                      <FileUp size={18} className="rotate-180" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
