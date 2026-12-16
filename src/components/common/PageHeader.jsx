export function PageHeader({ title, description, actions = null }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-200">
      <div>
        <h1 className="text-xl sm:text-2xl font-semibold text-[#172B4D] tracking-tight">
          {title}
        </h1>
        {description ? (
          <p className="mt-1 text-sm text-slate-600 leading-relaxed">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2.5 shrink-0">{actions}</div> : null}
    </div>
  );
}
