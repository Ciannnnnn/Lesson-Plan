import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useApp } from './context/AppContext';
import schoolLogo from '../Assets/Pictures/zambalesNSH.jpg';
import TeacherOverviewPage from './pages/teacher/TeacherOverviewPage';
import TeacherDllEditorPage from './pages/teacher/TeacherDllEditorPage';
import TeacherSubmissionsPage from './pages/teacher/TeacherSubmissionsPage';
import AdminOverviewPage from './pages/admin/AdminOverviewPage';
import AdminTrackerPage from './pages/admin/AdminTrackerPage';
import AdminReviewsPage from './pages/admin/AdminReviewsPage';
import AdminTeachersPage from './pages/admin/AdminTeachersPage';

function LoginPage() {
  const navigate = useNavigate();
  const { currentUser, login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  if (currentUser?.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }
  if (currentUser?.role === 'teacher') {
    return <Navigate to="/teacher" replace />;
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setMessage('Please enter both email/username and password.');
      return;
    }

    const result = login(email, password);
    if (result.ok) {
      navigate(result.user.role === 'admin' ? '/admin' : '/teacher');
    } else {
      setMessage(result.error);
    }
  }

  return (
    <div className="login-page">
      <header className="login-topbar">
        <a className="login-brand" href="/" aria-label="Zambales National High School Lesson Planner">
          <img className="brand-logo-img" src={schoolLogo} alt="Zambales National High School logo" />
          <span>Zambales National High School</span>
        </a>
      </header>

      <main className="login-content">
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Make room for meaningful learning.</h1>
          <p className="intro-copy">
            Prepare weekly DepEd Daily Lesson Logs (DLL), auto-fill structured templates,
            and track faculty submissions with clarity.
          </p>
        </section>

        <section className="login-panel" aria-labelledby="login-title">
          <div className="panel-heading">
            <h2 id="login-title">Welcome back</h2>
            <p>Sign in with your Teacher account.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email or Username</label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter your email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <div className="password-input-wrap">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  className="password-toggle"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                >
                  {showPassword ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.89 1 12c.73-2.06 1.98-3.88 3.57-5.3" />
                      <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8a11.05 11.05 0 0 1-2.16 3.52" />
                      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                      <path d="m1 1 22 22" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            <button className="submit-button" type="submit">Sign in</button>
            {message && <p className="message" role="alert">{message}</p>}
          </form>
        </section>
      </main>

      <footer className="login-footer">
        <span>&copy; {new Date().getFullYear()} DepEd Lesson Planner &bull; High School DLL System</span>
      </footer>
    </div>
  );
}

function RequireRole({ role, children }) {
  const { currentUser } = useApp();
  if (!currentUser) {
    return <Navigate to="/" replace />;
  }
  if (currentUser.role !== role) {
    return <Navigate to={currentUser.role === 'admin' ? '/admin' : '/teacher'} replace />;
  }
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      {/* Teacher Dashboard */}
      <Route
        path="/teacher"
        element={
          <RequireRole role="teacher">
            <TeacherOverviewPage />
          </RequireRole>
        }
      />
      <Route
        path="/teacher/dll"
        element={
          <RequireRole role="teacher">
            <TeacherDllEditorPage />
          </RequireRole>
        }
      />
      <Route
        path="/teacher/submissions"
        element={
          <RequireRole role="teacher">
            <TeacherSubmissionsPage />
          </RequireRole>
        }
      />

      {/* Admin Dashboard */}
      <Route
        path="/admin"
        element={
          <RequireRole role="admin">
            <AdminOverviewPage />
          </RequireRole>
        }
      />
      <Route
        path="/admin/tracker"
        element={
          <RequireRole role="admin">
            <AdminTrackerPage />
          </RequireRole>
        }
      />
      <Route
        path="/admin/reviews"
        element={
          <RequireRole role="admin">
            <AdminReviewsPage />
          </RequireRole>
        }
      />
      <Route
        path="/admin/teachers"
        element={
          <RequireRole role="admin">
            <AdminTeachersPage />
          </RequireRole>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
