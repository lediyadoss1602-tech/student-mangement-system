import { BookOpenCheck } from 'lucide-react';
import { LoginForm } from '../../components/auth/LoginForm';

export default function TeacherLoginPage() {
  return (
    <LoginForm
      role="teacher"
      portalTitle="Teacher Portal Login"
      portalSubtitle="Classes, QR attendance, marks & early warnings"
      emailPlaceholder="faculty@edutrack.edu"
      roleIcon={BookOpenCheck}
      accentColor="#4A90E2"
    />
  );
}
