import { Label, Rise } from '../ui/Reveal'
import BookingForm from './BookingForm'

export default function BookSection() {
  return (
    <section id="book" className="scroll-mt-24 bg-ink py-24 text-ivory lg:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Label n="vi." tone="light">Book a fitting</Label>
          <Rise><h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Pick a day, <em className="text-gold-soft">we’ll be ready</em></h2></Rise>
          <Rise delay={0.1}><p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-ivory/60">Choose a time within studio hours and send the request on WhatsApp. The studio will confirm.</p></Rise>
        </div>
        <div className="lg:col-span-7 lg:col-start-6"><BookingForm tone="dark" /></div>
      </div>
    </section>
  )
}
