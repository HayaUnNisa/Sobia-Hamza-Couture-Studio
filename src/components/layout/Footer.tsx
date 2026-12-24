import { Link } from 'react-router-dom'
import { contact, nav } from '../../data/site'
import Facebook from '../ui/Facebook'
import OpenStatus from '../ui/OpenStatus'
import Wordmark from '../ui/Wordmark'

function Insta({ className = 'h-4 w-4' }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
}
function TikTok({ className = 'h-4 w-4' }: { className?: string }) {
  return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M16.6 3c.4 2.2 1.8 3.7 4 3.9v3.3c-1.5 0-2.8-.4-4-1.2v6.1c0 3.4-2.6 5.9-5.9 5.9S4.9 18.5 4.9 15.1c0-3.4 2.8-6 6.3-5.8v3.4c-1.6-.3-3 .8-3 2.4 0 1.4 1.1 2.5 2.5 2.5s2.6-1.1 2.6-2.6V3h3.3z" /></svg>
}

export default function Footer() {
  const socials = [
    { label: 'Instagram', href: contact.instagram, Icon: Insta },
    { label: 'Facebook', href: contact.facebook, Icon: Facebook },
    { label: 'TikTok', href: contact.tiktok, Icon: TikTok },
  ]
  return (
    <footer className="bg-ink text-ivory">
      <div className="container-site grid gap-12 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark tone="light" size="lg" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">Sherwanis, prince coats, waistcoats and wedding accessories for men, made to measure in {contact.area}.</p>
          <ul className="mt-8 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center border border-ivory/20 transition hover:border-gold-soft hover:text-gold-soft"><Icon /></a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label text-ivory/45">Studio</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/75">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-ivory">{n.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="label text-ivory/45">Find us</p>
          <address className="mt-5 not-italic text-sm leading-relaxed text-ivory/75">
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">{contact.address}</a>
            <br /><a href={`tel:${contact.phoneIntl}`} className="mt-3 inline-block font-serif text-xl text-ivory hover:text-gold-soft">{contact.phone}</a>
          </address>
          <OpenStatus tone="light" className="mt-5" />
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-2 py-6 text-[11px] text-ivory/45 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {contact.name}</p>
          <p>Sample website designed by <a href="https://desiglo.com" target="_blank" rel="noopener noreferrer" className="text-ivory/65 hover:text-ivory">Desiglo</a></p>
        </div>
      </div>
    </footer>
  )
}
