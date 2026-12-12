import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight, Inbox } from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import { EmptyState, ErrorState, TableSkeleton } from './States';
import { categoryLabel, formatDate, timeAgo } from '../../lib/portal';

export default function RequestTable({
  requests = [],
  loading = false,
  error = '',
  onRetry,
  linkFor,
  emptyTitle = 'No requests found',
  emptyDescription = 'There are no requests matching this view yet.',
}) {
  if (loading) return <TableSkeleton />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!requests.length) {
    return (
      <EmptyState
        icon={Inbox}
        title={emptyTitle}
        description={emptyDescription}
      />
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white/60">
      <table className="w-full min-w-[1180px] text-left text-sm">
        <thead className="bg-slate-50/80 text-[11px] uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-4 py-3 font-semibold">Reference</th>
            <th className="px-4 py-3 font-semibold">Student</th>
            <th className="px-4 py-3 font-semibold">Subject</th>
            <th className="px-4 py-3 font-semibold">Category</th>
            <th className="px-4 py-3 font-semibold">Priority</th>
            <th className="px-4 py-3 font-semibold">Status</th>
            <th className="px-4 py-3 font-semibold">Suggested dept.</th>
            <th className="px-4 py-3 font-semibold">Assigned dept.</th>
            <th className="px-4 py-3 font-semibold">Submitted</th>
            <th className="px-4 py-3" aria-label="Actions" />
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {requests.map((request) => (
            <tr key={request.id} className="group transition hover:bg-brand-50/40">
              <td className="px-4 py-3 align-top">
                <span className="font-mono text-xs font-semibold text-ink-900">{request.referenceNumber}</span>
              </td>
              <td className="px-4 py-3 align-top">
                <p className="font-medium text-ink-900">{request.studentName || 'Student'}</p>
                <p className="text-xs text-slate-400">ID {request.studentId}</p>
              </td>
              <td className="max-w-[240px] px-4 py-3 align-top">
                <div className="flex items-start gap-2">
                  {request.humanReviewRequired && (
                    <span className="mt-0.5 inline-flex shrink-0" title="Human review required">
                      <AlertTriangle size={14} className="text-amber-500" />
                    </span>
                  )}
                  <span className="line-clamp-2 font-medium text-ink-900">{request.subject}</span>
                </div>
                <p className="mt-0.5 text-xs text-slate-400">{timeAgo(request.createdAt)}</p>
              </td>
              <td className="px-4 py-3 align-top text-slate-600">{categoryLabel(request.category)}</td>
              <td className="px-4 py-3 align-top"><PriorityBadge priority={request.priority} /></td>
              <td className="px-4 py-3 align-top"><StatusBadge status={request.status} /></td>
              <td className="px-4 py-3 align-top text-slate-600">{request.suggestedDepartment?.name || '—'}</td>
              <td className="px-4 py-3 align-top">
                {request.assignedDepartment?.name || <span className="text-slate-400">Unassigned</span>}
              </td>
              <td className="whitespace-nowrap px-4 py-3 align-top text-slate-600">{formatDate(request.createdAt)}</td>
              <td className="px-4 py-3 align-top text-right">
                <Link
                  to={linkFor(request)}
                  className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-700 transition hover:border-brand-200 hover:bg-brand-50"
                >
                  View <ArrowUpRight size={13} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
