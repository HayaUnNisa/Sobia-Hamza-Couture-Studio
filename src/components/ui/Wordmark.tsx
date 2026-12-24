import { Link } from 'react-router-dom'

/** Type-only wordmark, set like the storefront sign: spaced serif capitals over a small tracked line. */
export default function Wordmark({ tone = 'dark', size = 'md', onClick }: { tone?: 'dark' | 'light'; size?: 'md' | 'lg'; onClick?: () => void }) {
  const c = tone === 'dark' ? 'text-ink' : 'text-ivory'
  return (
    <Link to="/" onClick={onClick} className={`inline-flex flex-col items-start leading-none ${c}`} aria-label="Sobia Hamza Couture Studio, home">
      <span className={`font-serif ${size === 'lg' ? 'text-3xl' : 'text-[21px]'} tracking-[0.16em]`}>SOBIA HAMZA</span>
      <span className={`mt-1.5 text-[9px] font-semibold uppercase tracking-[0.52em] ${tone === 'dark' ? 'text-ink/60' : 'text-ivory/60'}`}>Couture Studio</span>
    </Link>
  )
}
