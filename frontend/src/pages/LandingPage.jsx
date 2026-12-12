
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  Compass,
  Orbit,
  MoveUpRight,
  CheckCircle2,
  Zap
} from 'lucide-react';

import Layout from '../components/Layout';
import LandingScene from '../scenes/LandingScene';
import DepartmentCard3D from '../components/DepartmentCard3D';
import { DEPARTMENTS, MOTIVATION_LINES } from '../data/departments';
import { useAuth } from '../context/AuthContext';

function RotatingLine() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex(i => (i + 1) % MOTIVATION_LINES.length);
    }, 3200);

    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-9 relative overflow-hidden" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45 }}
          className="text-base sm:text-lg text-cyan-300 font-medium"
        >
          {MOTIVATION_LINES[index]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: { opacity: 1, y: 0 }
};

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  const steps = [
    {
      step: '01',
      title: 'Share what you need',
      text: 'Tell us what’s going on in your own words. Pick a department or let us help route it.',
      icon: HeartHandshake
    },
    {
      step: '02',
      title: 'We route it with care',
      text: 'Your request is triaged for the right team and reviewed by real people when it matters most.',
      icon: Compass
    },
    {
      step: '03',
      title: 'Track your next step',
      text: 'Use your reference number to follow progress and know what’s happening.',
      icon: CheckCircle2
    }
  ];

  return (
    <Layout>

      {/* CINEMATIC HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden bg-hero-mesh">

        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="glow-orb top-10 left-[5%] w-80 h-80 bg-violet-500" />
          <div className="glow-orb bottom-0 right-[8%] w-96 h-96 bg-cyan-400" />
          <div className="glow-orb top-1/2 left-1/2 w-72 h-72 bg-purple-500" />
          <div className="absolute inset-0 bg-grid opacity-60" />
        </div>

        <div className="section-wrap relative grid lg:grid-cols-2 gap-10 lg:gap-6 items-center py-16 lg:py-10">

          {/* HERO CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-400/10 px-4 py-2 text-xs font-semibold text-violet-200 backdrop-blur-xl"
            >
              <Sparkles size={14} className="text-cyan-300" />
              A supportive space for every student
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 animate-pulse" />
            </motion.div>

            <h1 className="mt-7 font-display text-5xl sm:text-6xl lg:text-[76px] font-extrabold tracking-tight text-white leading-[1.04]">
              Your journey
              <span className="block text-gradient">
                matters.
              </span>
            </h1>

            <p className="mt-6 text-xl sm:text-2xl text-slate-200 font-medium">
              We're here for every step.
            </p>

            <div className="mt-4">
              <RotatingLine />
            </div>

            <p className="mt-5 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              SmartWell helps you find the right support, share what you need,
              and move forward with clarity — whether it's academics,
              wellbeing, finances, accessibility, or housing.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <Link
                to={isAuthenticated ? '/dashboard' : '/register'}
                className="btn-primary group"
              >
                {isAuthenticated ? 'Go to My Space' : 'Get started'}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link to="/departments" className="btn-secondary">
                Explore departments
                <MoveUpRight size={16} />
              </Link>

              {!isAuthenticated && (
                <Link to="/login" className="btn-ghost">
                  Sign in
                </Link>
              )}

            </div>

            <div className="mt-11 flex flex-wrap gap-x-7 gap-y-4 text-sm text-slate-400">

              <div className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-emerald-300" />
                Private & secure
              </div>

              <div className="flex items-center gap-2">
                <HeartHandshake size={17} className="text-violet-300" />
                Human-reviewed support
              </div>

              <div className="flex items-center gap-2">
                <Compass size={17} className="text-cyan-300" />
                Clear next steps
              </div>

            </div>
          </motion.div>

          {/* 3D SCENE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, rotateY: 8 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            className="relative h-[390px] sm:h-[510px] lg:h-[620px]"
          >

            <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-violet-500/10 via-[#11172c]/40 to-cyan-400/10 border border-white/10 backdrop-blur-sm overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.35)]">

              <div className="absolute inset-0 bg-grid opacity-30" />

              <div className="absolute top-0 left-1/4 w-64 h-64 bg-violet-500/15 blur-[100px] rounded-full" />
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-cyan-400/10 blur-[100px] rounded-full" />

              <div className="absolute top-6 left-6 z-10 glass rounded-2xl px-4 py-3 !bg-[#10162a]/80">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="text-xs text-slate-400">YOUR SPACE</p>
                </div>
                <p className="mt-1 text-sm font-semibold text-white">
                  Support is one step away
                </p>
              </div>

              <div className="absolute top-7 right-7 z-10 text-violet-300/60">
                <Orbit size={28} />
              </div>

              <LandingScene className="h-full w-full relative z-[1]" />

              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute bottom-7 right-6 z-10 glass rounded-2xl px-4 py-3 !bg-[#10162a]/85"
              >
                <p className="text-xs text-slate-400">EVERY STEP COUNTS</p>
                <p className="text-sm font-semibold text-white">
                  Small progress is real progress
                </p>
              </motion.div>

              <div className="absolute bottom-7 left-6 z-10 flex items-center gap-2 text-xs text-slate-400">
                <Zap size={14} className="text-cyan-300" />
                A space designed around you
              </div>

            </div>

            <div className="absolute -z-10 -inset-5 rounded-[3rem] bg-gradient-to-br from-violet-600/20 to-cyan-500/10 blur-3xl" />

          </motion.div>

        </div>

        <a
          href="#departments"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-300 transition"
          aria-label="Scroll to departments"
        >
          <span className="text-[10px] font-semibold tracking-[0.25em] uppercase">
            Discover
          </span>
          <ChevronDown size={19} className="animate-bounce" />
        </a>

      </section>

      {/* DEPARTMENT SHOWCASE */}
      <section
        id="departments"
        className="relative overflow-hidden py-24 sm:py-28"
      >

        <div className="absolute top-20 right-0 w-72 h-72 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />

        <div className="section-wrap relative">

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-cyan-300">
              <Sparkles size={16} />
              Find your support
            </div>

            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              Six spaces.
              <span className="block text-gradient">
                One caring community.
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed">
              Every department has its own dedicated space and a real team
              ready to help. Choose the area that feels right — or start
              with General Services and we'll guide you.
            </p>
          </motion.div>

          <div className="mt-14 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {DEPARTMENTS.map((dept, i) => (
              <DepartmentCard3D
                key={dept.key}
                dept={dept}
                index={i}
              />
            ))}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative py-20 sm:py-28 overflow-hidden">

        <div className="absolute left-0 top-1/2 w-80 h-80 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="section-wrap relative">

          <div className="glass rounded-[2rem] p-8 sm:p-12 lg:p-14 overflow-hidden relative !bg-[#10162a]/75">

            <div className="absolute -top-28 -right-20 w-80 h-80 rounded-full bg-violet-500/10 blur-[90px]" />

            <div className="relative grid lg:grid-cols-3 gap-10">

              <div>
                <p className="text-sm font-semibold tracking-[0.2em] uppercase text-cyan-300">
                  HOW IT WORKS
                </p>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white leading-tight">
                  A simple path
                  <span className="block text-gradient">
                    to support.
                  </span>
                </h2>

                <p className="mt-5 text-slate-400 leading-relaxed">
                  No complicated forms. No bouncing around.
                  Just a clear way to ask for help.
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm text-violet-300">
                  <Sparkles size={16} />
                  Simple. Human. Supportive.
                </div>
              </div>

              {steps.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    className="relative"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-5xl font-extrabold text-white/10">
                        {item.step}
                      </span>

                      <div className="h-12 w-12 rounded-2xl flex items-center justify-center bg-violet-500/10 border border-violet-400/20 text-violet-300">
                        <Icon size={21} />
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}

            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-wrap pb-24 sm:pb-28">

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2rem] overflow-hidden border border-violet-300/15 bg-gradient-to-br from-[#21174a] via-[#171d3c] to-[#102d43] p-9 sm:p-14 lg:p-16 shadow-[0_30px_90px_rgba(0,0,0,0.3)]"
        >

          <div className="absolute top-0 right-0 w-80 h-80 bg-violet-500/20 rounded-full blur-[100px]" />
          <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-cyan-400/10 rounded-full blur-[100px]" />

          <div className="absolute top-8 right-8 text-white/10">
            <Orbit size={90} />
          </div>

          <div className="relative max-w-2xl">

            <div className="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.2em] uppercase text-cyan-300">
              <Sparkles size={16} />
              Ready when you are
            </div>

            <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Take the next step,
              <span className="block text-gradient">
                one small move at a time.
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              Create your SmartWell account and reach the right support
              when you need it.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to={isAuthenticated ? '/submit-request' : '/register'}
                className="btn-primary group"
              >
                {isAuthenticated ? 'Submit a request' : 'Create your account'}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link to="/departments" className="btn-secondary">
                Explore departments
              </Link>

            </div>
          </div>

        </motion.div>
      </section>

    </Layout>
  );
}
