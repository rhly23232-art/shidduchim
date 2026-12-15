import { cn } from '@/lib/utils'

/** Wax-seal avatar with initials. Decorative: the name always appears next to it. */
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
  const large = size >= 56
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
      {large && (
        <span className="pointer-events-none absolute inset-[9%] rounded-full border border-dashed border-gold-300/70" />
      )}
      <span className="relative">{text}</span>
    </span>
  )
}
