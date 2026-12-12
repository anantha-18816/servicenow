import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, ShieldCheck } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { getApiError } from '../../services/api';
import RequestDetailView from '../../components/portal/RequestDetailView';
import { ErrorState, Skeleton } from '../../components/portal/States';

export default function AdminRequestDetailPage() {
  const { id } = useParams();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const data = await adminService.getRequest(id);
    setRequest(data);
  }, [id]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    adminService.getRequest(id)
      .then((data) => { if (active) setRequest(data); })
      .catch((err) => { if (active) setError(getApiError(err, 'Unable to load this request.')); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  const retry = async () => {
    setLoading(true);
    setError('');
    try {
      await load();
    } catch (err) {
      setError(getApiError(err, 'Unable to load this request.'));
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-52 w-full rounded-3xl" />
        <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <Skeleton className="h-80 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    );
  }

  if (error && !request) return <ErrorState message={error} onRetry={retry} />;
  if (!request) return null;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <RequestDetailView
        request={request}
        backTo="/admin/requests"
        backLabel="Back to request visibility"
        actions={(
          <section className="glass rounded-3xl p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold text-ink-900">Read-only view</h2>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Eye size={17} /></span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Admins can review every request for oversight. Assignment and status changes are handled by staff in the staff workspace.
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 text-xs leading-relaxed text-indigo-700">
              <ShieldCheck size={15} className="mt-0.5 shrink-0" />
              <span>No changes can be made from the admin portal.</span>
            </div>
          </section>
        )}
      />
    </motion.div>
  );
}
