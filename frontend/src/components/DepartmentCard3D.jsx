import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DepartmentCard3D({ dept, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2 }}
      style={{ transformPerspective: 1000 }}
      className="group relative"
    >
      <div className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 blur-sm" style={{ background: `linear-gradient(135deg, ${dept.color}55, transparent)` }} />
      <div className="relative glass rounded-3xl p-6 h-full overflow-hidden">
        <div className="absolute -top-10 -right-10 h-36 w-36 rounded-full blur-2xl opacity-50 transition group-hover:opacity-80" style={{ backgroundColor: dept.glow }} />
        <div className="relative flex items-start justify-between gap-4">
          <div className="h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${dept.color}, ${dept.glow})` }}>
            <span className="font-display font-bold text-lg">{dept.name.charAt(0)}</span>
          </div>
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-white/80 to-white/30 border border-white/70 shadow-inner flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition duration-500">
            <div className="h-8 w-8 rounded-lg" style={{ background: `linear-gradient(135deg, ${dept.color}, ${dept.glow})`, boxShadow: `0 10px 25px ${dept.color}55` }} />
          </div>
        </div>
        <h3 className="mt-5 font-display text-xl font-bold text-ink-900">{dept.name}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{dept.short}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-xs font-semibold tracking-wide uppercase text-slate-400">Dedicated 3D space</span>
          <Link to={`/departments/${dept.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 group-hover:gap-3 transition-all">
            Explore <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
