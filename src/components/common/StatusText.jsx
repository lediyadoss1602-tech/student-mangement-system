import { CheckCircle2, AlertTriangle, AlertCircle, Clock } from 'lucide-react';

/**
 * Accessible semantic status text without pill enclosure clutter.
 * Always pairs semantic color with an explicit label and crisp icon.
 */
export function StatusText({ label, tone = 'neutral' }) {
  const toneMap = {
    success: {
      className: 'text-[#2EAD72]',
      Icon: CheckCircle2,
    },
    warning: {
      className: 'text-[#C87D18]',
      Icon: Clock,
    },
    danger: {
      className: 'text-[#D64545]',
      Icon: AlertCircle,
    },
    info: {
      className: 'text-[#4A90E2]',
      Icon: AlertTriangle,
    },
    neutral: {
      className: 'text-slate-600',
      Icon: null,
    },
  };

  const config = toneMap[tone] || toneMap.neutral;
  const Icon = config.Icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${config.className}`}>
      {Icon ? <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : null}
      <span>{label}</span>
    </span>
  );
}

/**
 * Attendance color helper matching EduTrack rules:
 * Green (#2EAD72): 75% and above
 * Orange (#F0A23B): 65% to 74%
 * Red (#D64545): Below 65%
 */
export function getAttendanceTone(percentage) {
  if (percentage >= 75) return 'success';
  if (percentage >= 65) return 'warning';
  return 'danger';
}

export function getAttendanceStatusLabel(percentage) {
  if (percentage >= 75) return 'Eligible';
  if (percentage >= 65) return 'Borderline';
  return 'Critical';
}
