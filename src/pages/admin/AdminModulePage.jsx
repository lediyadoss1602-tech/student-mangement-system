import { Link } from 'react-router-dom';
import { PageHeader } from '../../components/common/PageHeader';
import { DataTable } from '../../components/common/DataTable';
import { StatusText } from '../../components/common/StatusText';
import {
  adminTeachersList,
  adminGrievancesList,
  teacherStudentsRoster,
  departmentEnrollmentChart,
} from '../../data/phase1PreviewData';

const MODULE_META = {
  teachers: {
    title: 'Teacher Management',
    description: 'Create, edit, assign classes, and deactivate faculty accounts.',
    phaseNote: 'Phase 2 connects Firebase Admin SDK Cloud Functions for secure teacher account creation.',
  },
  students: {
    title: 'Student Directory',
    description: 'View enrolled students across all departments, years, and sections.',
    phaseNote: 'Phase 3 connects live Firestore student collections with department and semester filters.',
  },
  departments: {
    title: 'Department Management',
    description: 'Manage academic departments, intake capacities, and department heads.',
    phaseNote: 'Phase 2 & 3 bind this module to the Firestore `departments` collection.',
  },
  placements: {
    title: 'Placement Announcements',
    description: 'Publish company drives, eligibility criteria, skills, and application deadlines.',
    phaseNote: 'Phase 5 implements full placement creation and multi-stage student tracking.',
  },
  grievances: {
    title: 'Grievance Portal Review',
    description: 'Review student grievance tickets, add official responses, and update statuses.',
    phaseNote: 'Phase 5 wires private ticket workflows and real-time student notifications.',
  },
  reports: {
    title: 'Institution Reports & Analytics',
    description: 'Generate attendance, academic performance, and placement progress exports.',
    phaseNote: 'Phase 6 enables CSV export and print-ready institutional summary sheets.',
  },
};

export default function AdminModulePage({ moduleKey }) {
  const meta = MODULE_META[moduleKey] || MODULE_META.teachers;

  return (
    <div className="space-y-6">
      <PageHeader
        title={meta.title}
        description={meta.description}
        actions={
          <Link
            to="/admin"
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

      {moduleKey === 'teachers' ? (
        <DataTable
          title="Faculty Accounts"
          columns={[
            { key: 'id', label: 'Faculty ID', mono: true, sortable: true },
            { key: 'name', label: 'Name', sortable: true },
            { key: 'email', label: 'Email ID' },
            { key: 'department', label: 'Department', sortable: true },
            { key: 'assignedClasses', label: 'Assigned Classes' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => (
                <StatusText
                  label={row.status}
                  tone={row.status === 'Active' ? 'success' : 'warning'}
                />
              ),
            },
          ]}
          data={adminTeachersList}
          searchPlaceholder="Search teacher name or email..."
          searchFields={['id', 'name', 'email', 'department']}
          filterConfig={{ field: 'status', options: ['Active', 'Inactive'] }}
        />
      ) : null}

      {moduleKey === 'students' ? (
        <DataTable
          title="Enrolled Students Preview"
          columns={[
            { key: 'registerNumber', label: 'Register No.', mono: true, sortable: true },
            { key: 'name', label: 'Full Name', sortable: true },
            { key: 'department', label: 'Department', sortable: true },
            { key: 'year', label: 'Year' },
            { key: 'section', label: 'Section' },
            {
              key: 'attendancePct',
              label: 'Attendance %',
              align: 'right',
              mono: true,
              render: (row) => `${row.attendancePct}%`,
            },
          ]}
          data={teacherStudentsRoster}
          searchPlaceholder="Search register number or name..."
          searchFields={['registerNumber', 'name', 'department']}
        />
      ) : null}

      {moduleKey === 'departments' ? (
        <DataTable
          title="Academic Departments"
          columns={[
            { key: 'department', label: 'Code', mono: true, sortable: true },
            { key: 'students', label: 'Enrolled Students', align: 'right', mono: true, sortable: true },
            {
              key: 'attendance',
              label: 'Avg Attendance',
              align: 'right',
              mono: true,
              render: (row) => `${row.attendance}%`,
            },
          ]}
          data={departmentEnrollmentChart}
          searchPlaceholder="Search department..."
          searchFields={['department']}
        />
      ) : null}

      {moduleKey === 'grievances' ? (
        <DataTable
          title="Student Grievance Queue"
          columns={[
            { key: 'ticket', label: 'Ticket No.', mono: true, sortable: true },
            { key: 'student', label: 'Student', sortable: true },
            { key: 'category', label: 'Category' },
            { key: 'title', label: 'Title' },
            {
              key: 'status',
              label: 'Status',
              render: (row) => (
                <StatusText
                  label={row.status}
                  tone={
                    row.status === 'Resolved'
                      ? 'success'
                      : row.status === 'In Progress'
                      ? 'info'
                      : 'warning'
                  }
                />
              ),
            },
          ]}
          data={adminGrievancesList}
          searchPlaceholder="Search ticket or category..."
          searchFields={['ticket', 'student', 'category', 'title']}
          filterConfig={{ field: 'status', options: ['Pending', 'In Progress', 'Resolved'] }}
        />
      ) : null}

      {(moduleKey === 'placements' || moduleKey === 'reports') ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-base font-semibold text-[#172B4D]">{meta.title} Workspace</h2>
          <p className="text-sm text-slate-600 mt-2 leading-relaxed">
            This workspace is wired into the Admin navigation shell and ready for Firestore data bindings and interactive forms in the upcoming phases.
          </p>
        </div>
      ) : null}
    </div>
  );
}
