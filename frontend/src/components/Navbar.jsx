import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const baseLink = 'text-sm font-medium text-ink-700 hover:text-brand-700 transition';
const active = ({ isActive }) => `${baseLink} ${isActive ? 'text-brand-700' : ''}`;

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const role = user?.role;
  const isStudent = !role || role === 'STUDENT';
  const portal = role === 'ADMIN'
    ? { to: '/admin/dashboard', label: 'Admin portal' }
    : role === 'STAFF'
      ? { to: '/staff/dashboard', label: 'Staff workspace' }
      : null;
  const profilePath = role === 'ADMIN' ? '/admin/profile' : role === 'STAFF' ? '/staff/profile' : '/profile';

  const onLogout = async () => {
    await logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <nav className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-lavender-400 text-white flex items-center justify-center font-display font-bold shadow-glow group-hover:scale-105 transition">S</div>
            <div className="leading-tight">
              <div className="font-display font-bold text-ink-900 tracking-tight">SmartWell</div>
              <div className="text-[11px] text-slate-500 -mt-0.5">Student support, made human</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={active}>Home</NavLink>
            <NavLink to="/departments" className={active}>Departments</NavLink>
            {isAuthenticated && isStudent && <NavLink to="/dashboard" className={active}>My Space</NavLink>}
            {isAuthenticated && isStudent && <NavLink to="/track-request" className={active}>Track request</NavLink>}
            {isAuthenticated && portal && <NavLink to={portal.to} className={active}>{portal.label}</NavLink>}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link to={profilePath} className="btn-ghost"><UserRound size={16} />{user?.fullName?.split(' ')[0] || 'Profile'}</Link>
                <button onClick={onLogout} className="btn-secondary !py-2.5 !px-4"><LogOut size={16} />Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">Sign in</Link>
                <Link to="/register" className="btn-primary !py-2.5">Get started</Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2 rounded-xl hover:bg-slate-100 text-ink-800" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass rounded-2xl p-4 flex flex-col gap-3">
            <NavLink to="/" className={active} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/departments" className={active} onClick={() => setOpen(false)}>Departments</NavLink>
            {isAuthenticated && isStudent && <NavLink to="/dashboard" className={active} onClick={() => setOpen(false)}>My Space</NavLink>}
            {isAuthenticated && isStudent && <NavLink to="/track-request" className={active} onClick={() => setOpen(false)}>Track request</NavLink>}
            {isAuthenticated && portal && <NavLink to={portal.to} className={active} onClick={() => setOpen(false)}>{portal.label}</NavLink>}
            <div className="h-px bg-slate-200/70 my-1" />
            {isAuthenticated ? (
              <>
                <Link to={profilePath} className={baseLink} onClick={() => setOpen(false)}>Profile</Link>
                <button onClick={onLogout} className="btn-secondary w-full justify-center">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary w-full justify-center" onClick={() => setOpen(false)}>Sign in</Link>
                <Link to="/register" className="btn-primary w-full justify-center" onClick={() => setOpen(false)}>Get started</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
