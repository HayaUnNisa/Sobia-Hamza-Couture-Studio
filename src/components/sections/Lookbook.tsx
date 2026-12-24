import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { looks } from '../../data/site'
import { Label, Rise } from '../ui/Reveal'

/** Drag-through rail of looks, each with a paper garment tag tied on with thread. */
export default function Lookbook() {
  const track = useRef<HTMLDivElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const [left, setLeft] = useState(0)
  useEffect(() => {
    const calc = () => setLeft(Math.min(0, (wrap.current?.offsetWidth ?? 0) - (track.current?.scrollWidth ?? 0)))
    calc(); window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
  return (
    <section className="overflow-hidden bg-ivory-100 py-24 lg:py-32">
      <div className="container-site flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label n="i.">The collection</Label>
          <Rise><h2 className="mt-6 max-w-xl text-4xl leading-[1.05] sm:text-6xl">Pieces from <em className="text-wine">the studio</em></h2></Rise>
        </div>
        <div className="flex items-center gap-6">
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/45 sm:inline">Drag to browse →</span>
          <Link to="/collection" className="link-line text-ink">All pieces</Link>
        </div>
      </div>
      <div ref={wrap} className="container-site mt-14">
        <motion.div ref={track} drag="x" dragConstraints={{ left, right: 0 }} dragElastic={0.08} className="flex w-max cursor-grab gap-6 active:cursor-grabbing sm:gap-10">
          {looks.map((l, i) => (
            <motion.figure key={l.id} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: i * 0.08 }}
              className={`relative w-[70vw] max-w-[330px] shrink-0 ${i % 2 ? 'mt-16' : ''}`}>
              <div className="aspect-[3/4] overflow-hidden bg-ivory-200">
                <img src={l.image} alt={l.name} draggable={false} className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out hover:scale-105" />
              </div>
              <div className="absolute -top-3 right-5 origin-top rotate-[4deg]">
                <span className="mx-auto block h-6 w-px bg-ink/40" />
                <span className="block bg-ivory px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink shadow-md">{l.tag}</span>
              </div>
              <figcaption className="mt-5 flex gap-4">
                <span className="font-serif text-sm italic text-gold">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="block font-serif text-2xl leading-tight">{l.name}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-ink/60">{l.note}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
