import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Building2,
  Briefcase,
  MessageSquareWarning,
  BarChart3,
  QrCode,
  ClipboardCheck,
  FileText,
  HelpCircle,
  CalendarClock,
  AlertTriangle,
  Award,
  Bell,
  UserCircle,
  LogOut,
  X,
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

export const ROLE_NAV_ITEMS = {
  admin: [
    { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
    { label: 'Teachers', to: '/admin/teachers', icon: Users },
    { label: 'Students', to: '/admin/students', icon: GraduationCap },
    { label: 'Departments', to: '/admin/departments', icon: Building2 },
    { label: 'Placements', to: '/admin/placements', icon: Briefcase },
    { label: 'Grievances', to: '/admin/grievances', icon: MessageSquareWarning },
    { label: 'Reports', to: '/admin/reports', icon: BarChart3 },
  ],
  teacher: [
    { label: 'Dashboard', to: '/teacher', icon: LayoutDashboard, end: true },
    { label: 'Student Management', to: '/teacher/students', icon: Users },
    { label: 'QR Attendance', to: '/teacher/qr-attendance', icon: QrCode },
    { label: 'Marks Management', to: '/teacher/marks', icon: ClipboardCheck },
    { label: 'Assignments', to: '/teacher/assignments', icon: FileText },
    { label: 'Online Quiz', to: '/teacher/quizzes', icon: HelpCircle },
    { label: 'Leave Requests', to: '/teacher/leave-requests', icon: CalendarClock },
    { label: 'Early Warning System', to: '/teacher/early-warning', icon: AlertTriangle },
    { label: 'Achievement Review', to: '/teacher/achievements', icon: Award },
    { label: 'Reports', to: '/teacher/reports', icon: BarChart3 },
    { label: 'Notifications', to: '/teacher/notifications', icon: Bell },
  ],
  student: [
    { label: 'Dashboard', to: '/student', icon: LayoutDashboard, end: true },
    { label: 'My Profile', to: '/student/profile', icon: UserCircle },
    { label: 'Attendance & QR Scan', to: '/student/attendance', icon: QrCode },
    { label: 'Marks & Results', to: '/student/marks', icon: ClipboardCheck },
    { label: 'Assignments', to: '/student/assignments', icon: FileText },
    { label: 'Online Quizzes', to: '/student/quizzes', icon: HelpCircle },
    { label: 'Achievements', to: '/student/achievements', icon: Award },
    { label: 'Leave Requests', to: '/student/leave-requests', icon: CalendarClock },
    { label: 'Placements', to: '/student/placements', icon: Briefcase },
    { label: 'Grievances', to: '/student/grievances', icon: MessageSquareWarning },
    { label: 'Notifications', to: '/student/notifications', icon: Bell },
  ],
};

const ROLE_LABELS = {
  admin: 'Administration Portal',
  teacher: 'Faculty Portal',
  student: 'Student Portal',
};

export function Sidebar({ role, mobileOpen, onCloseMobile, onLogout }) {
  const navItems = ROLE_NAV_ITEMS[role] || [];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#172B4D] text-white w-[264px]">
      <div className="h-16 px-5 flex items-center justify-between border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#4A90E2] flex items-center justify-center shrink-0">
            <GraduationCap className="w-4.5 h-4.5 text-white" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <div className="text-base font-semibold tracking-tight leading-none text-white">
              EduTrack
            </div>
            <div className="text-[11px] text-slate-300 mt-1 truncate">
              {ROLE_LABELS[role] || 'Campus Portal'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Portal navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#4A90E2] text-white'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10 shrink-0">
        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition-colors duration-150 cursor-pointer"
        >
          <LogOut className="w-4.5 h-4.5 shrink-0" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{sidebarContent}</aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#172B4D]/50 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full shadow-xl">{sidebarContent}</div>
        </div>
      ) : null}
    </>
  );
}
