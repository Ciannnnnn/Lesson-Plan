import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';

const links = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard' },
  { key: 'plans', label: 'My Lesson Plans', path: '#' },
  { key: 'map', label: 'Curriculum Map', path: '#' },
  { key: 'resources', label: 'Resources & Library', path: '#' },
  { key: 'schedules', label: 'Class Schedules', path: '#' },
  { key: 'analytics', label: 'Analytics & Outcomes', path: '#' },
];

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();

    if (!email || !password) {
      setMessage('Please enter both email and password.');
    } else if (email === 'email@gmail.com' && password === 'password') {
      navigate('/dashboard');
    } else {
      setMessage('Invalid email or password.');
    }
  }

  return (
    <div className="login-page">
      <header className="login-topbar">
        <a className="login-brand" href="/" aria-label="Lesson Plan home">
          <span>Lesson Planner</span>
        </a>
      </header>

      <main className="login-content">
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Make room for meaningful learning.</h1>
          <p className="intro-copy">
            A little preparation can open up a world of possibility.
            Pick up where your next great lesson begins.
          </p>
        </section>

        <section className="login-panel" aria-labelledby="login-title">
          <div className="panel-heading">
            <h2 id="login-title">Welcome back</h2>
            <p>Sign in to continue to your lesson plans.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>

            <div className="field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="form-options">
              <label className="remember" htmlFor="remember">
                <input id="remember" name="remember" type="checkbox" />
                <span>Remember me</span>
              </label>
              <a href="#forgot-password">Forgot password?</a>
            </div>

            <button className="submit-button" type="submit">Sign in</button>
            {message && <p className="message" role="alert">{message}</p>}
          </form>
        </section>
      </main>

      <footer className="login-footer">
        <span>&copy; {new Date().getFullYear()} PRMSU IBA</span>
      </footer>
    </div>
  );
}

function DashboardPage() {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="dashboard-brand">Lesson Planner</div>
        <nav>
          {links.map((link) => (
            <a
              key={link.key}
              href={link.path}
              className={link.key === 'dashboard' ? 'active' : ''}
              onClick={(event) => {
                if (link.path === '#') event.preventDefault();
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </aside>

      <header className="dashboard-topbar">
        <div className="breadcrumb">Dashboard &rsaquo; <span>Active Curriculum</span></div>
        <input
          type="search"
          className="search"
          aria-label="Search"
          placeholder="Search lessons, resources, or standards..."
        />
        <div className="profile-menu">
          <button
            type="button"
            className="profile"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen((open) => !open)}
          >
            <svg className="avatar" viewBox="0 0 30 30" aria-hidden="true">
              <circle cx="15" cy="11" r="5" />
              <path d="M5 28a10 10 0 0 1 20 0z" />
            </svg>
            <span>user</span>
          </button>
          {profileOpen && (
            <div className="profile-dropdown">
              <a href="#" onClick={(event) => event.preventDefault()}>Settings</a>
              <a href="/" onClick={(event) => {
                event.preventDefault();
                navigate('/');
              }}>Logout</a>
            </div>
          )}
        </div>
      </header>

      <main className="dashboard-content">
        <section className="glass-card" aria-label="Dashboard content" />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
