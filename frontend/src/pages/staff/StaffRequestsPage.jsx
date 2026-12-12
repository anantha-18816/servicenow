import { motion } from 'framer-motion';
import RequestsExplorer from '../../components/portal/RequestsExplorer';

export default function StaffRequestsPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Staff workspace</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Request queue</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Search, filter, and open any request. Routing and status updates happen inside each request.
        </p>
      </motion.div>

      <RequestsExplorer
        mode="staff"
        title="All requests"
        subtitle="Every request visible to the staff workspace."
        linkFor={(request) => `/staff/requests/${request.id}`}
      />
    </div>
  );
}
