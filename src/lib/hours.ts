import { useEffect, useState } from 'react'
import { hours } from '../data/site'

export function pkNow() {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Karachi', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')), mins: Number(get('hour')) * 60 + Number(get('minute')) }
}
/** 660 -> "11:00 AM", 1410 -> "11:30 PM" */
export const fmt = (m: number) => {
  const h = Math.floor(m / 60), mm = m % 60
  return `${h % 12 || 12}${mm ? `:${String(mm).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`
}

export function getStatus() {
  const { day, mins } = pkNow()
  const t = hours.find((h) => h.day === day)!
  if (mins >= t.open[0] && mins < t.open[1]) {
    const left = t.open[1] - mins
    return { open: true, today: day, text: left <= 60 ? `Closing in ${left} min` : `Until ${fmt(t.open[1])}` }
  }
  if (mins < t.open[0]) return { open: false, today: day, text: `Opens at ${fmt(t.open[0])}` }
  const next = hours.find((h) => h.day === (day + 1) % 7)!
  return { open: false, today: day, text: `Opens tomorrow at ${fmt(next.open[0])}` }
}

export function useStatus() {
  const [s, setS] = useState(getStatus)
  useEffect(() => { const id = setInterval(() => setS(getStatus()), 30000); return () => clearInterval(id) }, [])
  return s
}
