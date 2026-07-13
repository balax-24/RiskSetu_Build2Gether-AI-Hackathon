export default function StatCard({ label, value, icon: Icon, accent = "text-medblue-600" }) {
  return (
    <div className="bg-white rounded-xl shadow-card p-5 flex items-center gap-4">
      {Icon && (
        <div className={`w-11 h-11 rounded-lg bg-slate-50 flex items-center justify-center ${accent}`}>
          <Icon className="w-5.5 h-5.5" />
        </div>
      )}
      <div>
        <div className="text-2xl font-bold text-slate-900 leading-tight">{value}</div>
        <div className="text-sm text-slate-500">{label}</div>
      </div>
    </div>
  );
}
