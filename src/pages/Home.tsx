import { ChevronLeft, Lightbulb, UserRound, Users } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconBadge } from '@/components/ui/icon-badge'
import { he } from '@/lib/strings.he'
import { cn } from '@/lib/utils'

/** Two dashed rings in the card's corner (the Figma "deco"). */
function Deco() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 260 200"
      className="pointer-events-none absolute -bottom-20 -left-16 h-[200px] w-[260px] text-dim/60"
    >
      <circle cx="105" cy="100" r="86" fill="none" stroke="currentColor" strokeDasharray="3 5" />
      <circle cx="160" cy="100" r="86" fill="none" stroke="currentColor" strokeDasharray="3 5" />
    </svg>
  )
}

function Enter() {
  return (
    <span className="flex items-center gap-1.5 text-button text-gold-700" aria-hidden>
      {he.home.enter}
      <ChevronLeft className="size-4 transition-transform duration-fast group-hover:-translate-x-1" />
    </span>
  )
}

function PoolCard({
  to,
  title,
  text,
  icon,
  band,
}: {
  to: string
  title: string
  text: string
  icon: ReactNode
  band: 'male' | 'female'
}) {
  return (
    <Link
      to={to}
      className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-border bg-card p-[30px] shadow-md transition-[box-shadow,transform] duration-base ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      {/* band — ink (בחורים) or wine (בחורות) running into gold */}
      <span
        aria-hidden
        className={cn(
          'absolute inset-x-0 top-0 h-1.5 bg-gradient-to-l to-gold-500',
          band === 'male' ? 'from-ink-600' : 'from-female',
        )}
      />
      <Deco />
      <IconBadge>{icon}</IconBadge>
      <span className="relative flex flex-col gap-2">
        <span className="text-hero text-foreground">{title}</span>
        <span className="text-body-lg text-muted-foreground">{text}</span>
      </span>
      <span className="relative">
        <Enter />
      </span>
    </Link>
  )
}

/** Main screen: בחורים (right) · בחורות (left), and the gold רעיונות card below. */
export default function HomePage() {
  return (
    <main id="main" className="mx-auto w-full max-w-[1024px] px-4 pb-16 pt-8 md:px-8">
      <nav aria-label={he.home.title} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <PoolCard
          to="/candidates?tab=male"
          title={he.nav.males}
          text={he.home.malesText}
          icon={<UserRound />}
          band="male"
        />
        <PoolCard
          to="/candidates?tab=female"
          title={he.nav.females}
          text={he.home.femalesText}
          icon={<Users />}
          band="female"
        />
        <Link
          to="/ideas"
          className="group relative flex items-center gap-[18px] rounded-xl border border-gold-300 bg-gradient-to-b from-[#fbf2dd] to-[#f2e3bf] px-[26px] py-[22px] shadow-md transition-[box-shadow,transform] duration-base ease-out hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:col-span-2"
        >
          {/* stitch */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-[16px] border border-dashed border-gold-500"
          />
          <IconBadge tone="gold">
            <Lightbulb />
          </IconBadge>
          <span className="relative flex min-w-0 flex-1 flex-col gap-1">
            <span className="text-dialog text-foreground">{he.nav.ideas}</span>
            <span className="text-body-lg text-muted-foreground">{he.home.ideasText}</span>
          </span>
          <span className="relative">
            <Enter />
          </span>
        </Link>
      </nav>
    </main>
  )
}
