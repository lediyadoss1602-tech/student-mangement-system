import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function DashboardCard({
  title,
  value,
  subtitle,
  icon: Icon,
  accentColor = '#4A90E2',
  to,
  onClick,
}) {
  const content = (
    <div className="bg-white border border-slate-200 rounded-xl p-5 transition-colors duration-150 hover:border-slate-300 h-full flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-medium text-slate-600 leading-snug">{title}</span>
        {Icon ? (
          <span
            className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${accentColor}14`, color: accentColor }}
          >
            <Icon className="w-4.5 h-4.5" aria-hidden="true" />
          </span>
        ) : null}
      </div>

      <div className="flex items-end justify-between gap-2">
        <div>
          <div className="text-2xl sm:text-[28px] font-semibold text-[#172B4D] tracking-tight tabular-nums leading-none">
            {value}
          </div>
          {subtitle ? (
            <p className="mt-2 text-xs text-slate-500 leading-relaxed">{subtitle}</p>
          ) : null}
        </div>
        {(to || onClick) ? (
          <ArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        ) : null}
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A90E2] rounded-xl">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A90E2] rounded-xl cursor-pointer"
      >
        {content}
      </button>
    );
  }

  return content;
}
