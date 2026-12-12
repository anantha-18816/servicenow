import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, Lock } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { getApiError } from '../services/api';
import { roleHome } from '../lib/portal';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email.trim(), form.password);
      const safeFrom = from.startsWith('/staff') || from.startsWith('/admin') ? '/dashboard' : from;
      const dest = user.role === 'STUDENT' ? safeFrom : roleHome(user.role);
      navigate(dest, { replace: true });
    } catch (err) {
      setError(getApiError(err, 'Unable to sign in. Please check your details.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout hideFooter>
      <div className="section-wrap py-10 sm:py-16 grid lg:grid-cols-2 gap-10 items-center min-h-[calc(100vh-7rem)]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="hidden lg:block relative">
          <div className="absolute -top-10 -left-10 h-56 w-56 rounded-full bg-brand-200/50 blur-3xl" />
          <div className="absolute bottom-0 right-10 h-56 w-56 rounded-full bg-mint-200/50 blur-3xl" />
          <div className="relative">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Welcome back</p>
            <h1 className="mt-4 font-display text-4xl xl:text-5xl font-bold text-ink-900 leading-tight">Good to see you again.</h1>
            <p className="mt-4 text-lg text-slate-600 max-w-md leading-relaxed">Sign in to continue your support journey, track requests, and find the help you need.</p>
            <div className="mt-10 glass rounded-3xl p-6 max-w-md">
              <p className="text-sm font-semibold text-ink-900">A small reminder</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">Asking for support is a strength. Whatever brought you here today, you're taking a positive step.</p>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="w-full max-w-md mx-auto">
          <div className="glass rounded-[2rem] p-8 sm:p-10">
            <div className="lg:hidden mb-6">
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Welcome back</p>
              <h1 className="mt-2 font-display text-3xl font-bold text-ink-900">Sign in</h1>
            </div>
            <h2 className="hidden lg:block font-display text-2xl font-bold text-ink-900">Sign in to SmartWell</h2>
            <p className="mt-2 text-sm text-slate-600">Use your SmartWell account to continue.</p>

            {error && <div className="mt-5 rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700">{error}</div>}

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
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
                  <input id="password" type="password" required className="input !pl-11" placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} autoComplete="current-password" />
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-primary w-full !mt-6">
                {loading ? 'Signing in...' : 'Sign in'} {!loading && <ArrowRight size={16} />}
              </button>
            </form>

            <p className="mt-6 text-sm text-slate-600 text-center">
              New to SmartWell? <Link to="/register" className="font-semibold text-brand-700 hover:text-brand-800">Create an account</Link>
            </p>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
