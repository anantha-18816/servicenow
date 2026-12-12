
import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080b18]">
      <div className="absolute -top-32 left-1/4 w-80 h-80 rounded-full bg-violet-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-80 h-80 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />

      <div className="section-wrap relative py-14">
        <div className="flex flex-col md:flex-row gap-10 md:items-start md:justify-between">

          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-violet-500 via-purple-500 to-cyan-400 text-white flex items-center justify-center font-display font-bold shadow-glow">
                S
              </div>

              <div>
                <p className="font-display font-bold text-white text-lg">
                  SmartWell
                </p>
                <p className="text-xs text-slate-500">
                  Student support, made human
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm text-slate-400 leading-relaxed">
              A supportive space for students to find guidance, ask for help,
              and take the next step with confidence.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 text-xs text-slate-500">
              <Sparkles size={14} className="text-violet-400" />
              Every student deserves the right support.
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-5">
              Explore SmartWell
            </h3>

            <div className="flex flex-col gap-4 text-sm text-slate-400">
              <Link to="/departments" className="flex items-center gap-2 hover:text-cyan-300 transition">
                Departments <ArrowUpRight size={14} />
              </Link>

              <Link to="/register" className="flex items-center gap-2 hover:text-cyan-300 transition">
                Create account <ArrowUpRight size={14} />
              </Link>

              <Link to="/login" className="flex items-center gap-2 hover:text-cyan-300 transition">
                Sign in <ArrowUpRight size={14} />
              </Link>

              <Link to="/track-request" className="flex items-center gap-2 hover:text-cyan-300 transition">
                Track a request <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between items-center">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} SmartWell. Built for student support.
          </p>

          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            Made with <Heart size={13} className="text-pink-400 fill-pink-400" /> for students
          </p>
        </div>
      </div>
    </footer>
  );
}
