import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import { useState } from 'react'
import { images } from '../../data/images'
import { occasions } from '../../data/site'
import { Label, Rise } from '../ui/Reveal'

const pics = [images.velvetSherwani, images.blackWaistcoat, images.openSherwani, images.princeCoats]

/** Occasion index: hover a row and a photo of that look follows the cursor. */
export default function Occasions() {
  const [hover, setHover] = useState<number | null>(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 25 }), sy = useSpring(y, { stiffness: 200, damping: 25 })
  return (
    <section className="relative py-24 lg:py-32" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left); y.set(e.clientY - r.top) }}>
      <div className="container-site">
        <Label n="iii.">For every function</Label>
        <Rise><h2 className="mt-6 max-w-2xl text-4xl leading-[1.05] sm:text-6xl">From mehndi night <em className="text-wine">to walima</em></h2></Rise>
        <ul className="mt-14 border-t border-ink/15">
          {occasions.map((o, i) => (
            <li key={o.name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)} className="group grid gap-2 border-b border-ink/15 py-7 sm:grid-cols-12 sm:items-baseline">
              <span className="font-serif text-sm italic text-gold sm:col-span-1">{String(i + 1).padStart(2, '0')}</span>
              <span className="font-serif text-4xl transition-all duration-500 group-hover:translate-x-3 group-hover:italic group-hover:text-wine sm:col-span-5 sm:text-5xl">{o.name}</span>
              <span className="text-[15px] text-ink/65 sm:col-span-6">{o.text}</span>
            </li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {hover !== null && (
          <motion.img key={hover} src={pics[hover]} alt="" aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 3 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.35 }}
            style={{ left: sx, top: sy }}
            className="pointer-events-none absolute z-10 hidden h-64 w-48 -translate-x-1/2 -translate-y-1/2 object-cover shadow-2xl lg:block" />
        )}
      </AnimatePresence>
    </section>
  )
}
