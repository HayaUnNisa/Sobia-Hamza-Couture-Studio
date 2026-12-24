import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { ease } from '../../lib/motion'

export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="border-t border-ink/15">
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={it.q} className="border-b border-ink/15">
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="group flex w-full items-baseline gap-6 py-6 text-left">
              <span className="w-8 shrink-0 font-serif text-sm italic text-gold">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 font-serif text-xl text-ink transition-colors group-hover:text-wine sm:text-2xl">{it.q}</span>
              <span className="text-xl font-light text-ink/50">{on ? '–' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-2xl pb-7 pl-14 text-[15px] leading-relaxed text-ink/70">{it.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
