import { Outlet } from 'react-router-dom';
import { BarChart3, Inbox, LayoutDashboard, UserRound } from 'lucide-react';
import PortalShell from '../components/portal/PortalShell';

const ADMIN_NAV = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/admin/requests', label: 'Request visibility', icon: Inbox },
  { to: '/admin/profile', label: 'Profile', icon: UserRound },
];

export default function AdminLayout() {
  return (
    <PortalShell nav={ADMIN_NAV} workspaceLabel="Admin portal" accent="violet">
      <Outlet />
    </PortalShell>
  );
}
