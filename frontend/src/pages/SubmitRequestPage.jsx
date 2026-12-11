import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Send, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { requestService } from '../services/requestService';
import { getApiError } from '../services/api';
import { DEPARTMENTS } from '../data/departments';

const CATEGORY_OPTIONS = [
  { value: 'ACADEMIC', label: 'Academic Support' },
  { value: 'FINANCIAL', label: 'Financial Aid' },
  { value: 'WELLBEING', label: 'Counselling & Wellbeing' },
  { value: 'ACCESSIBILITY', label: 'Accessibility Services' },
  { value: 'ACCOMMODATION', label: 'Accommodation Support' },
  { value: 'OTHER', label: 'General / Not sure' },
];

export default function SubmitRequestPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialCategory = params.get('category');
  const validInitial = CATEGORY_OPTIONS.some((c) => c.value === initialCategory) ? initialCategory : '';

  const [form, setForm] = useState({ subject: '', description: '', category: validInitial });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);

  const selectedDept = useMemo(() => DEPARTMENTS.find((d) => d.key === form.category), [form.category]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.subject.trim() || !form.description.trim()) { setError('Please add a subject and a short description.'); return; }
    setLoading(true);
    try {
      const payload = { subject: form.subject.trim(), description: form.description.trim() };
      if (form.category) payload.category = form.category;
      const data = await requestService.create(payload);
      setCreated(data);
    } catch (err) {
      setError(getApiError(err, 'We could not submit your request right now.'));
    } finally {
      setLoading(false);
    }
  };

  if (created) {
    return (
      <Layout>
        <div className="section-wrap py-14 sm:py-20">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto glass rounded-[2rem] p-8 sm:p-10 text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl bg-mint-100 text-mint-600 flex items-center justify-center"><CheckCircle2 size={28} /></div>
            <h1 className="mt-5 font-display text-3xl font-bold text-ink-900">Your request was submitted</h1>
            <p className="mt-3 text-slate-600">Thank you for reaching out. Your request has been received and will be reviewed by the right team.</p>
            <div className="mt-8 rounded-2xl bg-brand-50 border border-brand-100 p-5 text-left">
              <p className="text-xs font-semibold tracking-wide uppercase text-brand-700">Reference number</p>
              <p className="mt-2 font-mono text-xl font-bold text-ink-900 break-all">{created.referenceNumber}</p>
              <p className="mt-2 text-sm text-slate-600">Keep this number handy — you can use it to track your request.</p>
            </div>
            <div className="mt-6 grid sm:grid-cols-2 gap-3 text-left">
              <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                <p className="text-xs text-slate-500">Subject</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{created.subject}</p>
              </div>
              <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-4">
                <p className="text-xs text-slate-500">Status</p>
                <p className="mt-1 text-sm font-semibold text-ink-900">{(created.status || 'SUBMITTED').replaceAll('_', ' ')}</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to={`/track-request?ref=${encodeURIComponent(created.referenceNumber)}`} className="btn-primary">Track this request <ArrowRight size={16} /></Link>
              <Link to="/dashboard" className="btn-secondary">Go to My Space</Link>
            </div>
          </motion.div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="section-wrap py-10 sm:py-14">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 items-start">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Submit a request</p>
            <h1 className="mt-3 font-display text-4xl font-bold text-ink-900">How can we support you?</h1>
            <p className="mt-4 text-slate-600 leading-relaxed max-w-lg">Share a few details in your own words. Your request will be routed to the right team, and you'll get a reference number to track it.</p>

            <div className="mt-8 space-y-4">
              <div className="glass rounded-2xl p-5">
                <div className="flex gap-3">
                  <Info size={18} className="text-brand-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-ink-900">A safe, human process</p>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">Requests are reviewed by real people. Sensitive or urgent concerns are flagged for human attention.</p>
                  </div>
                </div>
              </div>
              {selectedDept && (
                <div className="rounded-2xl p-5 border border-white/70 bg-gradient-to-br from-white/80 to-white/40">
                  <p className="text-xs font-semibold tracking-wide uppercase text-slate-500">Selected department</p>
                  <p className="mt-1 font-display font-bold text-ink-900">{selectedDept.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{selectedDept.short}</p>
                </div>
              )}
              <div className="rounded-2xl bg-amber-50/80 border border-amber-100 p-5">
                <p className="text-sm font-semibold text-amber-900">If you're in immediate danger</p>
                <p className="mt-1 text-sm text-amber-800 leading-relaxed">Please contact local emergency services or your campus emergency line right away. SmartWell is for support requests, not emergency response.</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <form onSubmit={onSubmit} className="glass rounded-[2rem] p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-sm text-slate-500">Submitting as <span className="font-semibold text-ink-800">{user?.fullName}</span></p>
              </div>

              {error && <div className="rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700 flex gap-2"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</div>}

              <div>
                <label className="label" htmlFor="category">Department (optional)</label>
                <select id="category" className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="">Let SmartWell suggest a department</option>
                  {CATEGORY_OPTIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
                </select>
                <p className="mt-1.5 text-xs text-slate-500">If you're not sure, choose "General / Not sure" or leave this blank.</p>
              </div>

              <div>
                <label className="label" htmlFor="subject">Subject</label>
                <input id="subject" className="input" placeholder="A short summary of what you need" maxLength={160} required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
                <div className="mt-1.5 text-xs text-slate-400 text-right">{form.subject.length}/160</div>
              </div>

              <div>
                <label className="label" htmlFor="description">Tell us a bit more</label>
                <textarea id="description" className="input min-h-[160px] resize-y" placeholder="Share what’s going on and how we can help. You only need to include what you feel comfortable sharing." maxLength={4000} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                <div className="mt-1.5 text-xs text-slate-400 text-right">{form.description.length}/4000</div>
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? 'Submitting...' : 'Submit request'} {!loading && <Send size={16} />}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
