import { useState } from "react";
import { BookOpen, Video, Heart, Apple, Dumbbell, X, PlayCircle } from "lucide-react";

export default function HealthEducation() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [downloadStatus, setDownloadStatus] = useState({});
  
  const videos = [
    { title: "Understanding Hypertension", duration: "3:45", views: "1.2k", thumb: "bg-red-100", icon: Heart, color: "text-red-500" },
    { title: "Healthy Diet for Diabetes", duration: "5:20", views: "3.4k", thumb: "bg-green-100", icon: Apple, color: "text-green-500" },
    { title: "Simple Daily Exercises", duration: "4:15", views: "850", thumb: "bg-blue-100", icon: Dumbbell, color: "text-blue-500" },
  ];

  const downloadHandout = async (title) => {
    setDownloadStatus(prev => ({ ...prev, [title]: "generating" }));
    try {
      const { default: jsPDF } = await import("jspdf");
      const doc = new jsPDF();
      doc.setFontSize(22);
      doc.setTextColor(37, 99, 235);
      doc.text(title, 20, 30);
      
      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.text("Official Ministry of Health Guidelines", 20, 45);
      
      doc.text("1. Follow advice given by healthcare workers.", 20, 70);
      doc.text("2. Maintain a balanced diet and exercise regularly.", 20, 80);
      doc.text("3. Keep track of your medication schedule.", 20, 90);
      doc.text("4. Ensure regular check-ups at the local PHC.", 20, 100);
      
      doc.save(`RiskSetu_${title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`);
      setDownloadStatus(prev => ({ ...prev, [title]: "success" }));
      setTimeout(() => setDownloadStatus(prev => ({ ...prev, [title]: null })), 3000);
    } catch (e) {
      console.error(e);
      setDownloadStatus(prev => ({ ...prev, [title]: "error" }));
      setTimeout(() => setDownloadStatus(prev => ({ ...prev, [title]: null })), 3000);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 space-y-8 relative">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Health Education</h1>
          <p className="text-gray-500 mt-1">Resources for health workers to share with patients.</p>
        </div>
      </div>

      {activeVideo && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-black w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl border border-gray-800 animate-in zoom-in-95">
            <div className="flex justify-between items-center p-4 border-b border-gray-800 bg-gray-900">
              <h3 className="text-white font-semibold">{activeVideo.title}</h3>
              <button onClick={() => setActiveVideo(null)} className="text-gray-400 hover:text-white cursor-pointer"><X size={24} /></button>
            </div>
            <div className="aspect-video bg-gray-900 flex items-center justify-center relative group">
              <PlayCircle size={64} className="text-white/50 group-hover:text-white group-hover:scale-110 transition-all cursor-pointer" />
              <div className="absolute bottom-4 left-4 right-4 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full w-1/3 bg-blue-500"></div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-sm p-8 text-white">
          <BookOpen size={40} className="mb-4 text-blue-200" />
          <h2 className="text-2xl font-bold mb-2">Counseling Guidebook</h2>
          <p className="text-blue-100 mb-6">Access standard WHO and MoHFW guidelines for counseling high-risk NCD patients in local languages.</p>
          <button 
            onClick={() => downloadHandout("Counseling Guidebook")}
            className="bg-white text-blue-700 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-50 transition-colors cursor-pointer flex items-center justify-center gap-2 min-w-[180px]"
            disabled={downloadStatus["Counseling Guidebook"] === "generating"}
          >
            {downloadStatus["Counseling Guidebook"] === "generating" ? (
              <><div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div> Downloading...</>
            ) : downloadStatus["Counseling Guidebook"] === "success" ? (
              <><span className="text-green-600">✓ Downloaded</span></>
            ) : downloadStatus["Counseling Guidebook"] === "error" ? (
              <><span className="text-red-600">Failed</span></>
            ) : (
              "Download Guidebook"
            )}
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-center space-y-4">
          <h2 className="text-lg font-bold text-gray-900">Quick Patient Handouts (PDF)</h2>
          <ul className="space-y-3">
            {['Salt Reduction Tips (Telugu)', 'Foot Care for Diabetics (Hindi)', 'Quit Smoking Factsheet (English)'].map((doc, i) => (
              <li 
                key={i} 
                onClick={() => downloadHandout(doc)}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100 group"
              >
                <span className="text-sm font-medium text-gray-700">{doc}</span>
                <button 
                  className="text-blue-600 text-sm font-bold group-hover:underline flex items-center gap-2"
                  disabled={downloadStatus[doc] === "generating"}
                >
                  {downloadStatus[doc] === "generating" ? (
                    <><div className="w-3 h-3 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>...</>
                  ) : downloadStatus[doc] === "success" ? (
                    <span className="text-green-600">✓</span>
                  ) : downloadStatus[doc] === "error" ? (
                    <span className="text-red-600">Failed</span>
                  ) : (
                    "Download"
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Video className="text-gray-400" /> Educational Videos
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <div 
              key={i} 
              onClick={() => setActiveVideo(v)}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group cursor-pointer"
            >
              <div className={`h-40 ${v.thumb} flex items-center justify-center relative`}>
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <v.icon className={v.color} size={24} />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded font-medium">
                  {v.duration}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{v.title}</h3>
                <p className="text-xs text-gray-500 mt-1">{v.views} views • MoHFW Approved</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
