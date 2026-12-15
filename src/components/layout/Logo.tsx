import { he } from '@/lib/strings.he'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" aria-hidden className={cn('size-11', className)}>
      <defs>
        <linearGradient id="logo-ink" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c3b66" />
          <stop offset="1" stopColor="#121a2f" />
        </linearGradient>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2c690" />
          <stop offset="1" stopColor="#b88a44" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="42" height="42" rx="11" fill="url(#logo-ink)" />
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        rx="11"
        fill="none"
        stroke="url(#logo-gold)"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="22" r="7.5" fill="none" strokeWidth="2.4" stroke="url(#logo-gold)" />
      <circle cx="26" cy="22" r="7.5" fill="none" strokeWidth="2.4" stroke="url(#logo-gold)" />
    </svg>
  )
}

export function Logo({
  subtitle = true,
  onDark = false,
}: {
  subtitle?: boolean
  onDark?: boolean
}) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark />
      <div>
        <p className={cn('text-h2 font-bold', onDark ? 'text-on-dark' : 'text-foreground')}>
          {he.app.name}
        </p>
        {subtitle && (
          <p
            className={cn('text-caption', onDark ? 'text-on-dark-muted' : 'text-muted-foreground')}
          >
            {he.app.tagline}
          </p>
        )}
      </div>
    </div>
  )
}
