import {
  Percent,
  Award,
  FileText,
  HelpCircle,
  QrCode,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer,
  LineChart,
  Line,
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
  studentStats,
  studentSubjectPerformance,
  studentSemesterChart,
} from '../../data/phase1PreviewData';

export default function StudentDashboard() {
  const subjectColumns = [
    { key: 'code', label: 'Code', mono: true, sortable: true },
    { key: 'subject', label: 'Subject', sortable: true },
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
      key: 'internalMarks',
      label: 'Internal',
      align: 'right',
      mono: true,
      sortable: true,
    },
    {
      key: 'externalMarks',
      label: 'External',
      align: 'right',
      mono: true,
      sortable: true,
    },
    {
      key: 'total',
      label: 'Total',
      align: 'right',
      mono: true,
      render: (row) => `${row.internalMarks + row.externalMarks}/${row.maxMarks}`,
    },
    { key: 'nextTask', label: 'Upcoming Activity' },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Dashboard"
        description="Meera Sundaram · Register No. 22CS048 · B.Tech CSE Year 3 Section A"
        actions={
          <>
            <Link
              to="/student/attendance"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#172B4D] hover:bg-[#1f3966] text-white text-xs font-medium transition-colors whitespace-nowrap"
            >
              <QrCode className="w-4 h-4" aria-hidden="true" />
              <span>Scan QR Attendance</span>
            </Link>
            <Link
              to="/student/assignments"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-slate-300 text-[#172B4D] text-xs font-medium transition-colors whitespace-nowrap"
            >
              <span>View Assignments</span>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <DashboardCard
          title="Overall Attendance"
          value={`${studentStats.overallAttendance}%`}
          subtitle="75% minimum required"
          icon={Percent}
          accentColor="#2EAD72"
          to="/student/attendance"
        />
        <DashboardCard
          title="Current CGPA"
          value={studentStats.cgpa.toFixed(2)}
          subtitle="Across 5 semesters"
          icon={TrendingUp}
          accentColor="#4A90E2"
          to="/student/marks"
        />
        <DashboardCard
          title="Pending Assignments"
          value={studentStats.pendingAssignments}
          subtitle="Due within 7 days"
          icon={FileText}
          accentColor="#F0A23B"
          to="/student/assignments"
        />
        <DashboardCard
          title="Upcoming Quizzes"
          value={studentStats.upcomingQuizzes}
          subtitle="Distributed Systems · Dec 21"
          icon={HelpCircle}
          accentColor="#4A90E2"
          to="/student/quizzes"
        />
        <DashboardCard
          title="Approved Achievements"
          value={studentStats.approvedAchievements}
          subtitle="Published to portfolio"
          icon={Award}
          accentColor="#2EAD72"
          to="/student/achievements"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
            <div>
              <h2 className="text-base font-semibold text-[#172B4D]">
                Semester Attendance &amp; GPA Progression
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Attendance percentage across completed semesters
              </p>
            </div>
            <Link
              to="/student/marks"
              className="text-xs font-medium text-[#4A90E2] hover:underline whitespace-nowrap"
            >
              View Marks Breakdown
            </Link>
          </div>

          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={studentSemesterChart} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="semester" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 100]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  name="Attendance %"
                  stroke="#4A90E2"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: '#172B4D' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#172B4D]">Attendance Threshold Guide</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Calculated as (Present Days / Total Working Days) × 100
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-between">
                <span className="font-medium text-[#172B4D]">75% and above</span>
                <StatusText label="Eligible" tone="success" />
              </div>
              <div className="p-3 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-between">
                <span className="font-medium text-[#172B4D]">65% to 74%</span>
                <StatusText label="Borderline" tone="warning" />
              </div>
              <div className="p-3 rounded-lg bg-[#F5F7FA] border border-slate-200 flex items-center justify-between">
                <span className="font-medium text-[#172B4D]">Below 65%</span>
                <StatusText label="Critical" tone="danger" />
              </div>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Approved leave is tracked separately and never automatically counted toward present days.
          </p>
        </section>
      </div>

      <DataTable
        title="Subject-Wise Attendance & Marks"
        subtitle="Current semester subjects with threshold status indicators"
        columns={subjectColumns}
        data={studentSubjectPerformance}
        searchPlaceholder="Search subject code or name..."
        searchFields={['code', 'subject', 'nextTask']}
      />
    </div>
  );
}
