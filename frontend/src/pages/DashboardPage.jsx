import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FilePlus2, Search, BookOpen, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { requestService } from '../services/requestService';
import { getApiError } from '../services/api';
import { getDepartmentByKey } from '../data/departments';

function statusStyle(status) {
  const map = {
    SUBMITTED: 'bg-sky-50 text-sky-700 border-sky-100',
    UNDER_REVIEW: 'bg-amber-50 text-amber-700 border-amber-100',
    ASSIGNED: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    IN_PROGRESS: 'bg-violet-50 text-violet-700 border-violet-100',
    RESOLVED: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    CANCELLED: 'bg-slate-100 text-slate-600 border-slate-200',
  };
  return map[status] || 'bg-slate-100 text-slate-600 border-slate-200';
}

function formatStatus(s) { return s ? s.replaceAll('_', ' ').toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : ''; }

export default function DashboardPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      if (!user?.id) return;
      try {
        const data = await requestService.getMine(user.id);
        if (active) setRequests(data || []);
      } catch (e) {
        if (active) setError(getApiError(e, 'Unable to load your requests right now.'));
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => { active = false; };
  }, [user?.id]);

  const openCount = requests.filter((r) => !['RESOLVED', 'CANCELLED'].includes(r.status)).length;
  const resolvedCount = requests.filter((r) => r.status === 'RESOLVED').length;

  return (
    <Layout>
      <div className="section-wrap py-10 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">My space</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-ink-900">Welcome back, {user?.fullName?.split(' ')[0] || 'friend'}.</h1>
            <p className="mt-3 text-slate-600 max-w-2xl">This is your personal support space. Ask for help, follow your requests, and take the next step at your own pace.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/submit-request" className="btn-primary"><FilePlus2 size={16} />Submit a request</Link>
            <Link to="/track-request" className="btn-secondary"><Search size={16} />Track a request</Link>
          </div>
        </motion.div>

        <div className="mt-10 grid sm:grid-cols-3 gap-5">
          {[
            { label: 'Open requests', value: openCount, icon: Clock, color: 'text-brand-600 bg-brand-50' },
            { label: 'Resolved', value: resolvedCount, icon: CheckCircle2, color: 'text-mint-600 bg-mint-50' },
            { label: 'Total requests', value: requests.length, icon: BookOpen, color: 'text-indigo-600 bg-indigo-50' },
          ].map((s) => (
            <div key={s.label} className="glass rounded-3xl p-6">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${s.color}`}><s.icon size={18} /></div>
              <p className="mt-4 text-3xl font-display font-bold text-ink-900">{loading ? '—' : s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid lg:grid-cols-[1.5fr_1fr] gap-6">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-ink-900">Your recent requests</h2>
                <p className="mt-1 text-sm text-slate-500">A quick view of what you've shared with us.</p>
              </div>
              <Link to="/submit-request" className="text-sm font-semibold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1">New request <ArrowRight size={14} /></Link>
            </div>

            {error && <div className="mt-5 rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700 flex gap-2"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</div>}

            {loading ? (
              <div className="mt-8 space-y-3">{[1,2,3].map(i => <div key={i} className="h-20 rounded-2xl bg-slate-100/80 animate-pulse" />)}</div>
            ) : requests.length === 0 ? (
              <div className="mt-8 rounded-2xl bg-brand-50/60 border border-brand-100 p-8 text-center">
                <p className="font-display text-lg font-semibold text-ink-900">No requests yet</p>
                <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">When you're ready, share what's on your mind. We'll help connect you to the right support.</p>
                <Link to="/submit-request" className="btn-primary mt-5">Submit your first request</Link>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {requests.slice(0, 5).map((r) => {
                  const dept = getDepartmentByKey(r.category);
                  return (
                    <div key={r.id} className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold text-ink-900 truncate">{r.subject}</p>
                          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle(r.status)}`}>{formatStatus(r.status)}</span>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          Ref: <span className="font-mono text-slate-700">{r.referenceNumber}</span>
                          {dept ? <span> · {dept.name}</span> : r.category ? <span> · {r.category}</span> : null}
                        </p>
                      </div>
                      <Link to={`/track-request?ref=${encodeURIComponent(r.referenceNumber)}`} className="text-sm font-semibold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1 shrink-0">
                        Track <ArrowRight size={14} />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass rounded-3xl p-6">
              <h3 className="font-display text-lg font-bold text-ink-900">Need a place to start?</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">Explore our support departments and find the space that fits what you need right now.</p>
              <Link to="/departments" className="btn-secondary mt-5 w-full justify-center">Explore departments</Link>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-indigo-600 p-6 text-white shadow-glow">
              <p className="text-sm font-semibold text-white/80">A gentle reminder</p>
              <p className="mt-2 font-display text-xl font-bold leading-snug">You don't have to figure everything out alone.</p>
              <p className="mt-3 text-sm text-white/80 leading-relaxed">If something feels urgent or unsafe, please contact your local emergency services or campus emergency line right away.</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
