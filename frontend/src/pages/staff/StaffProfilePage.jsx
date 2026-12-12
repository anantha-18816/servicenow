import { Mail, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { initials, roleLabel } from '../../lib/portal';

export default function StaffProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">Staff workspace</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Your profile</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Your account details for the staff workspace.</p>
      </div>

      <section className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-lavender-400 font-display text-xl font-bold text-white shadow-glow">
            {initials(user?.fullName)}
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-ink-900">{user?.fullName || 'Staff member'}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><Mail size={14} /> {user?.email}</p>
          </div>
          <span className="sm:ml-auto inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700">
            <ShieldCheck size={13} /> {roleLabel(user?.role)}
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400"><UserRound size={12} /> Account ID</p>
            <p className="mt-1.5 text-sm font-semibold text-ink-900">#{user?.id}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400"><ShieldCheck size={12} /> Workspace access</p>
            <p className="mt-1.5 text-sm font-semibold text-ink-900">Request queue and student support tools</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/60 p-4 text-sm leading-relaxed text-slate-600">
          <p className="flex items-center gap-1.5 font-semibold text-ink-900"><Sparkles size={14} className="text-brand-600" /> Access is role-managed</p>
          <p className="mt-1.5">Your staff access is managed by your administrator. If you need different permissions, contact them directly.</p>
        </div>
      </section>
    </div>
  );
}
