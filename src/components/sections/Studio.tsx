import { contact, hours } from '../../data/site'
import { fmt, useStatus } from '../../lib/hours'
import OpenStatus from '../ui/OpenStatus'
import { Label, Rise, Unveil } from '../ui/Reveal'
import { images } from '../../data/images'

export function HoursList({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const s = useStatus()
  return (
    <ul className={`border-t ${tone === 'dark' ? 'border-ink/15' : 'border-ivory/15'}`}>
      {hours.map((h) => (
        <li key={h.day} className={`flex justify-between border-b py-3 text-[14.5px] ${tone === 'dark' ? 'border-ink/15' : 'border-ivory/15'} ${h.day === s.today ? 'font-semibold' : tone === 'dark' ? 'text-ink/70' : 'text-ivory/70'}`}>
          <span>{h.label}{h.day === s.today && <span className="ml-2 font-serif text-xs italic text-gold">today</span>}</span>
          <span>{fmt(h.open[0])} – {fmt(h.open[1])}</span>
        </li>
      ))}
    </ul>
  )
}

export default function Studio() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container-site">
        <Unveil className="aspect-[16/9] w-full sm:aspect-[21/9]">
          <img src={images.storefront} alt="The Sobia Hamza storefront on Gulgasht Avenue" className="h-full w-full object-cover" loading="lazy" />
        </Unveil>
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label n="v.">The studio</Label>
            <Rise><h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Come in, <em className="text-wine">try it on</em></h2></Rise>
            <Rise delay={0.1}>
              <address className="mt-8 not-italic text-[16px] leading-relaxed text-ink/75">{contact.address}</address>
              <div className="mt-6 flex flex-wrap items-center gap-7">
                <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-line text-ink">Directions</a>
                <a href={`tel:${contact.phoneIntl}`} className="link-line text-ink">{contact.phone}</a>
              </div>
              <OpenStatus className="mt-8" />
            </Rise>
          </div>
          <div className="lg:col-span-6 lg:col-start-7"><HoursList /></div>
        </div>
      </div>
    </section>
  )
}
