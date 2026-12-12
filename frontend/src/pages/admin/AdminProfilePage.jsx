import { Mail, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { initials, roleLabel } from '../../lib/portal';

export default function AdminProfilePage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">Admin portal</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 sm:text-4xl">Your profile</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Your administrator account details.</p>
      </div>

      <section className="glass rounded-3xl p-6 sm:p-8">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-lavender-400 font-display text-xl font-bold text-white shadow-glow">
            {initials(user?.fullName)}
          </span>
          <div className="min-w-0">
            <h2 className="font-display text-2xl font-bold text-ink-900">{user?.fullName || 'Administrator'}</h2>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500"><Mail size={14} /> {user?.email}</p>
          </div>
          <span className="sm:ml-auto inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
            <ShieldCheck size={13} /> {roleLabel(user?.role)}
          </span>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400"><UserRound size={12} /> Account ID</p>
            <p className="mt-1.5 text-sm font-semibold text-ink-900">#{user?.id}</p>
          </div>
          <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400"><ShieldCheck size={12} /> Administrative access</p>
            <p className="mt-1.5 text-sm font-semibold text-ink-900">Analytics, reporting, and request oversight</p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4 text-sm leading-relaxed text-slate-600">
          <p className="flex items-center gap-1.5 font-semibold text-ink-900"><Sparkles size={14} className="text-indigo-600" /> Access is role-managed</p>
          <p className="mt-1.5">Administrative permissions are managed outside the portal. If you need changes, contact the system owner.</p>
        </div>
      </section>
    </div>
  );
}
