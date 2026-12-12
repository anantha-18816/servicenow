import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

let toastId = 0;

const TONES = {
  success: { icon: CheckCircle2, ring: 'text-emerald-600 bg-emerald-50', bar: 'bg-emerald-500' },
  error: { icon: AlertCircle, ring: 'text-rose-600 bg-rose-50', bar: 'bg-rose-500' },
  info: { icon: Info, ring: 'text-brand-600 bg-brand-50', bar: 'bg-brand-500' },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remove = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const push = useCallback((message, type = 'info') => {
    const id = ++toastId;
    setToasts((current) => [...current, { id, message, type }]);
    window.setTimeout(() => remove(id), 4500);
    return id;
  }, [remove]);

  const value = useMemo(() => ({
    push,
    success: (message) => push(message, 'success'),
    error: (message) => push(message, 'error'),
    info: (message) => push(message, 'info'),
  }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-3 bottom-4 z-[120] flex flex-col items-end gap-2 sm:inset-x-auto sm:right-5">
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const tone = TONES[toast.type] || TONES.info;
            const Icon = tone.icon;
            return (
              <motion.div
                key={toast.id}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, x: 24, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-auto w-full max-w-sm overflow-hidden rounded-2xl border border-white/70 bg-white/95 shadow-soft backdrop-blur"
                role="status"
              >
                <div className="flex items-start gap-3 p-3.5">
                  <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${tone.ring}`}>
                    <Icon size={16} />
                  </span>
                  <p className="flex-1 pt-1 text-sm text-ink-800">{toast.message}</p>
                  <button
                    type="button"
                    onClick={() => remove(toast.id)}
                    className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                    aria-label="Dismiss notification"
                  >
                    <X size={14} />
                  </button>
                </div>
                <div className={`h-0.5 w-full ${tone.bar} opacity-70`} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}
