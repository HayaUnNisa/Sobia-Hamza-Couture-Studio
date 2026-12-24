import { motion, useScroll, useSpring, useTransform } from 'framer-motion'

/** Scroll progress as a tailor's tape measure unrolling across the top of the page. */
export default function TapeMeasure() {
  const { scrollYProgress } = useScroll()
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const width = useTransform(p, (v) => `${v * 100}%`)
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-[14px] overflow-hidden">
      <motion.div style={{ width }} className="relative h-full overflow-hidden bg-tape shadow-[0_1px_3px_rgba(0,0,0,.25)]">
        <div
          className="absolute inset-0 w-[200vw]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #171412 0 1px, transparent 1px 48px), repeating-linear-gradient(90deg, #171412 0 1px, transparent 1px 24px), repeating-linear-gradient(90deg, rgba(23,20,18,.6) 0 1px, transparent 1px 6px)',
            backgroundSize: '48px 9px, 24px 6px, 6px 3px',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: '0 0, 0 0, 0 0',
          }}
        />
        <div className="absolute inset-y-0 left-0 flex w-[200vw] items-end">
          {Array.from({ length: 80 }).map((_, i) => (
            <span key={i} className="w-12 shrink-0 pb-px text-right font-sans text-[7px] font-bold leading-none text-ink/80">{i + 1}</span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
