import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Download, ArrowLeft, Stethoscope, TrendingDown, Pill, Edit2, Check, X } from "lucide-react";
import jsPDF from "jspdf";
import { QRCodeCanvas } from "qrcode.react";
import { getPatient, updatePatientRecord } from "../lib/patientsApi";
import RiskBadge, { riskColor } from "../components/RiskBadge";

export default function Result() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesInput, setNotesInput] = useState("");
  const [prescriptionsInput, setPrescriptionsInput] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    getPatient(id).then((p) => {
      if (!p) setNotFound(true);
      else {
        setPatient(p);
        setNotesInput(p.doctorSummary || "");
        setPrescriptionsInput(p.prescriptions || "");
      }
      setLoading(false);
    });
  }, [id]);

  const handleSaveNotes = async () => {
    setIsSaving(true);
    await updatePatientRecord(patient.id, { 
      doctorSummary: notesInput, 
      prescriptions: prescriptionsInput 
    });
    setPatient({ ...patient, doctorSummary: notesInput, prescriptions: prescriptionsInput });
    setIsEditingNotes(false);
    setIsSaving(false);
  };

  const downloadPdf = () => {
    if (!patient) return;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 48;
    let y = margin;

    doc.setFontSize(18);
    doc.setTextColor(37, 99, 235);
    doc.text("RiskSetu — Referral Slip", margin, y);
    y += 10;
    doc.setDrawColor(226, 232, 240);
    doc.line(margin, y, 547, y);
    y += 30;

    doc.setFontSize(11);
    doc.setTextColor(30, 41, 59);
    const line = (label, value) => {
      doc.setFont(undefined, "bold");
      doc.text(`${label}:`, margin, y);
      doc.setFont(undefined, "normal");
      doc.text(String(value ?? "-"), margin + 130, y);
      y += 20;
    };

    line("Patient Name", patient.name);
    line("Age / Gender", `${patient.age} / ${patient.gender}`);
    line("Village", patient.village);
    line("Phone", patient.phone || "Not provided");
    y += 8;

    const colorMap = { green: [22, 163, 74], yellow: [234, 179, 8], red: [220, 38, 38] };
    const [r, g, b] = colorMap[patient.riskLevel] || [100, 100, 100];
    doc.setFont(undefined, "bold");
    doc.setTextColor(r, g, b);
    doc.setFontSize(13);
    doc.text(`Risk Level: ${patient.riskLevel?.toUpperCase()} (score ${patient.riskScore})`, margin, y);
    y += 24;

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(11);
    doc.setFont(undefined, "bold");
    doc.text("Contributing Factors:", margin, y);
    y += 18;
    doc.setFont(undefined, "normal");
    (patient.riskFactors || []).forEach((f) => {
      doc.text(`•  ${f.label} (${f.weight}%)`, margin + 10, y);
      y += 16;
    });
    y += 10;

    doc.setFont(undefined, "bold");
    doc.text("Recommendation:", margin, y);
    y += 16;
    doc.setFont(undefined, "normal");
    const recLines = doc.splitTextToSize(patient.recommendation || "-", 500);
    doc.text(recLines, margin, y);
    y += recLines.length * 14 + 12;

    doc.setFont(undefined, "bold");
    doc.text("Clinical Summary:", margin, y);
    y += 16;
    doc.setFont(undefined, "normal");
    const summaryLines = doc.splitTextToSize(patient.doctorSummary || "-", 500);
    doc.text(summaryLines, margin, y);
    y += summaryLines.length * 14 + 10;

    doc.setFont(undefined, "bold");
    doc.text("Prescriptions & Medicines:", margin, y);
    y += 16;
    doc.setFont(undefined, "normal");
    const rxLines = doc.splitTextToSize(patient.prescriptions || "None prescribed", 500);
    doc.text(rxLines, margin, y);
    y += rxLines.length * 14 + 20;

    // QR code
    const qrCanvas = document.getElementById("referral-qr");
    if (qrCanvas) {
      const qrData = qrCanvas.toDataURL("image/png");
      doc.addImage(qrData, "PNG", margin, y, 80, 80);
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text("Scan to look up patient record", margin, y + 92);
    }

    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, 780);
    doc.text("CHW Signature: ____________________", 350, 780);

    doc.save(`RiskSetu_Referral_${patient.name.replace(/\s+/g, "_")}.pdf`);
  };

  if (loading) return <div className="max-w-2xl mx-auto px-6 py-16 text-center text-slate-400">Loading result…</div>;
  if (notFound)
    return (
      <div className="max-w-2xl mx-auto px-6 py-16 text-center">
        <p className="text-slate-500 mb-4">We couldn't find that screening record.</p>
        <Link to="/screening" className="text-medblue-600 font-semibold">Start a new screening</Link>
      </div>
    );

  const color = riskColor(patient.riskLevel);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10">
      <Link to="/screening" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> New screening
      </Link>

      <div className="bg-white rounded-2xl shadow-card p-6 sm:p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900">{patient.name}</h1>
            <p className="text-sm text-slate-500">
              {patient.age} yrs · {patient.gender} · {patient.village}
            </p>
          </div>
          <RiskBadge level={patient.riskLevel} size="lg" />
        </div>

        {/* Overall risk circle-ish */}
        <div className="flex items-center gap-6 mb-6 p-5 rounded-xl" style={{ backgroundColor: `${color}10` }}>
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-white font-extrabold text-xl shrink-0"
            style={{ backgroundColor: color }}
          >
            {patient.riskScore}
          </div>
          <div>
            <p className="text-sm text-slate-500">Risk Score (raw points)</p>
            <p className="font-semibold text-slate-900">{patient.recommendation}</p>
          </div>
        </div>

        {/* Factor breakdown */}
        <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wide">Contributing Factors</h3>
        {patient.riskFactors?.length ? (
          <div className="space-y-2 mb-6">
            {patient.riskFactors.map((f) => (
              <div key={f.label} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-700">{f.label}</span>
                    <span className="font-semibold text-slate-900">+{f.weight}%</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${f.weight}%`, backgroundColor: color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-slate-500 mb-6">No significant risk factors identified on this screening.</p>
        )}

        {/* Doctor summary and Prescriptions */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wide flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-medblue-600 dark:text-blue-400" />
              Doctor's Evaluation
            </h3>
            {!isEditingNotes ? (
              <button 
                onClick={() => setIsEditingNotes(true)}
                className="text-xs font-semibold text-medblue-600 dark:text-blue-400 hover:text-medblue-800 dark:hover:text-blue-300 flex items-center gap-1 bg-medblue-50 dark:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <Edit2 className="w-3 h-3" /> Edit Records
              </button>
            ) : (
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsEditingNotes(false)}
                  disabled={isSaving}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 flex items-center gap-1 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50"
                >
                  <X className="w-3 h-3" /> Cancel
                </button>
                <button 
                  onClick={handleSaveNotes}
                  disabled={isSaving}
                  className="text-xs font-semibold text-white flex items-center gap-1 bg-medblue-600 hover:bg-medblue-700 px-3 py-1.5 rounded-lg cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span> : <Check className="w-3 h-3" />} Save
                </button>
              </div>
            )}
          </div>
          
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">CLINICAL HISTORY & NOTES</p>
              {isEditingNotes ? (
                <textarea
                  className="w-full h-24 p-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-medblue-500 dark:text-slate-200 resize-none"
                  placeholder="Enter patient history, symptoms, and clinical observations..."
                  value={notesInput}
                  onChange={(e) => setNotesInput(e.target.value)}
                />
              ) : (
                <p className="text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50 whitespace-pre-wrap">
                  {patient.doctorSummary || "No clinical notes available."}
                </p>
              )}
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 flex items-center gap-1">
                <Pill className="w-3.5 h-3.5" /> PRESCRIBED MEDICINES
              </p>
              {isEditingNotes ? (
                <textarea
                  className="w-full h-20 p-3 text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-medblue-500 dark:text-slate-200 resize-none"
                  placeholder="Enter medications, dosage, and frequency..."
                  value={prescriptionsInput}
                  onChange={(e) => setPrescriptionsInput(e.target.value)}
                />
              ) : (
                <p className="text-sm text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50 whitespace-pre-wrap">
                  {patient.prescriptions || "No prescriptions given."}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Dropout risk */}
        <div className="bg-slate-50 rounded-xl p-4 mb-6 flex gap-3">
          <TrendingDown className="w-5 h-5 text-medblue-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
              Follow-up Dropout Estimate <span className="font-normal normal-case">(prototype heuristic)</span>
            </p>
            <p className="text-sm text-slate-700">
              Estimated <span className="font-bold">{patient.dropoutRiskPct}%</span> chance of missing the PHC follow-up visit.
            </p>
          </div>
        </div>

        <button
          onClick={downloadPdf}
          className="w-full flex items-center justify-center gap-2 bg-medblue-600 hover:bg-medblue-700 text-white font-semibold py-3 rounded-xl transition-colors"
        >
          <Download className="w-4 h-4" /> Download Referral Slip (PDF)
        </button>

        {/* Hidden QR canvas used to embed in the PDF */}
        <div className="hidden">
          <QRCodeCanvas id="referral-qr" value={patient.id} size={200} />
        </div>
      </div>

      <div className="flex gap-3">
        <Link
          to="/dashboard"
          className="flex-1 text-center bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold py-3 rounded-xl transition-colors"
        >
          Go to Dashboard
        </Link>
        <Link
          to="/screening"
          className="flex-1 text-center bg-medblue-50 text-medblue-700 font-semibold py-3 rounded-xl transition-colors"
        >
          Screen Another Patient
        </Link>
      </div>
    </div>
  );
}
