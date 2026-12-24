import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import schoolLogo from '../Assets/Pictures/zambalesNSH.jpg';
import {
  CheckSquareIcon,
  ClipboardListIcon,
  CloseIcon,
  FileEditIcon,
  FolderIcon,
  LayoutIcon,
  LogOutIcon,
  MenuIcon,
  UsersIcon,
} from './Icons';

const TEACHER_NAV = [
  { key: 'overview', label: 'Overview', path: '/teacher', Icon: LayoutIcon },
  { key: 'editor', label: 'Weekly DLL Editor', path: '/teacher/dll', Icon: FileEditIcon },
  { key: 'submissions', label: 'My Submissions', path: '/teacher/submissions', Icon: FolderIcon },
];

const ADMIN_NAV = [
  { key: 'overview', label: 'Overview', path: '/admin', Icon: LayoutIcon },
  { key: 'tracker', label: 'Submission Tracker', path: '/admin/tracker', Icon: ClipboardListIcon },
  { key: 'reviews', label: 'Review DLLs', path: '/admin/reviews', Icon: CheckSquareIcon },
  { key: 'teachers', label: 'Accounts & Faculty', path: '/admin/teachers', Icon: UsersIcon },
];

export default function PortalLayout({
  title,
  subtitle,
  actions,
  stickyTopbar = false,
  children,
}) {
  const { currentUser, schoolSettings, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const topbarRef = useRef(null);
  const [topbarHeight, setTopbarHeight] = useState(0);

  const isAdmin = currentUser?.role === 'admin';
  const navItems = isAdmin ? ADMIN_NAV : TEACHER_NAV;

  useEffect(() => {
    setSidebarOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!stickyTopbar || !topbarRef.current) {
      setTopbarHeight(0);
      return undefined;
    }

    const el = topbarRef.current;
    const updateHeight = () => setTopbarHeight(el.offsetHeight);
    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateHeight);
    return () => window.removeEventListener('resize', updateHeight);
  }, [stickyTopbar]);

  function isActive(path) {
    if (path === '/teacher' || path === '/admin') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  }

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div className="portal-shell">
      {sidebarOpen && (
        <div
          className="sidebar-backdrop no-print"
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside className={`portal-sidebar no-print ${sidebarOpen ? 'open' : ''}`}>
        <div className="portal-brand">
          <img
            src={schoolLogo}
            alt="Zambales National High School logo"
            className="portal-brand-logo"
          />
          <div className="portal-brand-text">
            <div className="portal-brand-name">Lesson Planner</div>
            <div className="portal-brand-role">
              {isAdmin ? 'Admin Portal' : 'Teacher Portal'}
            </div>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            aria-label="Close navigation menu"
            onClick={() => setSidebarOpen(false)}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="portal-nav" aria-label="Portal navigation">
          <div className="portal-nav-label">Navigation</div>
          {navItems.map(({ key, label, path, Icon }) => (
            <Link
              key={key}
              to={path}
              className={`portal-nav-link ${isActive(path) ? 'active' : ''}`}
            >
              <Icon size={17} className="nav-icon" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <div className="portal-sidebar-footer">
          <div className="portal-school-name">{schoolSettings.schoolName}</div>
          <div className="portal-school-meta">
            {schoolSettings.currentQuarter} &bull; SY {schoolSettings.schoolYear}
          </div>
          <button
            type="button"
            className="sidebar-logout-btn"
            onClick={handleLogout}
          >
            <LogOutIcon size={15} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div
        className="portal-main"
        style={
          stickyTopbar && topbarHeight
            ? { '--sticky-topbar-height': `${topbarHeight}px` }
            : undefined
        }
      >
        <header
          ref={topbarRef}
          className={`portal-topbar no-print ${stickyTopbar ? 'portal-topbar-sticky' : ''}`}
        >
          <div className="portal-topbar-left">
            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Open navigation menu"
              aria-expanded={sidebarOpen}
              onClick={() => setSidebarOpen(true)}
            >
              <MenuIcon size={20} />
            </button>
            <div className="portal-topbar-title">
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>
          </div>

          {actions && <div className="portal-topbar-right">{actions}</div>}
        </header>

        <main className="portal-content">{children}</main>
      </div>
    </div>
  );
}
