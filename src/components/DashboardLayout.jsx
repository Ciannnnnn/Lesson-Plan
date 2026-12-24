import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const navLinks = [
  { key: 'dashboard', label: 'Dashboard', path: '/dashboard', subtitle: 'Active Curriculum' },
  { key: 'plans', label: 'My Lesson Plans', path: '/lesson-plans', subtitle: 'Drafts & Published' },
  { key: 'map', label: 'Curriculum Map', path: '/curriculum-map', subtitle: 'Term Overview' },
  { key: 'resources', label: 'Resources & Library', path: '/resources', subtitle: 'Teaching Materials' },
  { key: 'schedules', label: 'Class Schedules', path: '/schedules', subtitle: 'Weekly Timetable' },
  { key: 'analytics', label: 'Analytics & Outcomes', path: '/analytics', subtitle: 'Learning Progress' },
];

export default function DashboardLayout({ activeKey, pageTitle, subtitle, children }) {
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <div className="dashboard-page">
      <aside className="sidebar">
        <div className="dashboard-brand">Lesson Planner</div>
        <nav aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.key}
              to={link.path}
              className={link.key === activeKey ? 'active' : ''}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      <header className="dashboard-topbar">
        <div className="breadcrumb">
          {pageTitle} &rsaquo; <span>{subtitle}</span>
        </div>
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
              <a href="#settings" onClick={(event) => event.preventDefault()}>Settings</a>
              <a
                href="/"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('/');
                }}
              >
                Logout
              </a>
            </div>
          )}
        </div>
      </header>

      <main className="dashboard-content">
        <section className="glass-card" aria-label={`${pageTitle} content`}>
          {children}
        </section>
      </main>
    </div>
  );
}
