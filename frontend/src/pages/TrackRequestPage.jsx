import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, AlertCircle, Clock, ArrowRight } from 'lucide-react';
import Layout from '../components/Layout';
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
function fmtDate(iso) { if (!iso) return ''; try { return new Date(iso).toLocaleString(); } catch { return iso; } }

export default function TrackRequestPage() {
  const [params] = useSearchParams();
  const [ref, setRef] = useState(params.get('ref') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const doLookup = async (reference) => {
    const value = (reference ?? ref).trim();
    if (!value) { setError('Please enter a reference number.'); return; }
    setError('');
    setLoading(true);
    setResult(null);
    try {
      const data = await requestService.getByReference(value);
      setResult(data);
    } catch (err) {
      setError(getApiError(err, 'We could not find that request.'));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const p = params.get('ref');
    if (p) { setRef(p); doLookup(p); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const dept = result ? getDepartmentByKey(result.category) : null;

  return (
    <Layout>
      <div className="section-wrap py-10 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Track a request</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink-900">Check in on your request.</h1>
          <p className="mt-3 text-slate-600 leading-relaxed">Enter your reference number to see the latest status and updates. You can only view requests that belong to your account.</p>
        </motion.div>

        <div className="mt-8 max-w-3xl">
          <form onSubmit={(e) => { e.preventDefault(); doLookup(); }} className="glass rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input className="input !pl-11" placeholder="e.g. SWR-20260501-000001" value={ref} onChange={(e) => setRef(e.target.value)} aria-label="Reference number" />
            </div>
            <button type="submit" className="btn-primary sm:!px-8" disabled={loading}>{loading ? 'Checking...' : 'Track request'}</button>
          </form>
          {error && <div className="mt-4 rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700 flex gap-2"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</div>}
        </div>

        {result && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid lg:grid-cols-[1.1fr_0.9fr] gap-6 max-w-6xl">
            <div className="glass rounded-3xl p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-wide uppercase text-slate-500">Reference</p>
                  <p className="mt-1 font-mono text-lg font-bold text-ink-900">{result.referenceNumber}</p>
                </div>
                <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle(result.status)}`}>{formatStatus(result.status)}</span>
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-ink-900">{result.subject}</h2>
              <p className="mt-3 text-slate-600 leading-relaxed whitespace-pre-wrap">{result.description}</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                  <p className="text-xs text-slate-500">Category</p>
                  <p className="mt-1 text-sm font-semibold text-ink-900">{dept?.name || result.category || 'Not specified'}</p>
                </div>
                <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                  <p className="text-xs text-slate-500">Suggested department</p>
                  <p className="mt-1 text-sm font-semibold text-ink-900">{result.suggestedDepartment?.name || 'Being reviewed'}</p>
                </div>
                <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                  <p className="text-xs text-slate-500">Assigned department</p>
                  <p className="mt-1 text-sm font-semibold text-ink-900">{result.assignedDepartment?.name || 'Not assigned yet'}</p>
                </div>
                <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                  <p className="text-xs text-slate-500">Submitted</p>
                  <p className="mt-1 text-sm font-semibold text-ink-900">{fmtDate(result.createdAt)}</p>
                </div>
              </div>

              {result.humanReviewRequired && (
                <div className="mt-5 rounded-2xl bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-800">
                  This request has been flagged for human review so a person can give it the right attention.
                </div>
              )}
            </div>

            <div className="glass rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-ink-900">Updates</h3>
              <p className="mt-1 text-sm text-slate-500">The latest activity on your request.</p>
              <div className="mt-6 space-y-4">
                {(result.updates || []).length === 0 ? (
                  <p className="text-sm text-slate-500">No updates yet.</p>
                ) : (
                  result.updates.map((u) => (
                    <div key={u.id} className="relative pl-5 border-l-2 border-brand-100">
                      <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-brand-400" />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold ${statusStyle(u.newStatus)}`}>{formatStatus(u.newStatus)}</span>
                        <span className="text-xs text-slate-400">{fmtDate(u.createdAt)}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">{u.comment}</p>
                      <p className="mt-1 text-xs text-slate-400">By {u.updatedBy || 'System'}</p>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200/70 p-4">
                <p className="text-sm font-semibold text-ink-900">Need to share more?</p>
                <p className="mt-1 text-sm text-slate-600">You can submit a new request with extra details any time.</p>
                <Link to="/submit-request" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800">Submit another request <ArrowRight size={14} /></Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Layout>
  );
}
