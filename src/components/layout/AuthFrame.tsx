import { ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { he } from '@/lib/strings.he'
import { LogoMark } from './Logo'

/** Shared frame of the signed-out screens: ink header, logo, card, and the data note. */
export function AuthFrame({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-background px-4 pb-10">
      <div aria-hidden className="surface-ink absolute inset-x-0 top-0 h-[300px] sm:h-[420px]">
        <svg
          viewBox="0 0 360 300"
          className="absolute left-1/2 top-10 h-[300px] w-[360px] -translate-x-1/2 text-white/15"
        >
          <circle
            cx="135"
            cy="150"
            r="125"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 6"
          />
          <circle
            cx="225"
            cy="150"
            r="125"
            fill="none"
            stroke="currentColor"
            strokeDasharray="3 6"
          />
        </svg>
      </div>
      <div className="relative mx-auto w-full max-w-[460px] pt-12 sm:pt-[84px]">
        <div className="mb-8 flex flex-col items-center text-center">
          <LogoMark className="size-14" />
          <h1 className="mt-4 text-display text-on-dark">{he.app.name}</h1>
          <p className="mt-1 text-body-lg text-on-dark-muted">{he.app.tagline}</p>
        </div>
        <div className="relative rounded-xl border border-border bg-card p-7 shadow-lg sm:p-8">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-[18px] border border-dashed border-gold-300"
          />
          {children}
        </div>
        {footer}
        <p className="mt-10 flex items-center justify-center gap-2 text-caption text-muted-foreground">
          <ShieldCheck className="size-4" aria-hidden />
          {he.auth.dataNote}
        </p>
      </div>
    </main>
  )
}
