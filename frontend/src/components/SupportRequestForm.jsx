import { useMemo, useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { requestService } from '../services/requestService';
import { getApiError } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CATEGORY_OPTIONS = [
  { value: 'ACADEMIC', label: 'Academic Support' },
  { value: 'FINANCIAL', label: 'Financial Aid' },
  { value: 'WELLBEING', label: 'Counselling & Wellbeing' },
  { value: 'ACCESSIBILITY', label: 'Accessibility Services' },
  { value: 'ACCOMMODATION', label: 'Accommodation Support' },
  { value: 'OTHER', label: 'General / Not sure' },
];

export default function SupportRequestForm({ defaultCategory = '', compact = false, onSuccess }) {
  const { user } = useAuth();
  const validInitial = CATEGORY_OPTIONS.some((c) => c.value === defaultCategory) ? defaultCategory : '';
  const [form, setForm] = useState({ subject: '', description: '', category: validInitial });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [created, setCreated] = useState(null);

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
      onSuccess?.(data);
    } catch (err) {
      setError(getApiError(err, 'We could not submit your request right now.'));
    } finally {
      setLoading(false);
    }
  };

  if (created) {
    return (
      <div className="rounded-3xl bg-mint-50 border border-mint-100 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-xl bg-mint-100 text-mint-700 flex items-center justify-center shrink-0"><CheckCircle2 size={20} /></div>
          <div>
            <h3 className="font-display text-xl font-bold text-ink-900">Request received</h3>
            <p className="mt-1 text-sm text-slate-600">Thank you for reaching out. Your reference number is:</p>
            <p className="mt-3 font-mono text-lg font-bold text-ink-900 break-all">{created.referenceNumber}</p>
            <p className="mt-3 text-sm text-slate-600">You can track progress anytime from the Track Request page.</p>
            <a href={`/track-request?ref=${encodeURIComponent(created.referenceNumber)}`} className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800">Track this request →</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`glass rounded-[2rem] ${compact ? 'p-6' : 'p-6 sm:p-8'} space-y-5`}>
      <div>
        <h3 className="font-display text-xl font-bold text-ink-900">Request support</h3>
        <p className="mt-1 text-sm text-slate-600">Submitting as <span className="font-semibold text-ink-800">{user?.fullName}</span>. Share only what you feel comfortable sharing.</p>
      </div>
      {error && <div className="rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700 flex gap-2"><AlertCircle size={16} className="mt-0.5 shrink-0" />{error}</div>}
      <div>
        <label className="label" htmlFor={`category-${defaultCategory || 'main'}`}>Department (optional)</label>
        <select id={`category-${defaultCategory || 'main'}`} className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option value="">Let SmartWell suggest a department</option>
          {CATEGORY_OPTIONS.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
      </div>
      <div>
        <label className="label" htmlFor={`subject-${defaultCategory || 'main'}`}>Subject</label>
        <input id={`subject-${defaultCategory || 'main'}`} className="input" placeholder="A short summary of what you need" maxLength={160} required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
      </div>
      <div>
        <label className="label" htmlFor={`desc-${defaultCategory || 'main'}`}>Tell us a bit more</label>
        <textarea id={`desc-${defaultCategory || 'main'}`} className="input min-h-[140px] resize-y" placeholder="Share what’s going on and how we can help." maxLength={4000} required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      <button type="submit" disabled={loading} className="btn-primary w-full">
        {loading ? 'Submitting...' : 'Submit request'} {!loading && <Send size={16} />}
      </button>
    </form>
  );
}
