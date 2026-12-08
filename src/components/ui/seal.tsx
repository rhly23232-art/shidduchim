import { cn } from '@/lib/utils'

/**
 * חותמת — initials in a wax-seal circle instead of a picture (Figma component "חותמת").
 * Ink = בחור, wine = בחורה, gold = the matchmaker. Sizes 32 / 56 / 112 as in the design;
 * the two larger ones carry the inner dashed "seal ring".
 */
export function Seal({
  text,
  tone,
  size = 32,
  className,
}: {
  text: string
  tone: 'male' | 'female' | 'gold'
  size?: 32 | 40 | 56 | 112
  className?: string
}) {
  const ring = size >= 56
  return (
    <span
      aria-hidden
      className={cn(
        'relative inline-grid shrink-0 select-none place-items-center rounded-full border-gold-400 font-semibold leading-none text-gold-100 shadow-seal',
        tone === 'male' && 'bg-seal-male',
        tone === 'female' && 'bg-seal-female',
        tone === 'gold' && 'bg-seal-gold',
        size === 32 && 'size-8 border-[1.2px] text-[10px]',
        size === 40 && 'size-10 border-[1.5px] text-[12px]',
        size === 56 && 'size-14 border-[1.9px] text-[18px]',
        size === 112 && 'size-28 border-[3.7px] text-[36px]',
        className,
      )}
    >
      {ring && (
        <span
          className="pointer-events-none absolute inset-[9%] rounded-full border border-dashed border-gold-300/70"
        />
      )}
      <span className="relative">{text}</span>
    </span>
  )
}

/** "יוסף כהן" → "י.כ" (first letters of first and family name). */
export function initialsOf(first: string, last: string): string {
  const a = first.trim().charAt(0)
  const b = last.trim().charAt(0)
  return a && b ? `${a}.${b}` : a || b || '?'
}
