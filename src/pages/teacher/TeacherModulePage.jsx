import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/common/DataTable';
import {
  StatusText,
  getAttendanceTone,
  getAttendanceStatusLabel,
} from '../../components/common/StatusText';
import { teacherStudentsRoster, roleNotifications } from '../../data/phase1PreviewData';

const MODULE_META = {
  students: {
    title: 'Student Management',
    description: 'Add, edit, search, filter, and review students in your assigned classes.',
    phaseNote: 'Phase 3 enables full CRUD student forms and Cloud Function student account creation.',
  },
  'qr-attendance': {
    title: 'QR Code Attendance',
    description: 'Generate time-limited QR attendance sessions and review verified check-ins.',
    phaseNote: 'Phase 3 connects expiring QR session tokens validated securely on the backend.',
  },
  marks: {
    title: 'Marks Management',
    description: 'Configure subjects, passing thresholds, internal marks, and external marks.',
    phaseNote: 'Phase 3 enables subject-wise mark entry and semester performance charts.',
  },
  assignments: {
    title: 'Assignments',
    description: 'Create assignments, upload reference files, and grade student submissions.',
    phaseNote: 'Phase 4 connects Firebase Storage uploads and submission feedback workflows.',
  },
  quizzes: {
    title: 'Online Quiz System',
    description: 'Author multiple-choice quizzes, set durations, publish, and review scores.',
    phaseNote: 'Phase 4 adds server-validated quiz timers and automatic scoring.',
  },
  'leave-requests': {
    title: 'Leave Requests',
    description: 'Approve or reject assigned student leave applications with comments.',
    phaseNote: 'Phase 4 persists leave decisions and dispatches notifications without altering attendance.',
  },
  'early-warning': {
    title: 'Student Early Warning System',
    description: 'Transparent rule-based alerts for attendance, marks, and missed deadlines.',
    phaseNote: 'Phase 5 enables Reviewed/Resolved status tracking and student support plans.',
  },
  achievements: {
    title: 'Achievement Review',
    description: 'Verify student certificates, hackathons, internships, and extracurriculars.',
    phaseNote: 'Phase 5 adds certificate preview and approval actions for student portfolios.',
  },
  reports: {
    title: 'Class Reports & Analytics',
    description: 'Export attendance percentages, marks summaries, and quiz analytics.',
    phaseNote: 'Phase 6 adds print layouts and CSV export downloads.',
  },
  notifications: {
    title: 'Notification Centre',
    description: 'Stay updated on early warnings, leave requests, and achievement submissions.',
    phaseNote: 'Phase 6 binds real-time Firestore notification listeners.',
  },
};

export default function TeacherModulePage({ moduleKey }) {
  const meta = MODULE_META[moduleKey] || MODULE_META.students;

  return (
    <div className="space-y-6">
      <PageHeader
        title={meta.title}
        description={meta.description}
        actions={
          <Link
            to="/teacher"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-medium text-[#172B4D] transition-colors whitespace-nowrap"
          >
            Back to Dashboard
          </Link>
        }
      />

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#172B4D]">Phase 1 Navigation &amp; Shell Verified</p>
          <p className="text-xs text-slate-600 mt-1">{meta.phaseNote}</p>
        </div>
        <StatusText label="Phase 1 UI Active" tone="info" />
      </div>

      {moduleKey === 'students' || moduleKey === 'early-warning' ? (
        <DataTable
          title={moduleKey === 'early-warning' ? 'Active Rule-Based Alerts' : 'Assigned Class Students'}
          columns={[
            { key: 'registerNumber', label: 'Register No.', mono: true, sortable: true },
            { key: 'name', label: 'Student Name', sortable: true },
            { key: 'year', label: 'Year' },
            { key: 'section', label: 'Section' },
            {
              key: 'attendancePct',
              label: 'Attendance %',
              align: 'right',
              mono: true,
              render: (row) => (
                <div className="inline-flex items-center justify-end gap-2">
                  <span>{row.attendancePct}%</span>
                  <StatusText
                    label={getAttendanceStatusLabel(row.attendancePct)}
                    tone={getAttendanceTone(row.attendancePct)}
                  />
                </div>
              ),
            },
            {
              key: 'warningFlag',
              label: 'Alert Rule',
              render: (row) => (
                <StatusText
                  label={row.warningFlag}
                  tone={row.warningFlag === 'Nominal' ? 'success' : 'warning'}
                />
              ),
            },
          ]}
          data={
            moduleKey === 'early-warning'
              ? teacherStudentsRoster.filter((s) => s.warningFlag !== 'Nominal')
              : teacherStudentsRoster
          }
          searchPlaceholder="Search register no. or name..."
          searchFields={['registerNumber', 'name', 'warningFlag']}
        />
      ) : moduleKey === 'notifications' ? (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {roleNotifications.teacher.map((item) => (
            <div key={item.id} className="p-5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#172B4D]">{item.title}</p>
                <p className="text-xs text-slate-600 mt-1">{item.detail}</p>
              </div>
              <span className="text-xs text-slate-400 whitespace-nowrap">{item.time}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#172B4D]">{meta.title}</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            This teacher portal view is routed and responsive. Interactive Firebase forms and backend validations attach here in subsequent phases.
          </p>
        </div>
      )}
    </div>
  );
}
