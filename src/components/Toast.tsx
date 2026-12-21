import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastState {
  id: number;
  message: string;
  variant?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastState | null;
  onClose: () => void;
}

export function Toast({ toast, onClose }: ToastProps) {
  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 left-4 z-50 flex justify-end sm:right-6 sm:bottom-6 sm:left-auto"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            className="pointer-events-auto flex w-full max-w-md items-center gap-3 rounded-xl border border-cyan-500/30 bg-white/95 px-4 py-3.5 text-slate-900 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-cyan-400/30 dark:bg-[#111827]/95 dark:text-slate-100 dark:shadow-black/40"
          >
            {toast.variant === 'info' ? (
              <Info className="h-5 w-5 shrink-0 text-indigo-500 dark:text-indigo-400" />
            ) : (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
            )}
            <p className="flex-1 text-sm font-medium leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={onClose}
              aria-label="Dismiss notification"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
