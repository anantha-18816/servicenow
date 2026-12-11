import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock, User } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match.'); return; }
    setLoading(true);
    try {
      await register(form.fullName.trim(), form.email.trim(), form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || (err?.message === 'Network Error' ? 'Unable to reach the server. Please make sure the backend is running.' : 'Unable to create your account. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout hideFooter>
      <div className="section-wrap py-10 sm:py-16 grid lg:grid-cols-2 gap-10 items-center min-h-[calc(100vh-7rem)]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="hidden lg:block relative">
          <div className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-mint-200/50 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-56 w-56 rounded-full bg-lavender-200/50 blur-3xl" />
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Start here</p>
          <h1 className="mt-4 font-display text-4xl xl:text-5xl font-bold text-ink-900 leading-tight">A supportive space, made for you.</h1>
          <p className="mt-4 text-lg text-slate-600 max-w-md leading-relaxed">Create your SmartWell account to ask for support, find the right department, and track your next steps.</p>
          <div className="mt-10 space-y-4 max-w-md">
            {['Private and secure account', 'Reach the right support team', 'Track your request with a reference number'].map((t) => (
              <div key={t} className="flex items-center gap-3 text-slate-700">
                <span className="h-2 w-2 rounded-full bg-brand-500" /> <span className="text-sm">{t}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="w-full max-w-md mx-auto">
          <div className="glass rounded-[2rem] p-8 sm:p-10">
            <div className="lg:hidden mb-6">
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Start here</p>
              <h1 className="mt-2 font-display text-3xl font-bold text-ink-900">Create your account</h1>
            </div>
            <h2 className="hidden lg:block font-display text-2xl font-bold text-ink-900">Create your account</h2>
            <p className="mt-2 text-sm text-slate-600">It only takes a moment to get started.</p>

            {error && <div className="mt-5 rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700">{error}</div>}

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label className="label" htmlFor="fullName">Full name</label>
                <div className="relative">
                  <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="fullName" required className="input !pl-11" placeholder="Your full name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} autoComplete="name" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="email">Email address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="email" type="email" required className="input !pl-11" placeholder="you@university.edu" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="password">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="password" type="password" required minLength={8} className="input !pl-11" placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="new-password" />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="confirm">Confirm password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input id="confirm" type="password" required className="input !pl-11" placeholder="Re-enter your password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} autoComplete="new-password" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full !mt-6">
                {loading ? 'Creating account...' : 'Create account'} {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-600 text-center">
              Already have an account? <Link to="/login" className="font-semibold text-brand-700 hover:text-brand-800">Sign in</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
