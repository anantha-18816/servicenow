import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Award, Building2, RefreshCw } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { getApiError } from '../../services/api';
import { BarChart, ChartCard, DonutChart, GroupedBarChart } from '../../components/portal/Charts';
import { ErrorState, Skeleton } from '../../components/portal/States';
import {
  categoryColor,
  categoryLabel,
  priorityDistribution,
  statusDistribution,
} from '../../lib/portal';

export default function AdminAnalyticsPage() {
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
        if (active) setError(getApiError(err, 'Unable to load analytics right now.'));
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
      setError(getApiError(err, 'Unable to refresh analytics right now.'));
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
  const departments = useMemo(() => data?.departments || [], [data]);
  const resolvedRate = summary?.totalRequests ? Math.round((summary.resolvedRequests / summary.totalRequests) * 100) : 0;

  const topCategory = useMemo(() => categories.reduce((best, item) => (item.value > (best?.value ?? -1) ? item : best), null), [categories]);
  const busiestDepartment = useMemo(() => departments.reduce((best, item) => ((item.assignedCount || 0) > (best?.assignedCount ?? -1) ? item : best), null), [departments]);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Admin portal</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Analytics</h1>
          <p className="mt-2 max-w-2xl text-slate-600">A complete, live view of request volume, priorities, categories, and department activity.</p>
        </div>
        <button type="button" onClick={refresh} className="btn-secondary self-start" disabled={refreshing}>
          <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} /> Refresh data
        </button>
      </motion.div>

      {error && data && <ErrorState message={error} onRetry={refresh} compact />}

      {loading ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {[1, 2, 3, 4].map((key) => <Skeleton key={key} className="h-80 rounded-3xl" />)}
        </div>
      ) : error && !data ? (
        <ErrorState message={error} onRetry={refresh} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="glass rounded-3xl p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Activity size={18} /></span>
              <p className="mt-4 font-display text-3xl font-bold text-ink-900">{summary?.totalRequests ?? 0}</p>
              <p className="mt-1 text-sm text-slate-500">Total requests</p>
            </div>
            <div className="glass rounded-3xl p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><Award size={18} /></span>
              <p className="mt-4 font-display text-3xl font-bold text-ink-900">{resolvedRate}%</p>
              <p className="mt-1 text-sm text-slate-500">Resolution rate · {summary?.resolvedRequests ?? 0} resolved</p>
            </div>
            <div className="glass rounded-3xl p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Building2 size={18} /></span>
              <p className="mt-4 font-display text-3xl font-bold text-ink-900">{summary?.humanReviewRequiredCount ?? 0}</p>
              <p className="mt-1 text-sm text-slate-500">Requests flagged for human review</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ChartCard title="Status distribution" description="Requests by current status.">
              <DonutChart data={statuses} centerLabel="Requests" />
            </ChartCard>
            <ChartCard title="Priority distribution" description="Requests by priority level.">
              <DonutChart data={priorities} centerLabel="Requests" />
            </ChartCard>
            <ChartCard title="Category mix" description="Requests by support category.">
              <BarChart data={categories} />
            </ChartCard>
            <ChartCard title="Department activity" description="Suggested versus assigned demand for each department.">
              <GroupedBarChart data={departments} />
            </ChartCard>
          </div>

          {(topCategory?.value > 0 || (busiestDepartment?.assignedCount || 0) > 0) && (
            <div className="grid gap-4 sm:grid-cols-2">
              {topCategory?.value > 0 && (
                <div className="glass rounded-3xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Top category</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-ink-900">{topCategory.label}</p>
                  <p className="mt-1 text-sm text-slate-500">{topCategory.value} request{topCategory.value === 1 ? '' : 's'} in this category.</p>
                </div>
              )}
              {(busiestDepartment?.assignedCount || 0) > 0 && (
                <div className="glass rounded-3xl p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Busiest assigned department</p>
                  <p className="mt-1.5 font-display text-xl font-bold text-ink-900">{busiestDepartment.department}</p>
                  <p className="mt-1 text-sm text-slate-500">{busiestDepartment.assignedCount} assigned request{busiestDepartment.assignedCount === 1 ? '' : 's'}.</p>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
