import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ToastProvider } from './ToastProvider';
import PortalSidebar from './PortalSidebar';
import PortalTopbar from './PortalTopbar';

const ACCENTS = {
  brand: 'from-brand-600 to-indigo-600',
  violet: 'from-indigo-600 to-lavender-400',
  ink: 'from-ink-900 to-brand-700',
};

function buildCrumbs(nav, pathname) {
  const match = nav
    .filter((item) => pathname === item.to || pathname.startsWith(`${item.to}/`))
    .sort((a, b) => b.to.length - a.to.length)[0];
  const crumbs = [{ label: 'Home', to: '/' }];
  if (match) {
    crumbs.push({ label: match.label, to: match.to });
    if (pathname !== match.to) crumbs.push({ label: 'Details' });
  } else {
    crumbs.push({ label: 'Workspace' });
  }
  return crumbs;
}

export default function PortalShell({ nav, workspaceLabel, accent = 'brand', children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const crumbs = useMemo(() => buildCrumbs(nav, location.pathname), [nav, location.pathname]);
  const accentClasses = ACCENTS[accent] || ACCENTS.brand;

  const onLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-hero-mesh text-ink-900">
        <PortalSidebar
          nav={nav}
          roleLabel={workspaceLabel}
          accent={accentClasses}
          open={open}
          onClose={() => setOpen(false)}
          onLogout={onLogout}
          user={user}
        />
        <div className="flex min-h-screen flex-col lg:pl-72">
          <PortalTopbar onMenu={() => setOpen(true)} crumbs={crumbs} user={user} onLogout={onLogout} />
          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto w-full max-w-[1400px]">{children}</div>
          </main>
          <footer className="px-4 pb-6 text-center text-[11px] text-slate-400 sm:px-6 lg:px-8">
            SmartWell {workspaceLabel} · Live service data
          </footer>
        </div>
      </div>
    </ToastProvider>
  );
}
