
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DepartmentCard3D({ dept, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, delay: index * 0.08 }}
      whileHover={{ y: -10, rotateX: 3, rotateY: -3 }}
      style={{ transformPerspective: 1100 }}
      className="group relative h-full"
    >
      <div
        className="absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 blur-md transition duration-500"
        style={{
          background: `linear-gradient(135deg, ${dept.color}, ${dept.glow}, transparent)`
        }}
      />

      <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#10162a]/85 backdrop-blur-2xl p-6 sm:p-7 transition duration-500 group-hover:border-white/25">

        <div
          className="absolute -top-20 -right-16 h-52 w-52 rounded-full blur-[75px] opacity-20 group-hover:opacity-40 transition duration-700"
          style={{ backgroundColor: dept.glow }}
        />

        <div
          className="absolute bottom-0 left-0 w-full h-[2px] opacity-30 group-hover:opacity-100 transition duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${dept.color}, ${dept.glow}, transparent)`
          }}
        />

        <div className="relative flex items-start justify-between gap-4">

          <div
            className="h-14 w-14 rounded-2xl flex items-center justify-center text-white shadow-lg transition duration-500 group-hover:scale-110 group-hover:rotate-6"
            style={{
              background: `linear-gradient(135deg, ${dept.color}, ${dept.glow})`,
              boxShadow: `0 10px 35px ${dept.color}40`
            }}
          >
            <span className="font-display font-bold text-xl">
              {dept.name.charAt(0)}
            </span>
          </div>

          <div className="relative h-20 w-20 flex items-center justify-center">
            <div
              className="absolute inset-0 rounded-2xl border border-white/10 rotate-12 group-hover:rotate-45 transition duration-700"
              style={{ backgroundColor: `${dept.color}12` }}
            />

            <div
              className="h-10 w-10 rounded-xl transition duration-500 group-hover:scale-125 group-hover:rotate-12"
              style={{
                background: `linear-gradient(135deg, ${dept.color}, ${dept.glow})`,
                boxShadow: `0 0 35px ${dept.glow}65`
              }}
            />

            <Sparkles
              size={15}
              className="absolute top-0 right-0 text-white/60 group-hover:text-cyan-300 transition"
            />
          </div>

        </div>

        <div className="relative mt-7">
          <p className="text-[10px] uppercase tracking-[0.24em] font-semibold text-cyan-300/70">
            Student support
          </p>

          <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-gradient transition duration-300">
            {dept.name}
          </h3>

          <p className="mt-3 text-sm text-slate-400 leading-relaxed">
            {dept.short}
          </p>
        </div>

        <div className="relative mt-7 pt-5 border-t border-white/10 flex items-center justify-between">
          <span className="text-[10px] font-semibold tracking-[0.15em] uppercase text-slate-500">
            Dedicated 3D space
          </span>

          <Link
            to={`/departments/${dept.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 group-hover:text-cyan-300 transition"
          >
            Explore
            <ArrowUpRight
              size={17}
              className="transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

      </div>
    </motion.div>
  );
}
