import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState } from 'react'

/**
 * Embroidery loupe: hover (or touch) a photo and a round glass follows the pointer,
 * showing the stitching up close.
 */
export default function Loupe({ src, alt, className = '', zoom = 2.6, size = 170 }: { src: string; alt: string; className?: string; zoom?: number; size?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [p, setP] = useState<{ x: number; y: number; w: number; h: number } | null>(null)
  const move = (cx: number, cy: number) => {
    const r = ref.current!.getBoundingClientRect()
    setP({ x: cx - r.left, y: cy - r.top, w: r.width, h: r.height })
  }
  return (
    <div
      ref={ref}
      className={`relative cursor-none overflow-hidden ${className}`}
      onMouseMove={(e) => move(e.clientX, e.clientY)}
      onMouseLeave={() => setP(null)}
      onTouchMove={(e) => move(e.touches[0].clientX, e.touches[0].clientY)}
      onTouchEnd={() => setP(null)}
    >
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" draggable={false} />
      <AnimatePresence>
        {p && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-none absolute rounded-full shadow-[0_12px_40px_rgba(0,0,0,.45)] ring-1 ring-ivory/70"
            style={{
              width: size, height: size, left: p.x - size / 2, top: p.y - size / 2,
              backgroundImage: `url(${src})`, backgroundRepeat: 'no-repeat',
              backgroundSize: `${p.w * zoom}px ${p.h * zoom}px`,
              backgroundPosition: `${-(p.x * zoom - size / 2)}px ${-(p.y * zoom - size / 2)}px`,
            }}
          >
            <span className="absolute inset-2 rounded-full border border-dashed border-ivory/50" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
