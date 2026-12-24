import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { contact, nav } from '../../data/site'
import { ease } from '../../lib/motion'
import OpenStatus from '../ui/OpenStatus'
import Wordmark from '../ui/Wordmark'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 20))
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])
  return (
    <>
      <header className={`sticky top-0 z-50 border-b transition-colors duration-500 ${scrolled ? 'border-ink/10 bg-ivory/95 backdrop-blur' : 'border-transparent bg-ivory'}`}>
        <div className="container-site flex h-20 items-center justify-between pt-[14px]">
          <Wordmark />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {nav.map((n) => (
                <li key={n.to}>
                  <NavLink to={n.to} className={({ isActive }) => `relative py-2 text-[12px] font-semibold uppercase tracking-[0.2em] transition-colors ${isActive ? 'text-wine' : 'text-ink/70 hover:text-ink'}`}>
                    {({ isActive }) => <>{n.label}{isActive && <motion.span layoutId="nav-stitch" className="stitch absolute inset-x-0 -bottom-0.5 text-wine" />}</>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-5">
            <Link to="/visit#book" className="btn btn-dark hidden !px-5 !py-3 sm:inline-flex">Book a fitting</Link>
            <button onClick={() => setOpen(true)} className="flex flex-col gap-1.5 p-2 lg:hidden" aria-label="Open menu" aria-expanded={open}>
              <span className="h-px w-7 bg-ink" /><span className="h-px w-5 self-end bg-ink" />
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="velvet fixed inset-0 z-[70] flex flex-col text-ivory lg:hidden" initial={{ clipPath: 'inset(0 0 100% 0)' }} animate={{ clipPath: 'inset(0 0 0% 0)' }} exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: 0.6, ease }}>
            <div className="container-site flex h-20 items-center justify-between pt-[14px]">
              <Wordmark tone="light" />
              <button onClick={() => setOpen(false)} className="text-[12px] font-semibold uppercase tracking-[0.2em]" aria-label="Close menu">Close</button>
            </div>
            <nav className="container-site mt-12 flex-1">
              <ul className="space-y-4">
                {nav.map((n, i) => (
                  <motion.li key={n.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.06, duration: 0.5, ease }}>
                    <NavLink to={n.to} className={({ isActive }) => `font-serif text-4xl ${isActive ? 'italic text-gold-soft' : ''}`}>{n.label}</NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="container-site space-y-4 pb-10">
              <OpenStatus tone="light" />
              <a href={`tel:${contact.phoneIntl}`} className="block font-serif text-2xl">{contact.phone}</a>
              <Link to="/visit#book" className="btn w-full bg-ivory text-ink">Book a fitting</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
