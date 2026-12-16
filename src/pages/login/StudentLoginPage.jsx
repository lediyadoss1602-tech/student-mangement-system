import { GraduationCap } from 'lucide-react';
import { LoginForm } from '../../components/auth/LoginForm';

export default function StudentLoginPage() {
  return (
    <LoginForm
      role="student"
      portalTitle="Student Portal Login"
      portalSubtitle="Attendance, marks, assignments, placements & leave"
      emailPlaceholder="student@edutrack.edu"
      roleIcon={GraduationCap}
      accentColor="#2EAD72"
    />
  );
}
