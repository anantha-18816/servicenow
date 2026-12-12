import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { PieChart } from 'lucide-react';

export function ChartEmpty({ label = 'No data available yet.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-dashed border-slate-200 text-slate-300">
        <PieChart size={22} />
      </span>
      <p className="mt-4 text-sm text-slate-500">{label}</p>
    </div>
  );
}

export function ChartCard({ title, description, action, children, className = '' }) {
  return (
    <section className={`glass rounded-3xl p-5 sm:p-6 ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-bold text-ink-900">{title}</h2>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
        {action}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function DonutChart({ data = [], total, centerLabel = 'Total', size = 190 }) {
  const [active, setActive] = useState(null);
  const sum = useMemo(() => (typeof total === 'number' ? total : data.reduce((acc, d) => acc + Number(d.value || 0), 0)), [data, total]);
  const segmentsSource = useMemo(() => data.filter((d) => Number(d.value || 0) > 0), [data]);
  const radius = 70;
  const stroke = 20;
  const circumference = 2 * Math.PI * radius;

  const segments = useMemo(() => {
    let offset = 0;
    return segmentsSource.map((d) => {
      const fraction = sum > 0 ? Number(d.value || 0) / sum : 0;
      const dash = fraction * circumference;
      const segment = { ...d, fraction, dash, offset };
      offset += dash;
      return segment;
    });
  }, [segmentsSource, sum, circumference]);

  if (sum <= 0) return <ChartEmpty label="Nothing to chart yet. As requests arrive, this fills in." />;

  const activeSegment = active !== null ? segments[active] : null;

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          viewBox={`0 0 ${size} ${size}`}
          width={size}
          height={size}
          className="-rotate-90"
          role="img"
          aria-label={`${centerLabel} distribution`}
        >
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#eef2f7" strokeWidth={stroke} />
          {segments.map((segment, index) => (
            <circle
              key={segment.key || segment.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth={active === index ? stroke + 6 : stroke}
              strokeDasharray={`${segment.dash} ${circumference - segment.dash}`}
              strokeDashoffset={-segment.offset}
              className="cursor-pointer transition-all duration-300"
              style={{ opacity: active === null || active === index ? 1 : 0.32 }}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="font-display text-3xl font-bold text-ink-900">{activeSegment ? activeSegment.value : sum}</span>
          <span className="mt-1 max-w-[110px] text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {activeSegment ? activeSegment.label : centerLabel}
          </span>
        </div>
      </div>

      <ul className="w-full space-y-1.5">
        {data.map((d) => {
          const index = segmentsSource.findIndex((s) => (s.key || s.label) === (d.key || d.label));
          const pct = sum > 0 ? Math.round((Number(d.value || 0) / sum) * 100) : 0;
          return (
            <li key={d.key || d.label}>
              <button
                type="button"
                onMouseEnter={() => setActive(index >= 0 ? index : null)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(index >= 0 ? index : null)}
                onBlur={() => setActive(null)}
                className={`flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left transition ${index === active && index >= 0 ? 'bg-slate-50' : ''}`}
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="min-w-0 flex-1 truncate text-sm text-slate-600">{d.label}</span>
                <span className="text-sm font-semibold text-ink-900">{d.value}</span>
                <span className="w-9 text-right text-xs text-slate-400">{pct}%</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function BarChart({ data = [], valueLabel = 'Requests' }) {
  const sum = useMemo(() => data.reduce((acc, d) => acc + Number(d.value || 0), 0), [data]);
  if (sum <= 0) return <ChartEmpty label="No data available yet." />;
  const max = Math.max(1, ...data.map((d) => Number(d.value || 0)));

  return (
    <div className="space-y-4">
      {data.map((d, index) => {
        const value = Number(d.value || 0);
        const width = Math.round((value / max) * 100);
        const share = sum > 0 ? Math.round((value / sum) * 100) : 0;
        return (
          <div key={d.key || d.label} className="group" title={`${d.label}: ${value} ${valueLabel}`}>
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="flex min-w-0 items-center gap-2 text-slate-600">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
                <span className="truncate">{d.label}</span>
              </span>
              <span className="shrink-0 font-semibold text-ink-900">
                {value} <span className="text-xs font-normal text-slate-400">({share}%)</span>
              </span>
            </div>
            <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${width}%` }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: 'easeOut' }}
                className="h-full rounded-full transition-opacity group-hover:opacity-80"
                style={{ backgroundColor: d.color }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function GroupedBarChart({
  data = [],
  series = [
    { key: 'suggestedCount', label: 'Suggested', color: '#6f9dff' },
    { key: 'assignedCount', label: 'Assigned', color: '#3ea289' },
  ],
}) {
  if (!data.length) return <ChartEmpty label="No department data yet." />;
  const max = Math.max(1, ...data.flatMap((d) => series.map((s) => Number(d[s.key] || 0))));

  return (
    <div>
      <div className="space-y-5">
        {data.map((d) => (
          <div key={d.department}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="truncate text-sm font-medium text-slate-700">{d.department}</span>
              <span className="text-[11px] text-slate-400">
                {series.map((s) => `${s.label} ${d[s.key] ?? 0}`).join(' · ')}
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              {series.map((s, index) => (
                <div key={s.key} className="flex items-center gap-2">
                  <span className="w-16 shrink-0 text-[11px] text-slate-400">{s.label}</span>
                  <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.round((Number(d[s.key] || 0) / max) * 100)}%` }}
                      transition={{ duration: 0.6, delay: index * 0.04, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: s.color }}
                    />
                  </div>
                  <span className="w-8 shrink-0 text-right text-xs font-semibold text-ink-900">{d[s.key] ?? 0}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-4">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-2 text-xs text-slate-500">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
