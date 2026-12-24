import { images } from './images'

/** Details from the studio's Google Maps listing and social pages. Edit here; used everywhere. */
export const contact = {
  name: 'Sobia Hamza Couture Studio',
  address: '235 B Block, Gulgasht Avenue, C Block, Multan',
  area: 'Gulgasht, Multan',
  phone: '0307-0650032',
  phoneIntl: '+923070650032',
  whatsapp: '923070650032',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('6FFF+HH Multan, Pakistan'),
  instagram: 'https://www.instagram.com/sobiahamza7/',
  facebook: 'https://www.facebook.com/Sobiahamza143/',
  tiktok: 'https://www.tiktok.com/@sobiahamzacouturestudio',
}

/** Opening hours in minutes from midnight (Pakistan time). day: 0 = Sunday. */
export const hours: { day: number; label: string; open: [number, number] }[] = [
  { day: 1, label: 'Monday', open: [660, 1410] },
  { day: 2, label: 'Tuesday', open: [660, 1380] },
  { day: 3, label: 'Wednesday', open: [660, 1380] },
  { day: 4, label: 'Thursday', open: [660, 1380] },
  { day: 5, label: 'Friday', open: [900, 1380] },
  { day: 6, label: 'Saturday', open: [660, 1380] },
  { day: 0, label: 'Sunday', open: [660, 1410] },
]

export const nav = [
  { label: 'Collection', to: '/collection' },
  { label: 'Made to Measure', to: '/made-to-measure' },
  { label: 'The Studio', to: '/studio' },
  { label: 'Visit', to: '/visit' },
]

export type Look = { id: string; name: string; note: string; image: string; tag: string; detail?: boolean }
/** Pieces seen in the studio's own photos. */
export const looks: Look[] = [
  { id: 'velvet', name: 'Velvet Sherwani', note: 'Deep maroon velvet, gold vine embroidery, embroidered hem and cuffs.', image: images.velvetSherwani, tag: 'Barat' },
  { id: 'rust', name: 'Brocade Sherwani', note: 'Rust brocade sherwani worn with a pearl mala and a velvet shawl.', image: images.rustSherwani, tag: 'Barat' },
  { id: 'open', name: 'Open Sherwani', note: 'Open-front velvet sherwani over a plain kurta, gold buttons.', image: images.openSherwani, tag: 'Walima' },
  { id: 'waistcoat', name: 'Embroidered Waistcoat', note: 'Black waistcoat with floral and paisley embroidery.', image: images.blackWaistcoat, tag: 'Mehndi' },
  { id: 'brocade', name: 'Red Damask', note: 'Damask brocade, black buttons, folded pocket square.', image: images.brocadeDetail, tag: 'Detail', detail: true },
  { id: 'prince', name: 'Prince Coats', note: 'Herringbone prince coats with a mandarin collar for winter events.', image: images.princeCoats, tag: 'Events' },
]

export const pieces = ['Sherwani', 'Prince coat', 'Waistcoat', 'Kurta', 'Kullah / turban', 'Khussa', 'Shawl', 'Mala']

/** How a custom outfit comes together at the studio. */
export const process = [
  { n: 'I', title: 'Visit the studio', text: 'Come to Gulgasht and tell us about the event, the date and the look you have in mind.' },
  { n: 'II', title: 'Choose fabric & design', text: 'Pick the fabric, colour and embroidery. Bring a picture if you have one.' },
  { n: 'III', title: 'Measurements', text: 'We take your measurements so the outfit is cut for you.' },
  { n: 'IV', title: 'Fitting & finishing', text: 'Try it on, we adjust, and add the kullah, khussa and shawl to complete the look.' },
]

export const occasions = [
  { name: 'Barat', text: 'Sherwanis with heavy embroidery, kullah and khussa.' },
  { name: 'Mehndi', text: 'Embroidered waistcoats and kurtas in brighter colours.' },
  { name: 'Walima', text: 'Open sherwanis and prince coats, lighter and refined.' },
  { name: 'Eid & events', text: 'Waistcoats and prince coats for dinners and family events.' },
]

export const faqs = [
  { q: 'Do you make custom outfits?', a: 'Yes. Outfits can be made to your measurements, with your choice of fabric and embroidery.' },
  { q: 'Is the studio for men only?', a: 'Yes, Sobia Hamza Couture Studio makes menswear: sherwanis, prince coats, waistcoats and wedding accessories.' },
  { q: 'How early should I come for a wedding outfit?', a: 'Message us on WhatsApp with your event date and we’ll tell you how much time your outfit needs.' },
  { q: 'What are the prices?', a: 'Prices depend on the fabric and embroidery. Visit the studio or send us a WhatsApp for details.' },
  { q: 'What are your timings?', a: 'Every day from 11 AM to 11 PM (until 11:30 PM on Sunday and Monday). On Friday we open at 3 PM.' },
]
