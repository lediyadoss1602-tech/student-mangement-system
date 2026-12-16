import {
  Users,
  UserCheck,
  UserX,
  Percent,
  FileText,
  HelpCircle,
  QrCode,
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
import {
  StatusText,
  getAttendanceTone,
  getAttendanceStatusLabel,
} from '../../components/common/StatusText';
import {
  teacherStats,
  teacherAttendanceTrend,
  teacherStudentsRoster,
} from '../../data/phase1PreviewData';

export default function TeacherDashboard() {
  const studentColumns = [
    { key: 'registerNumber', label: 'Register No.', mono: true, sortable: true },
    { key: 'name', label: 'Student Name', sortable: true },
    {
      key: 'cohort',
      label: 'Class',
      render: (row) => `${row.department} · ${row.year} · ${row.section}`,
    },
    {
      key: 'attendancePct',
      label: 'Attendance',
      align: 'right',
      mono: true,
      sortable: true,
      render: (row) => (
        <div className="inline-flex items-center justify-end gap-2">
          <span className="font-semibold">{row.attendancePct}%</span>
          <StatusText
            label={getAttendanceStatusLabel(row.attendancePct)}
            tone={getAttendanceTone(row.attendancePct)}
          />
        </div>
      ),
    },
    {
      key: 'internalAvg',
      label: 'Internal Avg',
      align: 'right',
      mono: true,
      sortable: true,
      render: (row) => `${row.internalAvg}%`,
    },
    {
      key: 'todayStatus',
      label: 'Today',
      render: (row) => {
        const tone =
          row.todayStatus === 'Present'
            ? 'success'
            : row.todayStatus === 'Approved Leave'
            ? 'info'
            : 'danger';
        return <StatusText label={row.todayStatus} tone={tone} />;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Faculty Dashboard"
        description="Assigned cohorts: CSE Year 3 Section A & Year 2 Section B."
        actions={
          <>
            <Link
              to="/teacher/qr-attendance"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#172B4D] hover:bg-[#1f3966] text-white text-xs font-medium transition-colors whitespace-nowrap"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>Generate QR Attendance</span>
            </Link>
            <Link
              to="/teacher/marks"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#172B4D] text-xs font-medium transition-colors whitespace-nowrap"
            >
              <span>Enter Marks</span>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <DashboardCard
          title="Total Students"
          value={teacherStats.totalStudents}
          subtitle="Assigned class strength"
          icon={Users}
          accentColor="#172B4D"
          to="/teacher/students"
        />
        <DashboardCard
          title="Present Today"
          value={teacherStats.presentToday}
          subtitle="Verified via QR / roll"
          icon={UserCheck}
          accentColor="#2EAD72"
          to="/teacher/qr-attendance"
        />
        <DashboardCard
          title="Absent Today"
          value={teacherStats.absentToday}
          subtitle="Excludes approved leave"
          icon={UserX}
          accentColor="#D64545"
          to="/teacher/qr-attendance"
        />
        <DashboardCard
          title="Average Attendance"
          value={`${teacherStats.averageAttendance}%`}
          subtitle="Across assigned courses"
          icon={Percent}
          accentColor="#4A90E2"
          to="/teacher/reports"
        />
        <DashboardCard
          title="Pending Assignments"
          value={teacherStats.pendingAssignments}
          subtitle="Awaiting submission review"
          icon={FileText}
          accentColor="#F0A23B"
          to="/teacher/assignments"
        />
        <DashboardCard
          title="Upcoming Quizzes"
          value={teacherStats.upcomingQuizzes}
          subtitle="Scheduled this week"
          icon={HelpCircle}
          accentColor="#4A90E2"
          to="/teacher/quizzes"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[#172B4D]">
                Weekly Class Attendance Trend
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Daily present vs. absent headcount across assigned sections
              </p>
            </div>
            <Link
              to="/teacher/early-warning"
              className="text-xs font-medium text-[#4A90E2] hover:underline whitespace-nowrap"
            >
              Review Early Warnings
            </Link>
          </div>

          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teacherAttendanceTrend} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="present" name="Present" fill="#2EAD72" radius={[4, 4, 0, 0]} />
                <Bar dataKey="absent" name="Absent" fill="#F0A23B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#172B4D]">Early Warning Watchlist</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Rule-based alerts below 75% attendance or passing threshold
            </p>

            <div className="mt-4 divide-y divide-slate-100">
              <div className="py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#172B4D]">Nandini Iyer</span>
                  <span className="font-mono text-xs text-[#D64545] tabular-nums">61%</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">22CS031 · Attendance below 65%</p>
              </div>
              <div className="py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#172B4D]">Rohan Kulkarni</span>
                  <span className="font-mono text-xs text-[#C87D18] tabular-nums">71%</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">22CS019 · Borderline attendance (65–74%)</p>
              </div>
              <div className="py-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#172B4D]">Aditya Verma</span>
                  <span className="font-mono text-xs text-[#C87D18] tabular-nums">58% marks</span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">22CS074 · Consecutive mark decline</p>
              </div>
            </div>
          </div>

          <Link
            to="/teacher/early-warning"
            className="w-full py-2.5 px-4 rounded-lg bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 text-center text-xs font-medium text-[#172B4D] transition-colors"
          >
            Open Early Warning System
          </Link>
        </section>
      </div>

      <DataTable
        title="Assigned Class Roster"
        subtitle="Search by student name or register number, or filter by attendance status"
        columns={studentColumns}
        data={teacherStudentsRoster}
        searchPlaceholder="Search name or register no..."
        searchFields={['registerNumber', 'name', 'year', 'section']}
        filterConfig={{
          field: 'todayStatus',
          options: ['Present', 'Absent', 'Approved Leave'],
        }}
      />
    </div>
  );
}
