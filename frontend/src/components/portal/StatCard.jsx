import { motion } from 'framer-motion';

const TONES = {
  brand: { icon: 'bg-brand-50 text-brand-600', bar: 'bg-brand-500' },
  sky: { icon: 'bg-sky-50 text-sky-600', bar: 'bg-sky-500' },
  indigo: { icon: 'bg-indigo-50 text-indigo-600', bar: 'bg-indigo-500' },
  violet: { icon: 'bg-violet-50 text-violet-600', bar: 'bg-violet-500' },
  emerald: { icon: 'bg-emerald-50 text-emerald-600', bar: 'bg-emerald-500' },
  amber: { icon: 'bg-amber-50 text-amber-600', bar: 'bg-amber-500' },
  rose: { icon: 'bg-rose-50 text-rose-600', bar: 'bg-rose-500' },
};

export default function StatCard({ label, value, icon: Icon, tone = 'brand', hint, loading = false, index = 0 }) {
  const t = TONES[tone] || TONES.brand;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      className="glass relative overflow-hidden rounded-3xl p-5"
    >
      <span className={`pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full opacity-40 blur-2xl ${t.icon}`} />
      <div className="relative flex items-start justify-between gap-3">
        <span className={`flex h-11 w-11 items-center justify-center rounded-2xl ${t.icon}`}>
          {Icon && <Icon size={20} />}
        </span>
        <span className={`h-1.5 w-8 rounded-full ${t.bar} opacity-70`} />
      </div>
      <p className="relative mt-4 font-display text-3xl font-bold text-ink-900">
        {loading ? <span className="inline-block h-8 w-14 animate-pulse rounded-lg bg-slate-200/80 align-middle" /> : value}
      </p>
      <p className="relative mt-1 text-sm font-medium text-slate-600">{label}</p>
      {hint && <p className="relative mt-0.5 text-xs text-slate-400">{hint}</p>}
    </motion.div>
  );
}
