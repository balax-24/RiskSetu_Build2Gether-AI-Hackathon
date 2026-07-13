const CONFIG = {
  green: { bg: "bg-green-50", text: "text-riskgreen", border: "border-green-200", dot: "🟢", label: "Low Risk" },
  yellow: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-200", dot: "🟡", label: "Moderate Risk" },
  red: { bg: "bg-red-50", text: "text-riskred", border: "border-red-200", dot: "🔴", label: "High Risk" },
};

export default function RiskBadge({ level, size = "md" }) {
  const c = CONFIG[level] || CONFIG.green;
  const sizeClasses = size === "lg" ? "text-base px-4 py-2" : "text-xs px-2.5 py-1";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${c.bg} ${c.text} ${c.border} font-semibold ${sizeClasses}`}
    >
      <span>{c.dot}</span>
      {c.label}
    </span>
  );
}

export function riskColor(level) {
  return { green: "#16A34A", yellow: "#EAB308", red: "#DC2626" }[level] || "#94a3b8";
}
