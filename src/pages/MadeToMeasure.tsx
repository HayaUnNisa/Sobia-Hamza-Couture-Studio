import PageHeader from '../components/layout/PageHeader'
import BookSection from '../components/sections/BookSection'
import Occasions from '../components/sections/Occasions'
import Process from '../components/sections/Process'
import Accordion from '../components/ui/Accordion'
import { Label, Rise } from '../components/ui/Reveal'
import { faqs } from '../data/site'

export default function MadeToMeasure() {
  return (
    <>
      <PageHeader label="Made to measure" title="Your fabric," accent="your fit" text="Bring the date and an idea. Choose the fabric and embroidery, get measured, and come back for your fitting." />
      <Process />
      <Occasions />
      <section className="bg-ivory-100 py-24 lg:py-32">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Label n="—">Questions</Label>
            <Rise><h2 className="mt-6 text-4xl leading-[1.05] sm:text-5xl">Good <em className="text-wine">to know</em></h2></Rise>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><Accordion items={faqs} /></div>
        </div>
      </section>
      <BookSection />
    </>
  )
}
