import Layout from '../components/Layout';
import DepartmentCard3D from '../components/DepartmentCard3D';
import { DEPARTMENTS } from '../data/departments';
import { motion } from 'framer-motion';

export default function DepartmentsPage() {
  return (
    <Layout>
      <div className="section-wrap py-10 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Support departments</p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-ink-900 tracking-tight">Find the right support for you.</h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">Each department is a dedicated space with its own focus and care team. Pick the one that fits — and if you're unsure, General Student Services will help you find the way.</p>
        </motion.div>
        <div className="mt-12 grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept, i) => (
            <DepartmentCard3D key={dept.key} dept={dept} index={i} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
