
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, LogOut, UserRound, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const baseLink = 'text-sm font-medium text-slate-300 hover:text-white transition duration-300';
const active = ({ isActive }) =>
  `${baseLink} ${isActive ? '!text-cyan-300' : ''}`;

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

  const profilePath = role === 'ADMIN'
    ? '/admin/profile'
    : role === 'STAFF'
      ? '/staff/profile'
      : '/profile';

  const onLogout = async () => {
    await logout();
    setOpen(false);
    navigate('/');
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4">
        <nav className="glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between !bg-[#0b1022]/80 !border-white/10">

          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => setOpen(false)}
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-cyan-400 text-white flex items-center justify-center font-display font-bold shadow-glow group-hover:scale-110 transition duration-300">
              S
            </div>

            <div className="leading-tight">
              <div className="font-display font-bold text-white tracking-tight">
                SmartWell
              </div>
              <div className="text-[11px] text-slate-400 -mt-0.5">
                Student support, made human
              </div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <NavLink to="/" className={active}>Home</NavLink>
            <NavLink to="/departments" className={active}>Departments</NavLink>

            {isAuthenticated && isStudent && (
              <NavLink to="/dashboard" className={active}>My Space</NavLink>
            )}

            {isAuthenticated && isStudent && (
              <NavLink to="/track-request" className={active}>Track request</NavLink>
            )}

            {isAuthenticated && portal && (
              <NavLink to={portal.to} className={active}>
                {portal.label}
              </NavLink>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  to={profilePath}
                  className="btn-ghost !text-slate-300"
                >
                  <UserRound size={16} />
                  {user?.fullName?.split(' ')[0] || 'Profile'}
                </Link>

                <button
                  onClick={onLogout}
                  className="btn-secondary !py-2.5 !px-4"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">
                  Sign in
                </Link>

                <Link
                  to="/register"
                  className="btn-primary !py-2.5"
                >
                  <Sparkles size={15} />
                  Get started
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-xl hover:bg-white/10 text-white transition"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-2 glass !bg-[#0b1022]/95 rounded-2xl p-4 flex flex-col gap-4 !border-white/10">
            <NavLink to="/" className={active} onClick={() => setOpen(false)}>
              Home
            </NavLink>

            <NavLink to="/departments" className={active} onClick={() => setOpen(false)}>
              Departments
            </NavLink>

            {isAuthenticated && isStudent && (
              <NavLink to="/dashboard" className={active} onClick={() => setOpen(false)}>
                My Space
              </NavLink>
            )}

            {isAuthenticated && isStudent && (
              <NavLink to="/track-request" className={active} onClick={() => setOpen(false)}>
                Track request
              </NavLink>
            )}

            {isAuthenticated && portal && (
              <NavLink to={portal.to} className={active} onClick={() => setOpen(false)}>
                {portal.label}
              </NavLink>
            )}

            <div className="h-px bg-white/10 my-1" />

            {isAuthenticated ? (
              <>
                <Link
                  to={profilePath}
                  className={baseLink}
                  onClick={() => setOpen(false)}
                >
                  Profile
                </Link>

                <button
                  onClick={onLogout}
                  className="btn-secondary w-full justify-center"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="btn-secondary w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Link>

                <Link
                  to="/register"
                  className="btn-primary w-full justify-center"
                  onClick={() => setOpen(false)}
                >
                  <Sparkles size={15} />
                  Get started
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
