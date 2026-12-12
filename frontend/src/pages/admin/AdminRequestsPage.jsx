import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import RequestsExplorer from '../../components/portal/RequestsExplorer';

export default function AdminRequestsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Admin portal</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Request visibility</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Review every request for oversight. This view is read-only — staff handle assignments and status changes.
        </p>
      </motion.div>

      <div className="flex items-start gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 px-4 py-3 text-sm text-indigo-700">
        <Eye size={16} className="mt-0.5 shrink-0" />
        <span>Read-only access. To change a request, ask a staff member to update it in the staff workspace.</span>
      </div>

      <RequestsExplorer
        mode="admin"
        title="All requests"
        subtitle="Live request records across the whole system."
        readOnly
        linkFor={(request) => `/admin/requests/${request.id}`}
      />
    </div>
  );
}
