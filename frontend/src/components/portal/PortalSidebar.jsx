import { Link, NavLink } from 'react-router-dom';
import { LogOut, ShieldCheck, Sparkles, X } from 'lucide-react';
import { initials } from '../../lib/portal';

export default function PortalSidebar({ nav, roleLabel, accent, open, onClose, onLogout, user }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-ink-900/40 backdrop-blur-sm transition-opacity lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85%] border-r border-white/70 bg-white/85 backdrop-blur-2xl transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 pt-6">
            <Link to="/" className="group flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-lavender-400 font-display font-bold text-white shadow-glow transition group-hover:scale-105">S</span>
              <span className="leading-tight">
                <span className="block font-display font-bold tracking-tight text-ink-900">SmartWell</span>
                <span className="block text-[11px] text-slate-500">Student support, made human</span>
              </span>
            </Link>
            <button type="button" onClick={onClose} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 lg:hidden" aria-label="Close navigation">
              <X size={18} />
            </button>
          </div>

          <div className="mt-5 px-5">
            <span className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r ${accent} px-3 py-1 text-[11px] font-semibold text-white shadow-glow`}>
              <ShieldCheck size={12} /> {roleLabel}
            </span>
          </div>

          <nav className="mt-5 flex-1 space-y-1 overflow-y-auto px-3 pb-4" aria-label={`${roleLabel} navigation`}>
            {nav.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) => `group flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${isActive ? `bg-gradient-to-r ${accent} text-white shadow-glow` : 'text-slate-600 hover:bg-white hover:text-ink-900'}`}
                >
                  {({ isActive }) => (
                    <>
                      <span className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-50 group-hover:text-brand-600'}`}>
                        <Icon size={16} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          <div className="border-t border-slate-200/70 p-3">
            <div className="rounded-2xl bg-slate-50/80 p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-lavender-400 text-sm font-bold text-white">
                  {initials(user?.fullName)}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{user?.fullName || 'Account'}</p>
                  <p className="truncate text-xs text-slate-400">{user?.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
              >
                <LogOut size={14} /> Sign out
              </button>
            </div>
            <p className="mt-3 flex items-center gap-1 px-1 text-[11px] text-slate-400">
              <Sparkles size={11} /> Live service data
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
