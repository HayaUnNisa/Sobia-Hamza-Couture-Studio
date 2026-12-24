import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { images } from '../../data/images'
import { contact } from '../../data/site'
import { ease } from '../../lib/motion'
import OpenStatus from '../ui/OpenStatus'

export default function Hero() {
  return (
    <section className="linen relative">
      <div className="container-site grid gap-12 pb-20 pt-10 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-16">
        <div className="lg:col-span-6 lg:pt-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="label text-ink/55">Menswear · {contact.area}</motion.p>
          <h1 className="mt-8 text-[3.2rem] leading-[0.98] text-ink sm:text-[4.6rem] xl:text-[5.4rem]">
            {['The sherwani,', 'made for', 'your day.'].map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span className={`block ${i === 1 ? 'pl-[12%] italic text-wine' : ''}`} initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.35 + i * 0.12 }}>{l}</motion.span>
              </span>
            ))}
          </h1>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease }} className="mt-10 grid max-w-md gap-8 sm:ml-[12%]">
            <p className="text-[16px] leading-relaxed text-ink/70">
              Sobia Hamza Couture Studio dresses grooms and their families in Multan. Velvet and brocade sherwanis, prince coats and waistcoats, made to your measurements, finished with the kullah, khussa and shawl.
            </p>
            <div className="flex flex-wrap items-center gap-7">
              <Link to="/visit#book" className="btn btn-dark">Book a fitting</Link>
              <Link to="/collection" className="link-line text-ink">See the collection</Link>
            </div>
            <OpenStatus />
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.4, ease, delay: 0.2 }} className="relative ml-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden bg-ivory-200">
            <motion.img src={images.velvetSherwani} alt="Maroon velvet sherwani with gold embroidery" className="h-full w-full object-cover object-top" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 2, ease, delay: 0.2 }} fetchPriority="high" />
          </motion.div>
          {/* garment tag on a thread */}
          <motion.div initial={{ opacity: 0, rotate: -20, y: -20 }} animate={{ opacity: 1, rotate: -6, y: 0 }} transition={{ delay: 1.4, type: 'spring', stiffness: 90, damping: 9 }} style={{ transformOrigin: '50% 0%' }}
            className="absolute right-4 top-10 sm:-right-4 lg:right-[-28px]">
            <span className="mx-auto block h-10 w-px bg-ink/50" />
            <div className="relative w-36 bg-ivory px-4 pb-4 pt-6 shadow-[0_10px_25px_-10px_rgba(0,0,0,.4)] [clip-path:polygon(20%_0,80%_0,100%_14%,100%_100%,0_100%,0_14%)]">
              <span className="absolute left-1/2 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-ink/40" />
              <p className="font-serif text-[11px] italic text-gold-deep">No. 01</p>
              <p className="mt-1 font-serif text-[15px] leading-tight text-ink">Velvet Sherwani</p>
              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/55">Made to measure</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 1, ease }} className="absolute -bottom-10 left-0 w-[38%] max-w-[210px] border-[6px] border-ivory shadow-xl sm:left-[4%]">
            <img src={images.brocadeDetail} alt="Close-up of red damask brocade" className="aspect-square w-full object-cover" />
          </motion.div>
          <p className="absolute -left-2 top-1/2 hidden origin-left -rotate-90 text-[10px] font-semibold uppercase tracking-[0.5em] text-ink/40 xl:block" style={{ transform: 'translateY(-50%) rotate(-90deg)' }}>Couture Studio — Multan</p>
        </div>
      </div>
    </section>
  )
}
