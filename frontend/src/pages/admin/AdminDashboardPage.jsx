import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Flame,
  Inbox,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { adminService } from '../../services/adminService';
import { getApiError } from '../../services/api';
import StatCard from '../../components/portal/StatCard';
import { BarChart, ChartCard, DonutChart, GroupedBarChart } from '../../components/portal/Charts';
import { ErrorState, Skeleton, StatSkeleton } from '../../components/portal/States';
import {
  categoryColor,
  categoryLabel,
  priorityDistribution,
  statusDistribution,
  statusMeta,
} from '../../lib/portal';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const result = await adminService.getAnalytics();
        if (active) setData(result);
      } catch (err) {
        if (active) setError(getApiError(err, 'Unable to load the admin overview right now.'));
      }
    }
    load();
    return () => { active = false; };
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    setError('');
    try {
      const result = await adminService.getAnalytics();
      setData(result);
    } catch (err) {
      setError(getApiError(err, 'Unable to refresh the overview right now.'));
    } finally {
      setRefreshing(false);
    }
  }, []);

  const loading = !data && !error;
  const summary = data?.summary;
  const statuses = useMemo(() => statusDistribution(summary), [summary]);
  const priorities = useMemo(() => priorityDistribution(data?.priorities), [data]);
  const categories = useMemo(() => (data?.categories || []).map((entry) => ({
    key: entry.label,
    label: categoryLabel(entry.label),
    value: entry.count,
    color: categoryColor(entry.label),
  })), [data]);
  const departments = data?.departments || [];
  const resolvedRate = summary?.totalRequests ? Math.round((summary.resolvedRequests / summary.totalRequests) * 100) : 0;

  const stats = [
    { label: 'Total requests', value: summary?.totalRequests ?? 0, icon: Activity, tone: 'brand', hint: 'All requests in the system' },
    { label: 'Resolved', value: summary?.resolvedRequests ?? 0, icon: CheckCircle2, tone: 'emerald', hint: `${resolvedRate}% resolution rate` },
    { label: 'High priority', value: summary?.highPriorityRequests ?? 0, icon: Flame, tone: 'amber', hint: `${summary?.urgentPriorityRequests ?? 0} urgent` },
    { label: 'Human review', value: summary?.humanReviewRequiredCount ?? 0, icon: ShieldAlert, tone: 'rose', hint: 'Flagged for a person' },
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
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Admin portal</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">System overview</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Welcome, {firstName}. Monitor live request volume, priority, and department activity across SmartWell.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/analytics" className="btn-primary"><BarChart3 size={16} /> Full analytics</Link>
          <button type="button" onClick={refresh} className="btn-secondary" disabled={refreshing}>
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} /> Refresh
          </button>
        </div>
      </motion.div>

      {error && data && <ErrorState message={error} onRetry={refresh} compact />}

      {loading ? (
        <>
          <StatSkeleton />
          <div className="grid gap-6 lg:grid-cols-2">
            {[1, 2, 3, 4].map((key) => <Skeleton key={key} className="h-80 rounded-3xl" />)}
          </div>
        </>
      ) : error && !data ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => <StatCard key={stat.label} {...stat} index={index} />)}
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {statuses.filter((item) => item.key !== 'CANCELLED').map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3">
                <span className="flex items-center gap-2 text-sm text-slate-600">
                  <span className={`h-2.5 w-2.5 rounded-full ${statusMeta(item.key).dot}`} />
                  {statusMeta(item.key).label}
                </span>
                <span className="font-display text-lg font-bold text-ink-900">{item.value}</span>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Status distribution" description="Where requests sit in the support flow.">
              <DonutChart data={statuses} centerLabel="Requests" />
            </ChartCard>
            <ChartCard title="Priority distribution" description="How urgent the system-wide queue is.">
              <DonutChart data={priorities} centerLabel="Requests" />
            </ChartCard>
            <ChartCard title="Category mix" description="Request volume by support category.">
              <BarChart data={categories} />
            </ChartCard>
            <ChartCard
              title="Department activity"
              description="Suggested versus assigned demand by department."
              action={<Link to="/admin/analytics" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-800">Explore <ArrowRight size={13} /></Link>}
            >
              <GroupedBarChart data={departments} />
            </ChartCard>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <section className="glass rounded-3xl p-6 lg:col-span-2">
              <h2 className="font-display text-lg font-bold text-ink-900">Operational snapshot</h2>
              <p className="mt-1 text-sm text-slate-500">Live counts from the backend, with no estimated or demo values.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-400">Awaiting action</p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink-900">
                    {(summary?.submittedRequests ?? 0) + (summary?.underReviewRequests ?? 0)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{summary?.submittedRequests ?? 0} submitted · {summary?.underReviewRequests ?? 0} under review</p>
                </div>
                <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
                  <p className="text-xs uppercase tracking-wide text-slate-400">Active support</p>
                  <p className="mt-1 font-display text-2xl font-bold text-ink-900">
                    {(summary?.assignedRequests ?? 0) + (summary?.inProgressRequests ?? 0)}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">{summary?.assignedRequests ?? 0} assigned · {summary?.inProgressRequests ?? 0} in progress</p>
                </div>
              </div>
            </section>
            <section className="glass rounded-3xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600"><Inbox size={19} /></span>
              <h2 className="mt-4 font-display text-lg font-bold text-ink-900">Request visibility</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">Review all requests in a read-only view. Staff handle assignment and status changes.</p>
              <Link to="/admin/requests" className="btn-secondary mt-4 w-full justify-center">Open request visibility</Link>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
