import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { ease } from '../../lib/motion'

/** Image unveiled from the bottom, like lifting a garment cover. */
export function Unveil({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={`overflow-hidden ${className}`} initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.3, ease, delay }}>
      <motion.div className="h-full w-full" initial={{ scale: 1.15 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.8, ease, delay }}>
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Rise({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.9, ease, delay }}>
      {children}
    </motion.div>
  )
}

/** Small section label with a stitched rule. */
export function Label({ n, children, tone = 'dark' }: { n?: string; children: ReactNode; tone?: 'dark' | 'light' }) {
  return (
    <div className={`flex items-center gap-4 ${tone === 'dark' ? 'text-ink/60' : 'text-ivory/60'}`}>
      {n && <span className="font-serif text-sm italic text-gold">{n}</span>}
      <span className="label">{children}</span>
      <motion.span className="stitch w-16 origin-left text-gold" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1, ease }} />
    </div>
  )
}
