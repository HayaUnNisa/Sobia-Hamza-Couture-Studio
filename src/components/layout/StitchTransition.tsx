import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

const io = [0.76, 0, 0.24, 1] as const

function Needle() {
  return (
    <svg viewBox="0 0 12 120" className="h-28 w-3" aria-hidden="true">
      <defs><linearGradient id="nd" x1="0" x2="1"><stop offset="0" stopColor="#E9E4DA" /><stop offset=".5" stopColor="#ffffff" /><stop offset="1" stopColor="#B9B2A6" /></linearGradient></defs>
      <path d="M6 2 C 9 2, 9 8, 8.5 14 L 6 118 L 3.5 14 C 3 8, 3 2, 6 2 Z" fill="url(#nd)" />
      <ellipse cx="6" cy="10" rx="1.2" ry="4" fill="#3E0C17" />
    </svg>
  )
}

/**
 * Page switch: a slanted panel of wine velvet slides across the screen, its edges
 * finished with a gold running stitch and a needle pulling the thread, then slides
 * on to reveal the next page.
 */
export default function StitchTransition({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.55 } }} exit={{ opacity: 1, transition: { duration: 0.8 } }}>
        {children}
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
        <motion.div
          className="velvet absolute inset-y-[-10%] left-[-25vw] w-[150vw]"
          initial={{ x: '0%' }}
          animate={{ x: '110%', transition: { duration: 0.9, ease: io, delay: 0.3 } }}
          exit={{ x: ['-110%', '0%'], transition: { duration: 0.75, ease: io } }}
          style={{ skewX: -12 }}
        >
          <span className="stitch-v absolute inset-y-0 left-6 text-gold-soft/80" />
          <span className="stitch-v absolute inset-y-0 right-6 text-gold-soft/80" />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 [transform:skewX(12deg)]"><Needle /></div>
          <div className="absolute inset-0 grid place-items-center [transform:skewX(12deg)]">
            <div className="text-center text-ivory">
              <p className="font-script text-5xl text-gold-soft">S. Hamza</p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.5em] text-ivory/60">Couture Studio</p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  )
}
