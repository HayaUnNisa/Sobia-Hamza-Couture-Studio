import PageHeader from '../components/layout/PageHeader'
import BookSection from '../components/sections/BookSection'
import CloseLook from '../components/sections/CloseLook'
import Studio from '../components/sections/Studio'
import { Label, Rise, Unveil } from '../components/ui/Reveal'
import { images } from '../data/images'
import { contact } from '../data/site'

export default function StudioPage() {
  return (
    <>
      <PageHeader label="The studio" title="A women-owned" accent="menswear studio" text={`Sobia Hamza Couture Studio sits on Gulgasht Avenue in Multan, dressing grooms and their families for every function of the wedding.`} />
      <section className="pb-24 lg:pb-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <Unveil className="aspect-[4/5] lg:col-span-5">
            <img src={images.rustSherwani} alt="Rust brocade sherwani with pearl mala and velvet shawl" className="h-full w-full object-cover" />
          </Unveil>
          <div className="lg:col-span-6 lg:col-start-7">
            <Label n="—">Our way</Label>
            <Rise><h2 className="mt-6 text-4xl leading-[1.08] sm:text-5xl">Rich fabric, careful work, <em className="text-wine">and a fit that’s yours</em></h2></Rise>
            <Rise delay={0.1}>
              <p className="mt-8 text-[16px] leading-relaxed text-ink/70">From velvet sherwanis with gold vines to waistcoats with floral embroidery and herringbone prince coats, each piece is chosen and finished with the occasion in mind. Outfits can be made to measure, and the studio helps put the whole look together: kullah, khussa, shawl and mala.</p>
              <p className="mt-6 font-script text-4xl text-gold">Sobia Hamza</p>
              <div className="mt-10 flex flex-wrap gap-7">
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="link-line text-ink">Instagram</a>
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" className="link-line text-ink">Facebook</a>
                <a href={contact.tiktok} target="_blank" rel="noopener noreferrer" className="link-line text-ink">TikTok</a>
              </div>
            </Rise>
          </div>
        </div>
      </section>
      <CloseLook />
      <Studio />
      <BookSection />
    </>
  )
}
