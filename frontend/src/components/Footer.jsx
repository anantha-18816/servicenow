import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200/70 bg-white/50">
      <div className="section-wrap py-12 flex flex-col md:flex-row gap-8 md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-500 to-lavender-400 text-white flex items-center justify-center font-display font-bold">S</div>
            <div>
              <p className="font-display font-bold text-ink-900">SmartWell</p>
              <p className="text-sm text-slate-500">Your journey matters. We're here for every step.</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500 max-w-md">A supportive space for students to find guidance, ask for help, and take the next step with confidence.</p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-600">
          <Link to="/departments" className="hover:text-brand-700">Departments</Link>
          <Link to="/register" className="hover:text-brand-700">Create account</Link>
          <Link to="/login" className="hover:text-brand-700">Sign in</Link>
          <Link to="/track-request" className="hover:text-brand-700">Track a request</Link>
        </div>
      </div>
      <div className="section-wrap pb-8 text-xs text-slate-400">© {new Date().getFullYear()} SmartWell. Built for student support.</div>
    </footer>
  );
}
