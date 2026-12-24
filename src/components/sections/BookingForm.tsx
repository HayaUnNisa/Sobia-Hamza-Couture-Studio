import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { contact, hours, pieces } from '../../data/site'
import { fmt, pkNow } from '../../lib/hours'
import { openWhatsApp } from '../../lib/whatsapp'

const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** Next 7 days with real hourly slots (Friday starts at 3 PM). Sends the request on WhatsApp. */
export default function BookingForm({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const days = useMemo(() => {
    const { day, mins } = pkNow()
    const base = new Date()
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(base.getTime() + i * 86400000)
      const wd = (day + i) % 7
      const h = hours.find((x) => x.day === wd)!
      const slots: number[] = []
      for (let m = h.open[0]; m <= h.open[1] - 60; m += 60) if (i > 0 || m > mins + 30) slots.push(m)
      return { key: i, label: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : dayNames[wd], date: `${d.getDate()} ${months[d.getMonth()]}`, slots }
    }).filter((d) => d.slots.length)
  }, [])
  const [dayKey, setDayKey] = useState(days[0]?.key ?? 0)
  const day = days.find((d) => d.key === dayKey) ?? days[0]
  const [slot, setSlot] = useState<number | null>(null)
  const [want, setWant] = useState<string[]>(['Sherwani'])
  const [f, setF] = useState({ name: '', phone: '', event: '' })
  const [err, setErr] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)
  const dark = tone === 'dark'
  const chip = (on: boolean) => `border px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors ${on ? (dark ? 'border-ivory bg-ivory text-ink' : 'border-ink bg-ink text-ivory') : dark ? 'border-ivory/25 text-ivory/80 hover:border-ivory/60' : 'border-ink/20 text-ink/75 hover:border-ink/60'}`

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const x: Record<string, string> = {}
    if (f.name.trim().length < 2) x.name = 'Please add your name.'
    if (!/^(\+?92|0)?3\d{9}$/.test(f.phone.replace(/[\s-]/g, ''))) x.phone = 'A mobile number like 03XX XXXXXXX.'
    if (slot === null) x.slot = 'Pick a time.'
    setErr(x)
    if (Object.keys(x).length) return
    openWhatsApp(`Assalam o Alaikum! I'd like to visit ${contact.name}.\n\nDay: ${day.label}, ${day.date}\nTime: ${fmt(slot!)}\nLooking for: ${want.join(', ')}\n${f.event ? `Event date: ${f.event}\n` : ''}Name: ${f.name}\nMobile: ${f.phone}`)
    setSent(true)
  }

  const field = dark ? 'field !border-ivory/30 !text-ivory placeholder:!text-ivory/35 focus:!border-gold-soft' : 'field'
  const lab = `label mb-3 block ${dark ? 'text-ivory/55' : 'text-ink/55'}`

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10">
          <p className="font-script text-4xl text-gold">Thank you</p>
          <p className={`mt-3 font-serif text-2xl ${dark ? 'text-ivory' : 'text-ink'}`}>Your request is ready in WhatsApp.</p>
          <p className={`mt-2 text-sm ${dark ? 'text-ivory/60' : 'text-ink/60'}`}>Press send and the studio will confirm your visit.</p>
          <button onClick={() => setSent(false)} className={`btn mt-8 ${dark ? 'btn-ghost-light' : 'btn-ghost'}`}>Book another</button>
        </motion.div>
      ) : (
        <motion.form key="f" onSubmit={submit} noValidate className="space-y-8">
          <div>
            <span className={lab}>Day</span>
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {days.map((d) => (
                <button type="button" key={d.key} onClick={() => { setDayKey(d.key); setSlot(null) }} className={`shrink-0 text-left ${chip(d.key === dayKey)} !px-4 !py-3`}>
                  <span className="block">{d.label}</span>
                  <span className="mt-0.5 block text-[11px] font-normal normal-case tracking-normal opacity-70">{d.date}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className={lab}>Time</span>
            <div className="flex flex-wrap gap-2">
              {day?.slots.map((m) => <button type="button" key={m} onClick={() => setSlot(m)} className={chip(slot === m)}>{fmt(m)}</button>)}
            </div>
            {err.slot && <p className="mt-2 text-xs text-wine-soft">{err.slot}</p>}
          </div>
          <div>
            <span className={lab}>Looking for</span>
            <div className="flex flex-wrap gap-2">
              {pieces.map((p) => {
                const on = want.includes(p)
                return <button type="button" key={p} onClick={() => setWant(on ? want.filter((x) => x !== p) : [...want, p])} className={chip(on)}>{p}</button>
              })}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            <label className="block"><span className={lab}>Name</span><input className={field} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} autoComplete="name" />{err.name && <span className="mt-1 block text-xs text-wine-soft">{err.name}</span>}</label>
            <label className="block"><span className={lab}>Mobile</span><input className={field} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} inputMode="tel" placeholder="03XX XXXXXXX" autoComplete="tel" />{err.phone && <span className="mt-1 block text-xs text-wine-soft">{err.phone}</span>}</label>
            <label className="block"><span className={lab}>Event date (optional)</span><input className={field} value={f.event} onChange={(e) => setF({ ...f, event: e.target.value })} placeholder="e.g. 14 February" /></label>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" className={`btn ${dark ? 'bg-ivory text-ink hover:bg-gold-soft' : 'btn-wine'}`}>Request visit on WhatsApp</button>
            <span className={`text-xs ${dark ? 'text-ivory/45' : 'text-ink/45'}`}>Nothing is stored on this site.</span>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
