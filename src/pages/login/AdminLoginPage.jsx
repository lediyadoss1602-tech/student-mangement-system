import { ShieldCheck } from 'lucide-react';
import { LoginForm } from '../../components/auth/LoginForm';

export default function AdminLoginPage() {
  return (
    <LoginForm
      role="admin"
      portalTitle="Admin Portal Login"
      portalSubtitle="System governance, faculty, placements & grievances"
      emailPlaceholder="admin@edutrack.edu"
      roleIcon={ShieldCheck}
      accentColor="#172B4D"
    />
  );
}
