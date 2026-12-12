import { Outlet } from 'react-router-dom';
import { Inbox, LayoutDashboard, UserRound } from 'lucide-react';
import PortalShell from '../components/portal/PortalShell';

const STAFF_NAV = [
  { to: '/staff/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/staff/requests', label: 'Request queue', icon: Inbox },
  { to: '/staff/profile', label: 'Profile', icon: UserRound },
];

export default function StaffLayout() {
  return (
    <PortalShell nav={STAFF_NAV} workspaceLabel="Staff workspace" accent="brand">
      <Outlet />
    </PortalShell>
  );
}
