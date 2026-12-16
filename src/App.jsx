import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DashboardLayout } from './components/layout/DashboardLayout';
import LandingPage from './pages/LandingPage';
import AdminLoginPage from './pages/login/AdminLoginPage';
import TeacherLoginPage from './pages/login/TeacherLoginPage';
import StudentLoginPage from './pages/login/StudentLoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminModulePage from './pages/admin/AdminModulePage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import TeacherModulePage from './pages/teacher/TeacherModulePage';
import StudentDashboard from './pages/student/StudentDashboard';
import StudentModulePage from './pages/student/StudentModulePage';

function ProtectedPortal({ allowedRole }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to={`/login/${allowedRole}`} replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return (
    <DashboardLayout role={allowedRole}>
      <Outlet />
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/login/admin" element={<AdminLoginPage />} />
          <Route path="/login/teacher" element={<TeacherLoginPage />} />
          <Route path="/login/student" element={<StudentLoginPage />} />

          <Route path="/admin" element={<ProtectedPortal allowedRole="admin" />}>
            <Route index element={<AdminDashboard />} />
            <Route path="teachers" element={<AdminModulePage moduleKey="teachers" />} />
            <Route path="students" element={<AdminModulePage moduleKey="students" />} />
            <Route path="departments" element={<AdminModulePage moduleKey="departments" />} />
            <Route path="placements" element={<AdminModulePage moduleKey="placements" />} />
            <Route path="grievances" element={<AdminModulePage moduleKey="grievances" />} />
            <Route path="reports" element={<AdminModulePage moduleKey="reports" />} />
          </Route>

          <Route path="/teacher" element={<ProtectedPortal allowedRole="teacher" />}>
            <Route index element={<TeacherDashboard />} />
            <Route path="students" element={<TeacherModulePage moduleKey="students" />} />
            <Route path="qr-attendance" element={<TeacherModulePage moduleKey="qr-attendance" />} />
            <Route path="marks" element={<TeacherModulePage moduleKey="marks" />} />
            <Route path="assignments" element={<TeacherModulePage moduleKey="assignments" />} />
            <Route path="quizzes" element={<TeacherModulePage moduleKey="quizzes" />} />
            <Route path="leave-requests" element={<TeacherModulePage moduleKey="leave-requests" />} />
            <Route path="early-warning" element={<TeacherModulePage moduleKey="early-warning" />} />
            <Route path="achievements" element={<TeacherModulePage moduleKey="achievements" />} />
            <Route path="reports" element={<TeacherModulePage moduleKey="reports" />} />
            <Route path="notifications" element={<TeacherModulePage moduleKey="notifications" />} />
          </Route>

          <Route path="/student" element={<ProtectedPortal allowedRole="student" />}>
            <Route index element={<StudentDashboard />} />
            <Route path="profile" element={<StudentModulePage moduleKey="profile" />} />
            <Route path="attendance" element={<StudentModulePage moduleKey="attendance" />} />
            <Route path="marks" element={<StudentModulePage moduleKey="marks" />} />
            <Route path="assignments" element={<StudentModulePage moduleKey="assignments" />} />
            <Route path="quizzes" element={<StudentModulePage moduleKey="quizzes" />} />
            <Route path="achievements" element={<StudentModulePage moduleKey="achievements" />} />
            <Route path="leave-requests" element={<StudentModulePage moduleKey="leave-requests" />} />
            <Route path="placements" element={<StudentModulePage moduleKey="placements" />} />
            <Route path="grievances" element={<StudentModulePage moduleKey="grievances" />} />
            <Route path="notifications" element={<StudentModulePage moduleKey="notifications" />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
