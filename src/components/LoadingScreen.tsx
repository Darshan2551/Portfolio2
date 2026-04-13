import { motion } from 'framer-motion';

export const LoadingScreen = () => (
  <motion.div
    className="fixed inset-0 z-[70] flex items-center justify-center bg-[color-mix(in_oklab,var(--bg)_88%,black_12%)]"
    initial={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
  >
    <div className="flex flex-col items-center gap-6">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="flex h-24 w-24 items-center justify-center rounded-[24px] border border-[var(--line)] bg-[var(--surface)] text-2xl font-display font-semibold text-[var(--text-primary)] shadow-[var(--shadow)]"
      >
        DT
      </motion.div>
      <div className="space-y-3 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--text-muted)]">
          Preparing portfolio experience
        </p>
        <div className="h-1.5 w-56 overflow-hidden rounded-full bg-[var(--surface-strong)]">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]"
          />
        </div>
      </div>
    </div>
  </motion.div>
);
