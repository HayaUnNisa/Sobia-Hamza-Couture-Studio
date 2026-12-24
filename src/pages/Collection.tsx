import PageHeader from '../components/layout/PageHeader'
import BookSection from '../components/sections/BookSection'
import Loupe from '../components/ui/Loupe'
import { Label, Rise } from '../components/ui/Reveal'
import { images } from '../data/images'
import { looks, pieces } from '../data/site'

export default function Collection() {
  return (
    <>
      <PageHeader label="The collection" title="Sherwanis, coats" accent="& waistcoats" text="A few pieces from the studio. Every design can be made in your size, colour and fabric. Hover over a photo to look at the embroidery." />
      <section className="pb-24 lg:pb-32">
        <div className="container-site grid gap-x-10 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {looks.map((l, i) => (
            <Rise key={l.id} delay={(i % 3) * 0.1} className={i % 3 === 1 ? 'lg:mt-24' : ''}>
              <figure>
                <Loupe src={l.image} alt={l.name} className="aspect-[3/4] w-full bg-ivory-200" />
                <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-4">
                  <span className="font-serif text-2xl">{l.name}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-deep">{l.tag}</span>
                </figcaption>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">{l.note}</p>
              </figure>
            </Rise>
          ))}
        </div>
      </section>
      <section className="bg-ivory-100 py-24 lg:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Label n="—">To complete the look</Label>
            <Rise><h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Kullah, khussa <em className="text-wine">& shawl</em></h2></Rise>
            <Rise delay={0.1}><p className="mt-6 max-w-sm text-[15.5px] leading-relaxed text-ink/65">The studio keeps the finishing pieces too, so the whole outfit is chosen in one place.</p></Rise>
            <ul className="mt-8 flex flex-wrap gap-2">{pieces.map((p) => <li key={p} className="border border-ink/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/70">{p}</li>)}</ul>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:col-span-6 lg:col-start-7">
            <img src={images.accessories} alt="Kullahs, khussas and sherwanis on display" loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <img src={images.shopInterior} alt="Inside the studio" loading="lazy" className="mt-12 aspect-[4/5] w-full object-cover" />
          </div>
        </div>
      </section>
      <BookSection />
    </>
  )
}
