import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Inbox,
  PlayCircle,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { staffService } from '../../services/staffService';
import { getApiError } from '../../services/api';
import StatCard from '../../components/portal/StatCard';
import { BarChart, ChartCard, DonutChart } from '../../components/portal/Charts';
import StatusBadge from '../../components/portal/StatusBadge';
import PriorityBadge from '../../components/portal/PriorityBadge';
import { EmptyState, ErrorState, Skeleton } from '../../components/portal/States';
import {
  CATEGORY_ORDER,
  PRIORITY_ORDER,
  categoryColor,
  categoryLabel,
  priorityMeta,
  sortRequests,
  timeAgo,
} from '../../lib/portal';

export default function StaffDashboardPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await staffService.listRequests();
        if (active) setRequests(Array.isArray(data) ? data : []);
      } catch (err) {
        if (active) setError(getApiError(err, 'Unable to load the staff overview right now.'));
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError('');
    try {
      const data = await staffService.listRequests();
      setRequests(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(getApiError(err, 'Unable to refresh the overview right now.'));
    } finally {
      setRefreshing(false);
    }
  }, []);

  const loading = requests === null && !error;

  const counts = useMemo(() => {
    const list = requests || [];
    const byStatus = (value) => list.filter((request) => request.status === value).length;
    return {
      total: list.length,
      submitted: byStatus('SUBMITTED'),
      underReview: byStatus('UNDER_REVIEW'),
      assigned: byStatus('ASSIGNED'),
      inProgress: byStatus('IN_PROGRESS'),
      resolved: byStatus('RESOLVED'),
      humanReview: list.filter((request) => request.humanReviewRequired).length,
    };
  }, [requests]);

  const categoryData = useMemo(() => CATEGORY_ORDER.map((key) => ({
    key,
    label: categoryLabel(key),
    value: (requests || []).filter((request) => request.category === key).length,
    color: categoryColor(key),
  })), [requests]);

  const priorityData = useMemo(() => PRIORITY_ORDER.map((key) => ({
    key,
    label: priorityMeta(key).label,
    value: (requests || []).filter((request) => request.priority === key).length,
    color: priorityMeta(key).color,
  })), [requests]);

  const recent = useMemo(() => sortRequests(requests || [], 'newest').slice(0, 6), [requests]);

  const stats = [
    {
      label: 'Awaiting review',
      value: counts.submitted + counts.underReview,
      icon: Inbox,
      tone: 'sky',
      hint: `${counts.submitted} new · ${counts.underReview} under review`,
    },
    { label: 'Assigned', value: counts.assigned, icon: ClipboardCheck, tone: 'indigo', hint: 'Routed to a department' },
    { label: 'In progress', value: counts.inProgress, icon: PlayCircle, tone: 'violet', hint: 'Actively being supported' },
    { label: 'Resolved', value: counts.resolved, icon: CheckCircle2, tone: 'emerald', hint: 'Closed with care' },
  ];

  const firstName = user?.fullName?.split(' ')[0] || 'there';

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Staff workspace</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Good to see you, {firstName}.</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Review incoming requests, route them to the right department, and keep students informed at every step.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/staff/requests" className="btn-primary">
            Open request queue <ArrowRight size={16} />
          </Link>
          <button type="button" onClick={refresh} className="btn-secondary" disabled={refreshing}>
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </motion.div>

      {error && <ErrorState message={error} onRetry={refresh} compact={!!requests} />}

      {error && !requests ? null : (
        <>
          {counts.humanReview > 0 && (
            <div className="flex flex-col gap-2 rounded-2xl border border-amber-100 bg-amber-50/70 px-4 py-3 text-sm text-amber-800 sm:flex-row sm:items-center sm:justify-between">
              <span className="flex items-center gap-2">
                <AlertTriangle size={16} />
                {counts.humanReview} request{counts.humanReview === 1 ? '' : 's'} flagged for human review.
              </span>
              <Link to="/staff/requests" className="font-semibold underline-offset-2 hover:underline">Review the queue</Link>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <StatCard key={stat.label} {...stat} loading={loading} index={index} />
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Category mix" description="Where student requests are coming from.">
              {loading ? <Skeleton className="h-44 rounded-2xl" /> : <BarChart data={categoryData} />}
            </ChartCard>
            <ChartCard title="Priority mix" description="How urgent the current queue is.">
              {loading ? <Skeleton className="h-44 rounded-2xl" /> : <DonutChart data={priorityData} centerLabel="Requests" />}
            </ChartCard>
          </div>

          <section className="glass rounded-3xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-ink-900">Recent incoming requests</h2>
                <p className="mt-1 text-sm text-slate-500">The newest requests across the whole queue.</p>
              </div>
              <Link to="/staff/requests" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 transition hover:text-brand-800">
                View all <ArrowRight size={14} />
              </Link>
            </div>

            {loading ? (
              <div className="mt-5 space-y-3">
                {[1, 2, 3].map((key) => <Skeleton key={key} className="h-24 rounded-2xl" />)}
              </div>
            ) : recent.length === 0 ? (
              <div className="mt-5">
                <EmptyState
                  icon={Inbox}
                  title="No requests yet"
                  description="When students submit support requests, the newest ones will appear here."
                />
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {recent.map((request) => (
                  <Link
                    key={request.id}
                    to={`/staff/requests/${request.id}`}
                    className="group flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-white/70 p-4 transition hover:border-brand-200 hover:bg-white sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={request.status} />
                        <PriorityBadge priority={request.priority} />
                      </div>
                      <p className="mt-2 truncate font-semibold text-ink-900 transition group-hover:text-brand-700">{request.subject}</p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {request.studentName || 'Student'} · Ref <span className="font-mono">{request.referenceNumber}</span> · {timeAgo(request.createdAt)}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700">
                      Open <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
