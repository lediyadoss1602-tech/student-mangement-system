import { useState, useRef, useEffect } from 'react';
import { Bell, Menu, ChevronRight, Check, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

export function TopBar({
  user,
  breadcrumbLabel,
  notifications = [],
  onMarkRead,
  onMarkAllRead,
  onOpenMobileMenu,
  onLogout,
}) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const roleHomePath = `/${user?.role || 'student'}`;
  const portalName =
    user?.role === 'admin'
      ? 'Admin'
      : user?.role === 'teacher'
      ? 'Teacher'
      : 'Student';

  const initials = (user?.displayName || 'ET')
    .split(' ')
    .filter((part) => !part.endsWith('.'))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 -ml-1 rounded-lg text-slate-600 hover:text-[#172B4D] hover:bg-[#F5F7FA] cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm min-w-0">
          <Link
            to={roleHomePath}
            className="text-slate-500 hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0"
          >
            {portalName}
          </Link>
          <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#172B4D] truncate">{breadcrumbLabel}</span>
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => {
              setNotifOpen((prev) => !prev);
              setProfileOpen(false);
            }}
            aria-label={`Notifications (${unreadCount} unread)`}
            className="relative p-2 rounded-lg text-slate-600 hover:text-[#172B4D] hover:bg-[#F5F7FA] transition-colors cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 ? (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#4A90E2] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            ) : null}
          </button>

          {notifOpen ? (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-xl shadow-lg z-40 overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <span className="text-sm font-semibold text-[#172B4D]">Notifications</span>
                {unreadCount > 0 ? (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#4A90E2] hover:underline cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Mark all read</span>
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">All caught up</span>
                )}
              </div>

              <div className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <p className="p-4 text-sm text-slate-500 text-center">No notifications yet.</p>
                ) : (
                  notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onMarkRead(item.id)}
                      className={`w-full text-left px-4 py-3 hover:bg-[#F5F7FA] transition-colors cursor-pointer ${
                        item.read ? 'bg-white' : 'bg-[#4A90E2]/[0.04]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-semibold text-[#172B4D] leading-snug">
                          {item.title}
                        </span>
                        <span className="text-[11px] text-slate-400 whitespace-nowrap shrink-0">
                          {item.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.detail}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => {
              setProfileOpen((prev) => !prev);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1.5 rounded-lg hover:bg-[#F5F7FA] transition-colors cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#172B4D] text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold text-[#172B4D] leading-tight whitespace-nowrap">
                {user?.displayName}
              </div>
              <div className="text-[11px] text-slate-500 leading-tight whitespace-nowrap">
                {user?.title}
              </div>
            </div>
          </button>

          {profileOpen ? (
            <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-xl shadow-lg z-40 p-3">
              <div className="pb-2.5 border-b border-slate-100">
                <p className="text-sm font-semibold text-[#172B4D]">{user?.displayName}</p>
                <p className="text-xs text-slate-500 mt-0.5 truncate">{user?.email}</p>
                <p className="text-xs text-slate-500 mt-0.5">{user?.department}</p>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onLogout}
                  className="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs font-medium text-[#D64545] hover:bg-red-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
