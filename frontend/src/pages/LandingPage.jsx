import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Sparkles, HeartHandshake, ShieldCheck, Compass } from 'lucide-react';
import Layout from '../components/Layout';
import LandingScene from '../scenes/LandingScene';
import DepartmentCard3D from '../components/DepartmentCard3D';
import { DEPARTMENTS, MOTIVATION_LINES } from '../data/departments';
import { useAuth } from '../context/AuthContext';

function RotatingLine() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % MOTIVATION_LINES.length), 3200);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="h-8 sm:h-9 relative overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45 }}
          className="text-base sm:text-lg text-slate-600 font-medium"
        >
          {MOTIVATION_LINES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  return (
    <Layout>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-[10%] h-64 w-64 rounded-full bg-brand-200/40 blur-3xl animate-drift" />
          <div className="absolute bottom-10 right-[10%] h-72 w-72 rounded-full bg-mint-200/40 blur-3xl animate-drift" style={{ animationDelay: '2s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-lavender-200/30 blur-3xl" />
          <div className="absolute inset-0 bg-grid opacity-40" />
        </div>

        <div className="section-wrap relative grid lg:grid-cols-2 gap-10 items-center py-10 lg:py-6">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 border border-white/80 px-4 py-2 text-xs font-semibold text-brand-700 shadow-card backdrop-blur">
              <Sparkles size={14} />
              A supportive space for every student
            </div>
            <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink-900 leading-[1.02]">
              Your journey
              <span className="block bg-gradient-to-r from-brand-600 via-lavender-400 to-mint-500 bg-clip-text text-transparent">matters.</span>
            </h1>
            <p className="mt-5 text-xl sm:text-2xl text-slate-600 font-medium max-w-xl">We're here for every step.</p>
            <div className="mt-5">
              <RotatingLine />
            </div>
            <p className="mt-4 text-base text-slate-600 max-w-xl leading-relaxed">
              SmartWell helps you find the right support, share what you need, and move forward with clarity — whether it's academics, wellbeing, finances, accessibility, or housing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={isAuthenticated ? '/dashboard' : '/register'} className="btn-primary">
                {isAuthenticated ? 'Go to My Space' : 'Get started'} <ArrowRight size={16} />
              </Link>
              <Link to="/departments" className="btn-secondary">Explore departments</Link>
              {!isAuthenticated && <Link to="/login" className="btn-ghost text-brand-700">Sign in</Link>}
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-mint-600" />Private & secure</div>
              <div className="flex items-center gap-2"><HeartHandshake size={16} className="text-brand-500" />Human-reviewed support</div>
              <div className="flex items-center gap-2"><Compass size={16} className="text-lavender-400" />Clear next steps</div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }} className="relative h-[420px] sm:h-[520px] lg:h-[640px]">
            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-b from-white/30 to-white/5 border border-white/50 backdrop-blur-sm shadow-soft overflow-hidden">
              <div className="absolute top-6 left-6 z-10 glass rounded-2xl px-4 py-3">
                <p className="text-xs text-slate-500">You're not alone</p>
                <p className="text-sm font-semibold text-ink-900">Support is one step away</p>
              </div>
              <div className="absolute bottom-6 right-6 z-10 glass rounded-2xl px-4 py-3 animate-floaty">
                <p className="text-xs text-slate-500">Every step counts</p>
                <p className="text-sm font-semibold text-ink-900">Small progress is real progress</p>
              </div>
              <LandingScene className="h-full w-full" />
            </div>
          </motion.div>
        </div>

        <a href="#departments" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400 hover:text-brand-600 transition" aria-label="Scroll to departments">
          <span className="text-xs font-medium tracking-wide uppercase">Scroll</span>
          <ChevronDown size={18} className="animate-bounce" />
        </a>
      </section>

      {/* DEPARTMENTS */}
      <section id="departments" className="section-wrap py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Find your support</p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-ink-900 tracking-tight">Six spaces. One caring community.</h2>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">Every department has its own dedicated space and a real team ready to help. Choose the area that feels right — or start with General Services and we'll guide you.</p>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept, i) => (
            <DepartmentCard3D key={dept.key} dept={dept} index={i} />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-wrap pb-20 sm:pb-28">
        <div className="glass rounded-[2rem] p-8 sm:p-12 overflow-hidden relative">
          <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand-100 blur-3xl" />
          <div className="relative grid lg:grid-cols-3 gap-8">
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">How it works</p>
              <h2 className="mt-3 font-display text-3xl font-bold text-ink-900">A simple path to support</h2>
              <p className="mt-4 text-slate-600">No complicated forms. No bouncing around. Just a clear way to ask for help.</p>
            </div>
            {[
              { step: '01', title: 'Share what you need', text: 'Tell us what’s going on in your own words. Pick a department or let us help route it.' },
              { step: '02', title: 'We route it with care', text: 'Your request is triaged for the right team and reviewed by real people when it matters most.' },
              { step: '03', title: 'Track your next step', text: 'Use your reference number to follow progress and know what’s happening.' },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="text-5xl font-display font-extrabold text-brand-100">{item.step}</div>
                <h3 className="mt-2 font-display text-xl font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2 text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-wrap pb-24">
        <div className="relative rounded-[2rem] bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-600 p-10 sm:p-14 text-white overflow-hidden shadow-soft">
          <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-56 w-56 rounded-full bg-mint-300/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-white/70">Ready when you are</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold">Take the next step, one small move at a time.</h2>
            <p className="mt-4 text-white/80 text-lg">Create your SmartWell account and reach the right support when you need it.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to={isAuthenticated ? '/submit-request' : '/register'} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50 transition">
                {isAuthenticated ? 'Submit a request' : 'Create your account'} <ArrowRight size={16} />
              </Link>
              <Link to="/departments" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition">
                Explore departments
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
