import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Mail, User, Shield } from 'lucide-react';

export default function ProfilePage() {
  const { user } = useAuth();
  return (
    <Layout>
      <div className="section-wrap py-10 sm:py-14 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold tracking-[0.2em] uppercase text-brand-600">Your account</p>
          <h1 className="mt-3 font-display text-4xl font-bold text-ink-900">Profile</h1>
          <p className="mt-3 text-slate-600">Your SmartWell account details.</p>
        </motion.div>

        <div className="mt-8 glass rounded-[2rem] p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-500 to-lavender-400 text-white flex items-center justify-center font-display text-2xl font-bold">
              {(user?.fullName || 'S').charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-ink-900">{user?.fullName}</p>
              <p className="text-sm text-slate-500">SmartWell member</p>
            </div>
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-5">
              <div className="flex items-center gap-2 text-slate-500 text-sm"><User size={16} />Full name</div>
              <p className="mt-2 font-semibold text-ink-900">{user?.fullName}</p>
            </div>
            <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-5">
              <div className="flex items-center gap-2 text-slate-500 text-sm"><Mail size={16} />Email</div>
              <p className="mt-2 font-semibold text-ink-900 break-all">{user?.email}</p>
            </div>
            <div className="rounded-2xl bg-white/70 border border-slate-200/70 p-5">
              <div className="flex items-center gap-2 text-slate-500 text-sm"><Shield size={16} />Account type</div>
              <p className="mt-2 font-semibold text-ink-900">{user?.role === 'STUDENT' ? 'Student' : user?.role}</p>
            </div>
          </div>

          <p className="mt-6 text-sm text-slate-500">For your privacy, SmartWell only shows the information needed to support your requests.</p>
        </div>
      </div>
    </Layout>
  );
}
