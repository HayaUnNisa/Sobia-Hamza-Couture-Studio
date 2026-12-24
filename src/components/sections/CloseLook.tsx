import { images } from '../../data/images'
import Loupe from '../ui/Loupe'
import { Label, Rise } from '../ui/Reveal'

export default function CloseLook() {
  return (
    <section className="velvet py-24 text-ivory lg:py-32">
      <div className="container-site grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Label n="ii." tone="light">In the details</Label>
          <Rise><h2 className="mt-6 text-5xl leading-[1.02] sm:text-6xl">Look <em className="text-gold-soft">closer.</em></h2></Rise>
          <Rise delay={0.15}>
            <p className="mt-8 max-w-sm text-[16px] leading-relaxed text-ivory/70">
              The difference is in the weave, the thread and the buttons. Move over the fabric to see it up close, or come to the studio and feel it in your hands.
            </p>
            <p className="mt-6 font-script text-3xl text-gold-soft">Red damask brocade</p>
          </Rise>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Loupe src={images.brocadeDetail} alt="Red damask brocade sherwani with black buttons and a pocket square" className="aspect-square w-full shadow-2xl" zoom={2.8} size={200} />
          <p className="mt-4 text-right text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory/45">Hover or touch to magnify</p>
        </div>
      </div>
    </section>
  )
}
