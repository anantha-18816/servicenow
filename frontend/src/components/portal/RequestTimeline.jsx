import StatusBadge from './StatusBadge';
import { STATUS_META, formatDateTime } from '../../lib/portal';

export default function RequestTimeline({ updates = [] }) {
  if (!updates.length) {
    return <p className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-sm text-slate-500">No updates yet.</p>;
  }

  return (
    <ol className="relative space-y-6 border-l border-slate-200 pl-5">
      {updates.map((update) => {
        const meta = STATUS_META[update.newStatus];
        return (
          <li key={update.id} className="relative">
            <span className={`absolute -left-[26px] top-1.5 h-3 w-3 rounded-full ring-4 ring-white ${meta?.dot || 'bg-slate-400'}`} />
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={update.newStatus} />
              <span className="text-xs text-slate-400">{formatDateTime(update.createdAt)}</span>
            </div>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{update.comment || 'Status updated.'}</p>
            <p className="mt-1 text-xs text-slate-400">By {update.updatedBy || 'System'}</p>
          </li>
        );
      })}
    </ol>
  );
}
