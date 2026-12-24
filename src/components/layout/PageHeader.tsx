import { motion } from 'framer-motion'
import { ease } from '../../lib/motion'

/** Inner page header: large serif title with an italic accent and a stitched rule. */
export default function PageHeader({ label, title, accent, text }: { label: string; title: string; accent: string; text: string }) {
  return (
    <section className="linen pb-16 pt-14 lg:pb-24 lg:pt-20">
      <div className="container-site">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="label text-ink/55">{label}</motion.p>
        <h1 className="mt-6 text-[3rem] leading-[0.98] sm:text-[5rem] lg:text-[6rem]">
          <span className="block overflow-hidden"><motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.65 }}>{title}</motion.span></span>
          <span className="block overflow-hidden pb-2"><motion.span className="block pl-[8%] italic text-wine" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1.1, ease, delay: 0.78 }}>{accent}</motion.span></span>
        </h1>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.2, ease, delay: 1 }} className="stitch mt-10 origin-left text-gold" />
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-8 max-w-xl text-[16px] leading-relaxed text-ink/65 sm:ml-[8%]">{text}</motion.p>
      </div>
    </section>
  )
}
