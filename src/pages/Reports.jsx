import { useState } from "react";
import { FileDown, Printer, FileSpreadsheet, FileIcon, Calendar } from "lucide-react";
import jsPDF from "jspdf";
import { getPatients } from "../lib/patientsApi";

export default function Reports() {
  const [downloading, setDownloading] = useState("");

  const handleDownloadPDF = async () => {
    setDownloading("pdf");
    try {
      const doc = new jsPDF();
      doc.setFontSize(20);
      doc.setTextColor(37, 99, 235);
      doc.text("RiskSetu - Daily Village Summary", 20, 30);
      
      doc.setFontSize(12);
      doc.setTextColor(30, 41, 59);
      doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 20, 50);
      
      doc.text("This report summarizes the daily screenings conducted by health workers.", 20, 70);
      
      const patients = await getPatients();
      const highRisk = patients.filter(p => p.riskLevel === 'red').length;
      
      doc.text(`Total Screenings: ${patients.length}`, 20, 90);
      doc.text(`High Risk (Red): ${highRisk}`, 20, 110);
      
      doc.save("RiskSetu_Daily_Summary.pdf");
    } catch (e) {
      console.error(e);
    }
    setDownloading("");
  };

  const handleDownloadCSV = async () => {
    setDownloading("csv");
    try {
      const patients = await getPatients();
      const csvRows = [];
      const headers = ["Name", "Age", "Gender", "Village", "Risk Level", "Score"];
      csvRows.push(headers.join(","));
      
      patients.forEach(p => {
        csvRows.push([
          `"${p.name}"`, 
          p.age, 
          p.gender, 
          `"${p.village}"`, 
          p.riskLevel, 
          p.riskScore
        ].join(","));
      });
      
      const blob = new Blob([csvRows.join("\n")], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.setAttribute("hidden", "");
      a.setAttribute("href", url);
      a.setAttribute("download", "RiskSetu_Patient_List.csv");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) {
      console.error(e);
    }
    setDownloading("");
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reports Generation</h1>
          <p className="text-gray-500 mt-1">Export clinical and operational data in multiple formats.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Standard Reports</h2>
          
          <div className="space-y-3">
            <button 
              onClick={handleDownloadPDF}
              disabled={downloading === "pdf"}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors group disabled:opacity-50"
            >
              <div className="flex items-center gap-4">
                <div className="bg-red-100 text-red-600 p-2 rounded-lg"><FileIcon size={20} /></div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 group-hover:text-blue-700">
                    {downloading === "pdf" ? "Generating..." : "Daily Village Summary"}
                  </p>
                  <p className="text-xs text-gray-500">PDF • Aggregated daily screenings</p>
                </div>
              </div>
              <FileDown size={18} className="text-gray-400 group-hover:text-blue-600" />
            </button>
            
            <button 
              onClick={handleDownloadCSV}
              disabled={downloading === "csv"}
              className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-colors group disabled:opacity-50"
            >
              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-600 p-2 rounded-lg"><FileSpreadsheet size={20} /></div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900 group-hover:text-blue-700">
                    {downloading === "csv" ? "Generating..." : "Weekly Patient Line List"}
                  </p>
                  <p className="text-xs text-gray-500">CSV • Detailed patient-level data</p>
                </div>
              </div>
              <FileDown size={18} className="text-gray-400 group-hover:text-blue-600" />
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Custom Export</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <div className="relative">
                <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input type="text" placeholder="Last 30 Days" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Select Filters</label>
              <select className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white">
                <option>High Risk Patients Only</option>
                <option>All Screened Patients</option>
                <option>Pending Referrals</option>
              </select>
            </div>
            
            <div className="pt-2 flex gap-3">
              <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-white border border-gray-200 text-gray-700 font-semibold py-2 rounded-lg hover:bg-gray-50 transition-colors">
                <Printer size={16} /> Print
              </button>
              <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-colors">
                <FileDown size={16} /> Download
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
