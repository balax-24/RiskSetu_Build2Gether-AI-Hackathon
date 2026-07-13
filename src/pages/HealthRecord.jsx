import { Activity, Clock, ShieldAlert, FileText, CheckCircle } from "lucide-react";
import { useState } from "react";

export default function HealthRecord() {
  const [pdfStatus, setPdfStatus] = useState(null);

  const history = [
    { id: 1, date: "15 Jun 2026", type: "Initial Screening", by: "Sita (ASHA)", notes: "BP highly elevated (165/105). Referred.", icon: ShieldAlert, color: "text-red-500", bg: "bg-red-100" },
    { id: 2, date: "16 Jun 2026", type: "PHC Visit", by: "Dr. Aravind", notes: "Prescribed Amlodipine 5mg. Advised salt restriction.", icon: CheckCircle, color: "text-blue-500", bg: "bg-blue-100" },
    { id: 3, date: "30 Jun 2026", type: "Follow-up", by: "Sita (ASHA)", notes: "BP stabilized (135/85). Patient adhering to meds.", icon: Activity, color: "text-green-500", bg: "bg-green-100" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shrink-0">
            RK
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Ramesh Kumar</h1>
            <p className="text-gray-500">55 yrs • Male • UID: PAT-8492</p>
          </div>
        </div>
        <div className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-lg font-bold text-sm border border-yellow-200">
          Moderate Risk Patient
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-100 pb-2">Latest Vitals</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-gray-500">BP</span> <span className="font-semibold text-gray-900">135/85 mmHg</span></div>
              <div className="flex justify-between"><span className="text-gray-500">BMI</span> <span className="font-semibold text-gray-900">26.4 (Overweight)</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Sugar (RBS)</span> <span className="font-semibold text-gray-900">110 mg/dL</span></div>
            </div>
          </div>
          
          <div className="space-y-3">
            <button 
              onClick={async () => {
                setPdfStatus("generating");
                try {
                  const { default: jsPDF } = await import("jspdf");
                  const doc = new jsPDF();
                  
                  doc.setFontSize(22);
                  doc.text("RiskSetu - Lab Report", 20, 20);
                  
                  doc.setFontSize(12);
                  doc.text("Patient Name: Ramesh Kumar", 20, 40);
                  doc.text("Age: 55 | Gender: Male", 20, 50);
                  doc.text(`UID: PAT-8492`, 20, 60);
                  doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 70);
                  
                  doc.text("Latest Vitals:", 20, 90);
                  doc.text("- Blood Pressure: 135/85 mmHg", 25, 100);
                  doc.text("- BMI: 26.4", 25, 110);
                  doc.text("- Random Blood Sugar: 110 mg/dL", 25, 120);
                  
                  doc.text("Summary:", 20, 140);
                  doc.text("Patient's BP is stabilizing. Advised to continue current", 25, 150);
                  doc.text("medication and maintain salt restriction diet.", 25, 160);
                  
                  doc.save("Lab_Report_PAT-8492.pdf");
                  setPdfStatus("success");
                  setTimeout(() => setPdfStatus(null), 3000);
                } catch (e) {
                  console.error("PDF generation failed:", e);
                  setPdfStatus("error");
                  setTimeout(() => setPdfStatus(null), 3000);
                }
              }}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-50 text-blue-700 rounded-xl font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
            >
              {pdfStatus === "generating" ? (
                <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <><FileText size={18} /> View Full Lab Reports</>
              )}
            </button>
            {pdfStatus === "success" && <p className="text-sm text-green-600 text-center">PDF generated successfully!</p>}
            {pdfStatus === "error" && <p className="text-sm text-red-600 text-center">Failed to generate PDF</p>}
          </div>
        </div>

        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-bold text-gray-900 mb-6 border-b border-gray-100 pb-2 flex items-center gap-2">
            <Clock size={18} className="text-gray-400" /> Digital Health Timeline
          </h3>
          
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {history.map((event, i) => (
              <div key={event.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white ${event.bg} ${event.color} shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm z-10 ml-0 md:ml-auto md:mr-auto md:absolute md:left-1/2`}>
                  <event.icon size={16} />
                </div>
                
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] bg-gray-50 p-4 rounded-xl border border-gray-100 shadow-sm ml-4 md:ml-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-900 text-sm">{event.type}</span>
                    <span className="text-xs text-gray-500 font-medium">{event.date}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">By: {event.by}</p>
                  <p className="text-sm text-gray-700">{event.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
