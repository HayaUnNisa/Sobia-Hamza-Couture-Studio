import { useStatus } from '../../lib/hours'

export default function OpenStatus({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const s = useStatus()
  return (
    <span className={`inline-flex items-center gap-2.5 text-[12px] font-medium ${tone === 'dark' ? 'text-ink/70' : 'text-ivory/75'} ${className}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.open ? 'bg-emerald-600' : 'bg-wine-soft'}`} />
      <span className="uppercase tracking-[0.18em]">{s.open ? 'Studio open' : 'Studio closed'}</span>
      <span className="opacity-60">— {s.text}</span>
    </span>
  )
}
