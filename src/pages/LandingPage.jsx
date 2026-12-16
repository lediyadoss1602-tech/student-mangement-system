import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  BookOpenCheck,
  GraduationCap,
  ArrowRight,
  QrCode,
  ClipboardList,
  Briefcase,
  AlertTriangle,
} from 'lucide-react';

const CAMPUS_HERO_SRC = '/src/assets/images/edutrack_campus_hero_1797399814125.jpg';

const PORTAL_CARDS = [
  {
    role: 'Admin Portal',
    to: '/login/admin',
    icon: ShieldCheck,
    accent: '#172B4D',
    summary:
      'Oversee academic departments, faculty accounts, student directories, placement drives, and campus grievance resolution.',
    highlights: [
      'Faculty provisioning & department setup',
      'Placement announcements & grievance tracking',
      'Institution-wide attendance and academic reports',
    ],
    cta: 'Admin Login',
  },
  {
    role: 'Teacher Portal',
    to: '/login/teacher',
    icon: BookOpenCheck,
    accent: '#4A90E2',
    summary:
      'Manage assigned student cohorts, run timed QR attendance sessions, record marks, publish quizzes, and monitor early warnings.',
    highlights: [
      'Expiring QR code class attendance',
      'Internal/external marks & online assessments',
      'Leave approvals, achievements & early warning alerts',
    ],
    cta: 'Teacher Login',
  },
  {
    role: 'Student Portal',
    to: '/login/student',
    icon: GraduationCap,
    accent: '#2EAD72',
    summary:
      'Scan classroom QR codes, check subject-wise attendance and semester results, submit assignments, and track campus opportunities.',
    highlights: [
      'Real-time attendance percentage & leave status',
      'Assignment submissions & timed online quizzes',
      'Digital achievement portfolio, placements & grievances',
    ],
    cta: 'Student Login',
  },
];

const PLATFORM_CAPABILITIES = [
  {
    index: '01',
    title: 'QR Attendance & Threshold Tracking',
    description:
      'Time-bound classroom QR sessions with color-coded eligibility indicators: 75% and above in Green, 65–74% in Orange, and below 65% flagged for intervention.',
    icon: QrCode,
  },
  {
    index: '02',
    title: 'Marks, Assignments & Online Quizzes',
    description:
      'Configurable passing criteria for internal and external assessments, deadline-tracked assignment workflows, and auto-evaluated multiple-choice quizzes.',
    icon: ClipboardList,
  },
  {
    index: '03',
    title: 'Rule-Based Early Warning System',
    description:
      'Transparent academic alerts triggered when attendance drops below 75%, internal marks miss thresholds, scores decline, or deadlines pass.',
    icon: AlertTriangle,
  },
  {
    index: '04',
    title: 'Placements, Leave & Grievance Desk',
    description:
      'End-to-end campus operations covering multi-stage placement pipelines, teacher-reviewed leave requests, and private ticketed grievance resolution.',
    icon: Briefcase,
  },
];

export default function LandingPage() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172B4D] flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="text-lg font-bold tracking-tight text-[#172B4D] whitespace-nowrap shrink-0"
          >
            EduTrack
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#portals" className="hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0">
              Portals
            </a>
            <a href="#capabilities" className="hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0">
              Capabilities
            </a>
            <a href="#standards" className="hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0">
              Standards
            </a>
            <a href="#roadmap" className="hover:text-[#172B4D] transition-colors whitespace-nowrap shrink-0">
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/login/student"
              className="px-4 py-2 text-xs font-medium text-white bg-[#172B4D] hover:bg-[#1f3966] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Student Login
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="max-w-[1280px] mx-auto px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wide text-[#4A90E2] mb-3">
                One Campus · One Smart Platform
              </p>

              <h1
                className="text-[clamp(2.25rem,4vw,3.35rem)] font-bold text-[#172B4D] tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Unified academic and campus operations for modern colleges.
              </h1>

              <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-xl">
                EduTrack brings student records, QR attendance, marks management, online quizzes, placements, and grievance tracking into dedicated role-based portals for administrators, faculty, and students.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#portals"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#172B4D] hover:bg-[#1f3966] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Select Your Portal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/login/teacher"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#172B4D] text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>Faculty Sign In</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-h-[280px] lg:min-h-[400px]">
              {!imgError ? (
                <div className="h-full w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <img
                    src={CAMPUS_HERO_SRC}
                    alt="Modern college campus courtyard and academic library building"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-full w-full rounded-2xl border border-slate-200 bg-gradient-to-br from-[#172B4D] to-[#2c4a7c] p-8 flex flex-col justify-end text-white">
                  <GraduationCap className="w-10 h-10 text-[#4A90E2] mb-4" aria-hidden="true" />
                  <p className="text-lg font-semibold">EduTrack Smart Campus</p>
                  <p className="text-sm text-slate-300 mt-1">
                    Academic governance, attendance integrity, and student services in one place.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div
            id="standards"
            className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white border border-slate-200 rounded-xl p-5"
          >
            <div>
              <div className="text-2xl font-semibold text-[#172B4D] tabular-nums">3 Portals</div>
              <div className="text-xs text-slate-500 mt-1">Admin, Teacher &amp; Student RBAC</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-[#172B4D] tabular-nums">75% Rule</div>
              <div className="text-xs text-slate-500 mt-1">Automated attendance threshold checks</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-[#172B4D] tabular-nums">12 Modules</div>
              <div className="text-xs text-slate-500 mt-1">Academic, learning &amp; campus workflows</div>
            </div>
            <div>
              <div className="text-2xl font-semibold text-[#172B4D] tabular-nums">CSV &amp; Print</div>
              <div className="text-xs text-slate-500 mt-1">Exportable institutional analytics</div>
            </div>
          </div>
        </section>

        <section id="portals" className="bg-white border-y border-slate-200 py-14">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="max-w-2xl mb-8">
              <h2 className="text-2xl font-semibold text-[#172B4D] tracking-tight">
                Dedicated Role Portals
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Each user signs into an isolated portal tailored to their campus responsibilities and data permissions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PORTAL_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.role}
                    className="bg-[#F5F7FA]/60 border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6"
                  >
                    <div>
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                        style={{ backgroundColor: `${card.accent}16`, color: card.accent }}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-lg font-semibold text-[#172B4D]">{card.role}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{card.summary}</p>
                      <ul className="mt-4 space-y-2 text-xs text-slate-600">
                        {card.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#4A90E2] font-semibold" aria-hidden="true">
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={card.to}
                      className="inline-flex items-center justify-between px-4 py-2.5 rounded-lg bg-white border border-slate-200 hover:border-[#4A90E2] text-sm font-medium text-[#172B4D] transition-colors"
                    >
                      <span>{card.cta}</span>
                      <ArrowRight className="w-4 h-4 text-[#4A90E2]" aria-hidden="true" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="capabilities" className="max-w-[1280px] mx-auto px-6 py-14">
          <div className="max-w-2xl mb-8">
            <h2 className="text-2xl font-semibold text-[#172B4D] tracking-tight">
              Core Academic &amp; Campus Capabilities
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Structured workflows connecting classroom attendance, assessments, student support, and placement outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORM_CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.index}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-center shrink-0 text-[#172B4D]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#172B4D]">
                      {cap.index}. {cap.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      {cap.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section id="roadmap" className="max-w-[1280px] mx-auto px-6 pb-14">
          <div className="bg-[#172B4D] text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#4A90E2]">Phase 1 Foundation Active</p>
              <h2 className="text-xl sm:text-2xl font-semibold mt-1 tracking-tight">
                Responsive Multi-Role UI &amp; Navigation Ready for Firebase Integration
              </h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                Explore the Admin, Teacher, and Student portals with live layouts, search tables, and charts before connecting Firebase Authentication, Firestore security rules, and Cloud Functions in Phase 2.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/login/admin"
                className="px-4 py-2.5 rounded-lg bg-white text-[#172B4D] hover:bg-slate-100 text-sm font-medium transition-colors whitespace-nowrap"
              >
                Admin Portal
              </Link>
              <Link
                to="/login/teacher"
                className="px-4 py-2.5 rounded-lg bg-[#4A90E2] text-white hover:bg-[#3a7dc9] text-sm font-medium transition-colors whitespace-nowrap"
              >
                Teacher Portal
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 px-6">
        <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>EduTrack — Smart Academic &amp; Campus Management System</span>
          <div className="flex items-center gap-5">
            <Link to="/login/admin" className="hover:text-[#172B4D]">
              Admin
            </Link>
            <Link to="/login/teacher" className="hover:text-[#172B4D]">
              Teacher
            </Link>
            <Link to="/login/student" className="hover:text-[#172B4D]">
              Student
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
