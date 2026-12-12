import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight, Home, LogOut, Menu } from 'lucide-react';
import { initials, roleLabel } from '../../lib/portal';

export default function PortalTopbar({ onMenu, crumbs, user, onLogout }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/70 bg-white/70 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-ink-800 transition hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <nav aria-label="Breadcrumb" className="hidden min-w-0 items-center gap-1.5 text-sm text-slate-400 sm:flex">
          <Home size={14} className="shrink-0" />
          {crumbs.map((crumb, index) => (
            <span key={`${crumb.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && <ChevronRight size={13} className="shrink-0 text-slate-300" />}
              {crumb.to
                ? <Link to={crumb.to} className="truncate transition hover:text-brand-700">{crumb.label}</Link>
                : <span className="truncate font-semibold text-ink-800">{crumb.label}</span>}
            </span>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/"
            className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-brand-200 hover:text-brand-700 sm:inline-flex"
          >
            Student site <ArrowUpRight size={13} />
          </Link>
          <span className="hidden rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 md:inline-flex">
            {roleLabel(user?.role)}
          </span>
          <span
            className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-lavender-400 text-xs font-bold text-white sm:flex"
            title={user?.fullName}
          >
            {initials(user?.fullName)}
          </span>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 transition hover:border-rose-200 hover:text-rose-600 sm:hidden"
            aria-label="Sign out"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </header>
  );
}
