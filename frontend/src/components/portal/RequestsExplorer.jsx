import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, RefreshCw, Search, SlidersHorizontal, X } from 'lucide-react';
import RequestTable from './RequestTable';
import { CATEGORY_ORDER, PAGE_SIZE, STATUS_ORDER, categoryLabel, sortRequests, statusMeta } from '../../lib/portal';
import { staffService } from '../../services/staffService';
import { adminService } from '../../services/adminService';
import { getApiError } from '../../services/api';

export default function RequestsExplorer({ mode = 'staff', title = 'Requests', subtitle, linkFor, readOnly = false }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const service = mode === 'admin' ? adminService : staffService;
    service.listRequests({ status, category })
      .then((data) => {
        if (active) setRequests(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (active) setError(getApiError(err, 'Unable to load requests right now.'));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => { active = false; };
  }, [mode, status, category, refreshKey]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    const sorted = sortRequests(requests, sort);
    if (!query) return sorted;
    return sorted.filter((request) => [
      request.referenceNumber,
      request.subject,
      request.studentName,
      request.category,
      String(request.studentId),
    ].some((value) => String(value || '').toLowerCase().includes(query)));
  }, [requests, search, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const displayPage = Math.min(page, totalPages);
  const start = (displayPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  const filtersActive = Boolean(status || category || search || sort !== 'newest');

  const refresh = () => setRefreshKey((key) => key + 1);
  const reset = () => {
    setStatus('');
    setCategory('');
    setSearch('');
    setSort('newest');
    setPage(1);
  };

  const emptyTitle = status || category || search ? 'No requests match these filters' : 'No requests yet';
  const emptyDescription = status || category || search
    ? 'Try clearing the filters to see the full queue.'
    : 'When students submit requests, they will appear here.';

  return (
    <section className="glass rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold text-ink-900">{title}</h2>
            {readOnly && <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-500">Read-only</span>}
          </div>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        <button type="button" onClick={refresh} className="btn-secondary !px-4 !py-2" disabled={loading}>
          <RefreshCw size={15} className={loading ? 'animate-spin' : ''} /> Refresh
        </button>
      </div>

      <div className="mt-5 grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            className="input !py-2.5 !pl-11"
            placeholder="Search reference, student, subject..."
            value={search}
            onChange={(event) => { setSearch(event.target.value); setPage(1); }}
            aria-label="Search requests"
          />
        </div>
        <select className="input !py-2.5" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} aria-label="Filter by status">
          <option value="">All statuses</option>
          {STATUS_ORDER.map((value) => <option key={value} value={value}>{statusMeta(value).label}</option>)}
        </select>
        <select className="input !py-2.5" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }} aria-label="Filter by category">
          <option value="">All categories</option>
          {CATEGORY_ORDER.map((value) => <option key={value} value={value}>{categoryLabel(value)}</option>)}
        </select>
        <select className="input !py-2.5" value={sort} onChange={(event) => { setSort(event.target.value); setPage(1); }} aria-label="Sort requests">
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="priority-desc">Priority high to low</option>
          <option value="priority-asc">Priority low to high</option>
        </select>
        <button
          type="button"
          onClick={reset}
          disabled={!filtersActive}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <X size={15} /> Reset
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <span>{loading ? 'Loading requests...' : `${filtered.length} request${filtered.length === 1 ? '' : 's'} in view`}</span>
        {filtersActive && !loading && (
          <span className="inline-flex items-center gap-1"><SlidersHorizontal size={12} /> Filters active</span>
        )}
      </div>

      <div className="mt-3">
        <RequestTable
          requests={pageItems}
          loading={loading}
          error={error}
          onRetry={refresh}
          linkFor={linkFor}
          emptyTitle={emptyTitle}
          emptyDescription={emptyDescription}
        />
      </div>

      {!loading && !error && filtered.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-slate-500">
          <span>Showing {start + 1} to {Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={displayPage <= 1}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="text-xs font-semibold text-slate-500">Page {displayPage} of {totalPages}</span>
            <button
              type="button"
              onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
              disabled={displayPage >= totalPages}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"
              aria-label="Next page"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
