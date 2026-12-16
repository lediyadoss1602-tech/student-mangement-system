import { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'edutrack_phase1_session';

const ROLE_PROFILES = {
  admin: {
    uid: 'phase1-admin-01',
    role: 'admin',
    displayName: 'Dr. Kavitha Ramanathan',
    title: 'Dean of Academic Operations',
    email: 'admin@edutrack.edu',
    department: 'Central Administration',
  },
  teacher: {
    uid: 'phase1-teacher-01',
    role: 'teacher',
    displayName: 'Prof. Arvind Krishnan',
    title: 'Associate Professor · CSE',
    email: 'arvind.cse@edutrack.edu',
    department: 'Computer Science & Engineering',
    assignedClasses: ['CSE · Year 3 · Sec A', 'CSE · Year 2 · Sec B'],
  },
  student: {
    uid: 'phase1-student-01',
    role: 'student',
    displayName: 'Meera Sundaram',
    title: 'B.Tech CSE · Year 3 · Section A',
    email: 'meera.22cs048@edutrack.edu',
    registerNumber: '22CS048',
    department: 'Computer Science & Engineering',
    year: 'Year 3',
    section: 'Section A',
  },
};

const AuthContext = createContext(null);

function readStoredSession() {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStoredSession());
  const [authLoading, setAuthLoading] = useState(false);

  const persistUser = (profile) => {
    setUser(profile);
    try {
      if (profile) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
      } else {
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  /**
   * Phase 1 Login Handler
   * In Phase 2, this will invoke Firebase Auth signInWithEmailAndPassword
   * and verify the user's role claim from Firestore `users/{uid}`.
   */
  const login = async ({ role, email, password }) => {
    setAuthLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 350));

    const trimmedEmail = (email || '').trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedEmail)) {
      setAuthLoading(false);
      throw new Error('Please enter a valid institutional email address.');
    }

    if (!password || password.length < 6) {
      setAuthLoading(false);
      throw new Error('Password must be at least 6 characters.');
    }

    const baseProfile = ROLE_PROFILES[role];
    if (!baseProfile) {
      setAuthLoading(false);
      throw new Error('Unsupported portal role selected.');
    }

    const sessionUser = {
      ...baseProfile,
      email: trimmedEmail,
    };

    persistUser(sessionUser);
    setAuthLoading(false);
    return sessionUser;
  };

  /**
   * Quick UI preview helper for Phase 1 layout verification.
   * Removed in Phase 2 when Firebase Authentication enforces real credentials.
   */
  const enterPreviewPortal = async (role) => {
    setAuthLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 200));
    const baseProfile = ROLE_PROFILES[role];
    if (!baseProfile) {
      setAuthLoading(false);
      throw new Error('Invalid role.');
    }
    persistUser(baseProfile);
    setAuthLoading(false);
    return baseProfile;
  };

  const requestPasswordReset = async (email) => {
    const trimmedEmail = (email || '').trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      throw new Error('Enter a valid email address to receive a reset link.');
    }
    await new Promise((resolve) => setTimeout(resolve, 300));
    return `Password reset instructions prepared for ${trimmedEmail}. (Firebase Auth email delivery activates in Phase 2.)`;
  };

  const logout = () => {
    persistUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        authLoading,
        login,
        enterPreviewPortal,
        requestPasswordReset,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
