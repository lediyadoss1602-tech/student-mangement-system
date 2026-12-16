import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, GraduationCap, Lock, Mail, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export function LoginForm({
  role,
  portalTitle,
  portalSubtitle,
  emailPlaceholder,
  roleIcon: RoleIcon,
  accentColor = '#4A90E2',
}) {
  const navigate = useNavigate();
  const { login, enterPreviewPortal, requestPasswordReset, authLoading } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [resetError, setResetError] = useState('');

  const destination = `/${role}`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await login({ role, email, password });
      navigate(destination);
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    }
  };

  const handlePreviewEntry = async () => {
    setError('');
    try {
      await enterPreviewPortal(role);
      navigate(destination);
    } catch (err) {
      setError(err.message || 'Could not open portal preview.');
    }
  };

  const handleResetSubmit = async (event) => {
    event.preventDefault();
    setResetError('');
    setResetMessage('');
    try {
      const msg = await requestPasswordReset(resetEmail);
      setResetMessage(msg);
    } catch (err) {
      setResetError(err.message || 'Unable to process password reset.');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex flex-col justify-between">
      <header className="bg-white border-b border-slate-200 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-[#172B4D] font-semibold text-lg tracking-tight whitespace-nowrap"
          >
            <span className="w-8 h-8 rounded-lg bg-[#172B4D] text-white flex items-center justify-center">
              <GraduationCap className="w-4.5 h-4.5" aria-hidden="true" />
            </span>
            <span>EduTrack</span>
          </Link>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#172B4D] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Portals</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-[440px] bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${accentColor}16`, color: accentColor }}
            >
              <RoleIcon className="w-5.5 h-5.5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-[#172B4D] tracking-tight">
                {portalTitle}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">{portalSubtitle}</p>
            </div>
          </div>

          {!forgotMode ? (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {error ? (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-[#D64545]"
                >
                  {error}
                </div>
              ) : null}

              <div>
                <label
                  htmlFor={`${role}-email`}
                  className="block text-xs font-semibold text-[#172B4D] mb-1.5"
                >
                  Email ID
                </label>
                <div className="relative">
                  <Mail
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id={`${role}-email`}
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={emailPlaceholder}
                    className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-lg text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#4A90E2]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor={`${role}-password`}
                    className="block text-xs font-semibold text-[#172B4D]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotMode(true);
                      setResetEmail(email);
                      setResetError('');
                      setResetMessage('');
                    }}
                    className="text-xs font-medium text-[#4A90E2] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    id={`${role}-password`}
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-lg text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#4A90E2]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-slate-500 hover:text-[#172B4D] cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Eye className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-2.5 px-4 rounded-lg bg-[#172B4D] hover:bg-[#1f3966] disabled:opacity-60 text-white text-sm font-medium transition-colors cursor-pointer"
              >
                {authLoading ? 'Signing in...' : 'Sign In'}
              </button>

              <div className="pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handlePreviewEntry}
                  disabled={authLoading}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#F5F7FA] hover:bg-slate-200/70 border border-slate-200 text-[#172B4D] text-xs font-medium transition-colors cursor-pointer"
                >
                  Open Phase 1 {role.charAt(0).toUpperCase() + role.slice(1)} Dashboard Preview
                </button>
                <p className="mt-2 text-[11px] text-slate-500 text-center leading-relaxed">
                  Phase 1 UI preview mode. Firebase Authentication enforces live credentials in Phase 2.
                </p>
              </div>
            </form>
          ) : (
            <form onSubmit={handleResetSubmit} className="space-y-4" noValidate>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter your registered institutional email address. A password reset link will be dispatched once verified.
              </p>

              {resetError ? (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-[#D64545]"
                >
                  {resetError}
                </div>
              ) : null}

              {resetMessage ? (
                <div
                  role="status"
                  className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-[#2EAD72] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{resetMessage}</span>
                </div>
              ) : null}

              <div>
                <label
                  htmlFor={`${role}-reset-email`}
                  className="block text-xs font-semibold text-[#172B4D] mb-1.5"
                >
                  Registered Email ID
                </label>
                <input
                  id={`${role}-reset-email`}
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder={emailPlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F5F7FA] border border-slate-200 rounded-lg text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#4A90E2]"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setForgotMode(false)}
                  className="flex-1 py-2.5 px-4 rounded-lg border border-slate-200 text-slate-700 hover:bg-[#F5F7FA] text-sm font-medium transition-colors cursor-pointer"
                >
                  Back to Login
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#4A90E2] hover:bg-[#3a7dc9] text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      <footer className="py-4 px-6 text-center text-xs text-slate-500">
        EduTrack — Smart Academic &amp; Campus Management System
      </footer>
    </div>
  );
}
