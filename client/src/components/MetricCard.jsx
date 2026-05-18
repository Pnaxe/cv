export default function MetricCard({ label, value, accent = "bg-sky-500" }) {
  return (
    <div className="rounded-[32px] border border-slate-200 bg-white p-4 shadow-panel">
      <div className={`mb-4 h-2 w-16 rounded-full ${accent}`} />
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900 lg:text-[1.7rem]">{value}</p>
    </div>
  );
}
