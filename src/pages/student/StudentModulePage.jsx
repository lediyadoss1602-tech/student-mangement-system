import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/common/DataTable';
import {
  StatusText,
  getAttendanceTone,
  getAttendanceStatusLabel,
} from '../../components/common/StatusText';
import { studentSubjectPerformance, roleNotifications } from '../../data/phase1PreviewData';

const MODULE_META = {
  profile: {
    title: 'My Profile',
    description: 'View personal, academic, and departmental registration details.',
    phaseNote: 'Phase 2 & 3 sync verified profile fields directly from Firestore.',
  },
  attendance: {
    title: 'Attendance & QR Scanner',
    description: 'Scan active classroom QR codes and inspect monthly attendance percentages.',
    phaseNote: 'Phase 3 enables camera QR scanning with backend session expiry validation.',
  },
  marks: {
    title: 'Marks & Semester Results',
    description: 'Review internal marks, external marks, total scores, and semester GPAs.',
    phaseNote: 'Phase 3 adds subject-wise performance charts and configurable pass thresholds.',
  },
  assignments: {
    title: 'Assignments',
    description: 'Download faculty reference documents and upload completed coursework.',
    phaseNote: 'Phase 4 connects Firebase Storage file uploads and submission statuses.',
  },
  quizzes: {
    title: 'Online Quizzes',
    description: 'Attempt published timed quizzes and view verified results.',
    phaseNote: 'Phase 4 implements server-enforced quiz timers and automatic grading.',
  },
  achievements: {
    title: 'Achievement Portfolio',
    description: 'Upload certificates for hackathons, internships, workshops, and activities.',
    phaseNote: 'Phase 5 adds certificate uploads and teacher-approved portfolio publishing.',
  },
  'leave-requests': {
    title: 'Leave Requests',
    description: 'Apply for academic or medical leave and track faculty approval status.',
    phaseNote: 'Phase 4 persists leave submissions and decision notifications.',
  },
  placements: {
    title: 'Placement Opportunities',
    description: 'Check drive eligibility, register interest, and follow interview stages.',
    phaseNote: 'Phase 5 provides live placement tracking from Registered to Selected.',
  },
  grievances: {
    title: 'Student Grievance Portal',
    description: 'Submit confidential campus complaints with unique tracking tickets.',
    phaseNote: 'Phase 5 keeps grievance records private between you and authorized staff.',
  },
  notifications: {
    title: 'Notification Centre',
    description: 'Alerts for attendance, published marks, quizzes, leave decisions, and placements.',
    phaseNote: 'Phase 6 connects live notification updates and read-state persistence.',
  },
};

export default function StudentModulePage({ moduleKey }) {
  const { user } = useAuth();
  const meta = MODULE_META[moduleKey] || MODULE_META.profile;

  return (
    <div className="space-y-6">
      <PageHeader
        title={meta.title}
        description={meta.description}
        actions={
          <Link
            to="/student"
            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-xs font-medium text-[#172B4D] transition-colors whitespace-nowrap"
          >
            Back to Dashboard
          </Link>
        }
      />

      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#172B4D]">Phase 1 Layout Ready</p>
          <p className="text-xs text-slate-600 mt-1">{meta.phaseNote}</p>
        </div>
        <StatusText label="Phase 1 UI Active" tone="info" />
      </div>

      {moduleKey === 'profile' ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div>
            <span className="text-xs text-slate-500">Full Name</span>
            <p className="text-sm font-semibold text-[#172B4D] mt-1">{user?.displayName}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Register Number</span>
            <p className="text-sm font-mono font-semibold text-[#172B4D] mt-1">
              {user?.registerNumber || '22CS048'}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Institutional Email</span>
            <p className="text-sm font-medium text-[#172B4D] mt-1">{user?.email}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Department</span>
            <p className="text-sm font-medium text-[#172B4D] mt-1">{user?.department}</p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Year &amp; Section</span>
            <p className="text-sm font-medium text-[#172B4D] mt-1">
              {user?.year || 'Year 3'} · {user?.section || 'Section A'}
            </p>
          </div>
          <div>
            <span className="text-xs text-slate-500">Portal Access</span>
            <div className="mt-1">
              <StatusText label="Student Account Verified" tone="success" />
            </div>
          </div>
        </div>
      ) : moduleKey === 'attendance' || moduleKey === 'marks' ? (
        <DataTable
          title="Subject Records"
          columns={[
            { key: 'code', label: 'Code', mono: true, sortable: true },
            { key: 'subject', label: 'Subject', sortable: true },
            {
              key: 'presentDays',
              label: 'Present / Working',
              align: 'right',
              mono: true,
              render: (row) => `${row.presentDays} / ${row.totalDays}`,
            },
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
              key: 'total',
              label: 'Marks',
              align: 'right',
              mono: true,
              render: (row) => `${row.internalMarks + row.externalMarks}/${row.maxMarks}`,
            },
          ]}
          data={studentSubjectPerformance}
          searchPlaceholder="Search subject..."
          searchFields={['code', 'subject']}
        />
      ) : moduleKey === 'notifications' ? (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
          {roleNotifications.student.map((item) => (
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
            This student portal section is connected in the Phase 1 navigation structure and ready for interactive data persistence in the upcoming phases.
          </p>
        </div>
      )}
    </div>
  );
}
