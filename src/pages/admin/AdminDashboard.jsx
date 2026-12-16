import {
  Users,
  GraduationCap,
  Building2,
  Briefcase,
  MessageSquareWarning,
  Plus,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { DashboardCard } from '../../components/common/DashboardCard';
import { DataTable } from '../../components/common/DataTable';
import { PageHeader } from '../../components/common/PageHeader';
import { StatusText } from '../../components/common/StatusText';
import {
  adminStats,
  departmentEnrollmentChart,
  adminTeachersList,
  adminGrievancesList,
} from '../../data/phase1PreviewData';

export default function AdminDashboard() {
  const teacherColumns = [
    { key: 'id', label: 'Faculty ID', mono: true, sortable: true },
    { key: 'name', label: 'Faculty Name', sortable: true },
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
  ];

  const grievanceColumns = [
    { key: 'ticket', label: 'Ticket ID', mono: true, sortable: true },
    { key: 'student', label: 'Student', sortable: true },
    { key: 'category', label: 'Category', sortable: true },
    { key: 'title', label: 'Subject' },
    { key: 'submittedOn', label: 'Submitted', mono: true, sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (row) => {
        const tone =
          row.status === 'Resolved'
            ? 'success'
            : row.status === 'In Progress'
            ? 'info'
            : 'warning';
        return <StatusText label={row.status} tone={tone} />;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Administration Overview"
        description="Institution-wide metrics across departments, faculty, placements, and student grievances."
        actions={
          <>
            <Link
              to="/admin/teachers"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#172B4D] hover:bg-[#1f3966] text-white text-xs font-medium transition-colors whitespace-nowrap"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Manage Teachers</span>
            </Link>
            <Link
              to="/admin/placements"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#172B4D] text-xs font-medium transition-colors whitespace-nowrap"
            >
              <span>Post Placement</span>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <DashboardCard
          title="Total Students"
          value={adminStats.totalStudents.toLocaleString()}
          subtitle="Across 8 academic departments"
          icon={GraduationCap}
          accentColor="#4A90E2"
          to="/admin/students"
        />
        <DashboardCard
          title="Total Teachers"
          value={adminStats.totalTeachers}
          subtitle="Active & assigned faculty"
          icon={Users}
          accentColor="#172B4D"
          to="/admin/teachers"
        />
        <DashboardCard
          title="Total Departments"
          value={adminStats.totalDepartments}
          subtitle="Undergraduate & PG streams"
          icon={Building2}
          accentColor="#4A90E2"
          to="/admin/departments"
        />
        <DashboardCard
          title="Active Placements"
          value={adminStats.activePlacements}
          subtitle="Open campus recruitment drives"
          icon={Briefcase}
          accentColor="#2EAD72"
          to="/admin/placements"
        />
        <DashboardCard
          title="Pending Grievances"
          value={adminStats.pendingGrievances}
          subtitle="Awaiting administrative review"
          icon={MessageSquareWarning}
          accentColor="#F0A23B"
          to="/admin/grievances"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[#172B4D]">
                Department Enrollment &amp; Attendance
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Student distribution and average attendance percentage by department
              </p>
            </div>
            <Link
              to="/admin/reports"
              className="text-xs font-medium text-[#4A90E2] hover:underline whitespace-nowrap"
            >
              View Full Reports
            </Link>
          </div>

          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentEnrollmentChart} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="department" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="students" name="Enrolled Students" fill="#172B4D" radius={[4, 4, 0, 0]} />
                <Bar dataKey="attendance" name="Avg Attendance %" fill="#4A90E2" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#172B4D]">Quick Governance Actions</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct access to institutional workflows
            </p>

            <div className="mt-4 divide-y divide-slate-100">
              <Link
                to="/admin/teachers"
                className="py-3 flex items-center justify-between text-sm font-medium text-[#172B4D] hover:text-[#4A90E2] transition-colors"
              >
                <span>Add or deactivate faculty accounts</span>
                <span className="text-xs text-slate-400">Open</span>
              </Link>
              <Link
                to="/admin/departments"
                className="py-3 flex items-center justify-between text-sm font-medium text-[#172B4D] hover:text-[#4A90E2] transition-colors"
              >
                <span>Configure departments &amp; cohorts</span>
                <span className="text-xs text-slate-400">Open</span>
              </Link>
              <Link
                to="/admin/placements"
                className="py-3 flex items-center justify-between text-sm font-medium text-[#172B4D] hover:text-[#4A90E2] transition-colors"
              >
                <span>Publish placement announcements</span>
                <span className="text-xs text-slate-400">Open</span>
              </Link>
              <Link
                to="/admin/grievances"
                className="py-3 flex items-center justify-between text-sm font-medium text-[#172B4D] hover:text-[#4A90E2] transition-colors"
              >
                <span>Respond to student grievances</span>
                <span className="text-xs text-slate-400">Open</span>
              </Link>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-[#F5F7FA] border border-slate-200 text-xs text-slate-600 leading-relaxed">
            Teacher and student account provisioning runs via secure Firebase Admin Cloud Functions once Phase 2 is connected.
          </div>
        </section>
      </div>

      <DataTable
        title="Faculty Directory"
        subtitle="Search faculty members by name, department, or ID"
        columns={teacherColumns}
        data={adminTeachersList}
        searchPlaceholder="Search faculty..."
        searchFields={['id', 'name', 'department', 'assignedClasses']}
        filterConfig={{
          field: 'status',
          options: ['Active', 'Inactive'],
        }}
      />

      <DataTable
        title="Recent Grievance Tickets"
        subtitle="Track student complaints and resolution progress"
        columns={grievanceColumns}
        data={adminGrievancesList}
        searchPlaceholder="Search ticket or student..."
        searchFields={['ticket', 'student', 'category', 'title']}
        filterConfig={{
          field: 'status',
          options: ['Pending', 'In Progress', 'Resolved'],
        }}
      />
    </div>
  );
}
