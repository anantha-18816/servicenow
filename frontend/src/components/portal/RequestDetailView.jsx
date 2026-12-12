import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CalendarDays,
  GraduationCap,
  Layers,
  RefreshCw,
  Tag,
} from 'lucide-react';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';
import RequestTimeline from './RequestTimeline';
import { categoryLabel, formatDateTime } from '../../lib/portal';

function MetaCard({ icon: Icon, label, children }) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        <Icon size={12} /> {label}
      </p>
      <div className="mt-1.5 text-sm font-semibold text-ink-900">{children}</div>
    </div>
  );
}

export default function RequestDetailView({ request, backTo, backLabel = 'Back to queue', actions }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to={backTo} className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-brand-700">
          <ArrowLeft size={16} /> {backLabel}
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <PriorityBadge priority={request.priority} />
          {request.humanReviewRequired && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-100 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
              <AlertTriangle size={12} /> Human review
            </span>
          )}
        </div>
      </div>

      <section className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Reference</p>
            <p className="mt-1 font-mono text-lg font-bold text-ink-900">{request.referenceNumber}</p>
            <h1 className="mt-3 font-display text-2xl font-bold text-ink-900 sm:text-3xl">{request.subject}</h1>
          </div>
          <StatusBadge status={request.status} />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <MetaCard icon={GraduationCap} label="Student">{request.studentName || 'Student'}<span className="ml-1 text-xs font-normal text-slate-400">#{request.studentId}</span></MetaCard>
          <MetaCard icon={Tag} label="Category">{categoryLabel(request.category)}</MetaCard>
          <MetaCard icon={Layers} label="Suggested department">{request.suggestedDepartment?.name || 'Not suggested'}</MetaCard>
          <MetaCard icon={Building2} label="Assigned department">{request.assignedDepartment?.name || 'Not assigned yet'}</MetaCard>
          <MetaCard icon={CalendarDays} label="Submitted">{formatDateTime(request.createdAt)}</MetaCard>
          <MetaCard icon={RefreshCw} label="Last updated">{formatDateTime(request.updatedAt)}</MetaCard>
        </div>
      </section>

      <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr]">
        <div className="space-y-6">
          <section className="glass rounded-3xl p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-ink-900">Student description</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">{request.description}</p>
          </section>

          <section className="glass rounded-3xl p-6 sm:p-7">
            <h2 className="font-display text-lg font-bold text-ink-900">Activity timeline</h2>
            <p className="mt-1 text-sm text-slate-500">Every status change and note recorded on this request.</p>
            <div className="mt-5">
              <RequestTimeline updates={request.updates || []} />
            </div>
          </section>
        </div>

        <div className="space-y-6">
          {actions}
          <section className="glass rounded-3xl p-6">
            <h2 className="font-display text-lg font-bold text-ink-900">Human review</h2>
            {request.humanReviewRequired ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                This request was flagged for human review. Please read the description carefully and make a considered decision before assigning or resolving it.
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                This request was not flagged for human review. Standard triage guidance was applied automatically.
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
