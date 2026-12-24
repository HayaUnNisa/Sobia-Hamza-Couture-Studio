import { motion } from 'framer-motion'
import { process } from '../../data/site'
import { ease } from '../../lib/motion'
import { Label, Rise } from '../ui/Reveal'

/** The four steps of a made-to-measure outfit, joined by a thread that stitches itself down the page. */
export default function Process() {
  return (
    <section className="linen py-24 lg:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Label n="iv.">Made to measure</Label>
            <Rise><h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Cut for <em className="text-wine">you</em>, not off a rack</h2></Rise>
            <Rise delay={0.1}><p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-ink/65">Every outfit can be made to your measurements, in the fabric and embroidery you choose.</p></Rise>
          </div>
        </div>
        <ol className="relative lg:col-span-7 lg:col-start-6">
          <motion.span className="stitch-v absolute bottom-6 left-[19px] top-6 origin-top text-gold" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.8, ease: 'easeInOut' }} />
          {process.map((s, i) => (
            <motion.li key={s.n} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.8, ease, delay: i * 0.05 }} className="relative flex gap-8 pb-14 last:pb-0">
              <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-gold bg-ivory font-serif text-sm italic text-wine">{s.n}</span>
              <div className="pt-1">
                <h3 className="text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-ink/65">{s.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
