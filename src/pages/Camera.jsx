import { useState } from "react";
import { Camera as CameraIcon, ScanLine, FileText, QrCode } from "lucide-react";

export default function Camera() {
  const [scanState, setScanState] = useState("idle");
  const [scanText, setScanText] = useState("");
  const [autoDetect, setAutoDetect] = useState(true);

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 h-[85vh] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Scanner & Camera</h1>
          <p className="text-gray-500 mt-1">Digitize records and scan referrals instantly.</p>
        </div>
      </div>

      <div className="flex-1 bg-black rounded-3xl overflow-hidden relative shadow-2xl">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-64 h-64 border-2 border-white/40 rounded-3xl relative">
            <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-blue-500 rounded-tl-xl"></div>
            <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-blue-500 rounded-tr-xl"></div>
            <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-blue-500 rounded-bl-xl"></div>
            <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-blue-500 rounded-br-xl"></div>
            
            <div className="absolute inset-0 bg-blue-500/10 animate-pulse"></div>
            <div className="absolute top-0 left-0 right-0 h-1 bg-blue-500 animate-[scan_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-6">
          <button 
            onClick={() => {
              setScanState("scanning");
              setScanText("Locating QR Code...");
              setTimeout(() => {
                setScanState("success");
                setScanText("Patient Found: Ramesh Kumar (PAT-8492)");
                setTimeout(() => setScanState("idle"), 3000);
              }, 2000);
            }}
            className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
              <QrCode size={24} />
            </div>
            <span className="text-xs font-medium">QR Lookup</span>
          </button>
          
          <button 
            onClick={() => {
              setScanState("scanning");
              setScanText("Capturing & Running OCR...");
              setTimeout(() => {
                setScanState("success");
                setScanText("Text Extracted: BP 140/90, Sugar 110");
                setTimeout(() => setScanState("idle"), 3000);
              }, 2500);
            }}
            className="flex flex-col items-center gap-2 text-white cursor-pointer"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur flex items-center justify-center border-4 border-white active:scale-95 transition-transform">
              <CameraIcon size={32} className="text-white" />
            </div>
            <span className="text-xs font-bold shadow-sm">Capture</span>
          </button>
          
          <button 
            onClick={() => {
              setScanState("scanning");
              setScanText("Scanning Lab Report...");
              setTimeout(() => {
                setScanState("success");
                setScanText("Lab Report Digitized & Saved.");
                setTimeout(() => setScanState("idle"), 3000);
              }, 2000);
            }}
            className="flex flex-col items-center gap-2 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur flex items-center justify-center border border-white/20">
              <FileText size={24} />
            </div>
            <span className="text-xs font-medium">Scan Lab Report</span>
          </button>
        </div>
        
        <div className="absolute top-6 right-6">
          <button 
            onClick={() => setAutoDetect(!autoDetect)}
            className={`px-4 py-2 bg-black/50 backdrop-blur rounded-lg text-white text-sm font-medium border flex items-center gap-2 transition-colors cursor-pointer ${autoDetect ? 'border-green-400 text-green-400' : 'border-white/20'}`}
          >
            <ScanLine size={16} /> Auto-detect: {autoDetect ? "ON" : "OFF"}
          </button>
        </div>

        {scanState !== "idle" && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="bg-white p-6 rounded-2xl shadow-2xl flex flex-col items-center gap-4 animate-in zoom-in-95">
              {scanState === "scanning" ? (
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              ) : (
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                  <ScanLine size={24} />
                </div>
              )}
              <p className="font-semibold text-gray-900 text-lg text-center max-w-[200px]">{scanText}</p>
            </div>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes scan {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(256px); }
        }
      `}</style>
    </div>
  );
}
