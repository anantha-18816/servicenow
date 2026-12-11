import { Link, Navigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle2, Sparkles } from 'lucide-react';
import Layout from '../components/Layout';
import DepartmentScene from '../scenes/DepartmentScene';
import SupportRequestForm from '../components/SupportRequestForm';
import { getDepartmentBySlug } from '../data/departments';
import { useAuth } from '../context/AuthContext';

export default function DepartmentDetailPage({ slug }) {
  const dept = getDepartmentBySlug(slug);
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  if (!dept) return <Navigate to="/departments" replace />;

  return (
    <Layout>
      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${dept.bg} text-white`}>
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.5),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.25),transparent_35%)]" />
        <div className="section-wrap relative py-10 sm:py-14 lg:py-16 grid lg:grid-cols-2 gap-8 items-center min-h-[70vh]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/departments" className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white mb-6">
              <ArrowLeft size={16} /> All departments
            </Link>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur">
              <Sparkles size={14} /> {dept.name}
            </div>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">{dept.headline}</h1>
            <p className="mt-5 text-lg text-white/85 max-w-xl leading-relaxed">{dept.intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#request-support" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink-900 hover:bg-white/90 transition">
                Request support <ArrowRight size={16} />
              </a>
              <Link to="/departments" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
                Explore other departments
              </Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative h-[340px] sm:h-[440px] lg:h-[560px]">
            <div className="absolute inset-0 rounded-[2.5rem] bg-white/10 border border-white/20 backdrop-blur-sm overflow-hidden">
              <div className="absolute top-5 right-5 z-10 rounded-2xl bg-white/15 border border-white/25 backdrop-blur px-4 py-3">
                <p className="text-xs text-white/70">Here for you</p>
                <p className="text-sm font-semibold">{dept.name}</p>
              </div>
              <DepartmentScene type={dept.slug} className="h-full w-full" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services + Form */}
      <section className="section-wrap py-14 sm:py-20 grid lg:grid-cols-[0.9fr_1.1fr] gap-10 items-start">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">How we can help</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">Support that meets you where you are.</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">Here are a few ways {dept.name} can support you. If you're not sure exactly what to ask for, that's okay — just share what you're experiencing.</p>

          <div className="mt-8 space-y-4">
            {dept.services.map((s) => (
              <div key={s} className="flex items-start gap-3">
                <div className="mt-0.5 h-6 w-6 rounded-full bg-mint-100 text-mint-700 flex items-center justify-center shrink-0"><CheckCircle2 size={14} /></div>
                <p className="text-slate-700">{s}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 glass rounded-3xl p-6">
            <p className="font-display font-bold text-ink-900">What happens next?</p>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              <li className="flex gap-3"><span className="font-semibold text-brand-600">1.</span> You submit a request with a few details.</li>
              <li className="flex gap-3"><span className="font-semibold text-brand-600">2.</span> SmartWell routes it to the right team for review.</li>
              <li className="flex gap-3"><span className="font-semibold text-brand-600">3.</span> You track progress using your reference number.</li>
            </ol>
          </div>

          {dept.key === 'WELLBEING' && (
            <div className="mt-6 rounded-3xl bg-amber-50 border border-amber-100 p-6">
              <p className="font-semibold text-amber-900">If you feel unsafe right now</p>
              <p className="mt-2 text-sm text-amber-800 leading-relaxed">Please reach out to local emergency services or your campus emergency line immediately. SmartWell can help connect you to support, but it is not an emergency response service.</p>
            </div>
          )}
        </div>

        <div id="request-support" className="scroll-mt-28">
          {isAuthenticated ? (
            <SupportRequestForm defaultCategory={dept.key} />
          ) : (
            <div className="glass rounded-[2rem] p-8 sm:p-10">
              <h3 className="font-display text-2xl font-bold text-ink-900">Ready to reach out?</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">Create a SmartWell account or sign in to submit a support request to {dept.name}. It only takes a moment.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/register" state={{ from: location }} className="btn-primary">Create account <ArrowRight size={16} /></Link>
                <Link to="/login" state={{ from: location }} className="btn-secondary">Sign in</Link>
              </div>
              <p className="mt-6 text-sm text-slate-500">Your account lets you submit requests and track them privately.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
