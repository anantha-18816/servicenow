import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { roleHome } from '../lib/portal';

export function FullPageLoader({ label = 'Loading your workspace...' }) {
  return (
    <div className="min-h-screen bg-hero-mesh flex items-center justify-center px-6">
      <div className="glass rounded-3xl px-6 py-5 flex items-center gap-3 text-slate-600">
        <span className="h-2.5 w-2.5 rounded-full bg-brand-500 animate-pulse" />
        <span className="text-sm tracking-wide">{label}</span>
      </div>
    </div>
  );
}

export default function RoleRoute({ roles, children }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <FullPageLoader />;
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  if (roles && roles.length > 0 && !roles.includes(user.role)) {
    return <Navigate to={roleHome(user.role)} replace />;
  }
  return children;
}
