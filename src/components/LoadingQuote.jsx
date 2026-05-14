import { motion, AnimatePresence } from 'framer-motion'
import { getRandomQuote } from '../lib/quotes'

export function LoadingQuote({ visible, label = 'Thinking' }) {
  const q = visible ? getRandomQuote() : null
  return (
    <AnimatePresence>
      {visible && q && (
        <motion.div
          key={q.quote}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="rounded-2xl border border-frame-border bg-frame-card p-6 shadow-sm"
        >
          <p className="font-display text-xl text-frame-text">{label}…</p>
          <p className="mt-4 text-lg italic text-frame-muted">“{q.quote}”</p>
          <p className="mt-2 text-sm text-frame-accent">— {q.author}</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
