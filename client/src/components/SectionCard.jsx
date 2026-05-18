export default function SectionCard({ title, subtitle, children, className = "" }) {
  return (
    <section className={`rounded-[32px] border border-slate-200 bg-white p-8 shadow-panel ${className}`}>
      <div className="mb-4 section-card-head">
        <h2 className="text-xl font-semibold text-slate-900 section-card-title">{title}</h2>
        {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
