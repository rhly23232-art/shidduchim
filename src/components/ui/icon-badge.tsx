import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * תג אייקון — rounded square with a line icon, for section titles, cards and empty states.
 * Ink (default, gold icon) or gold (ink icon). Sizes 56 (cards) and 32 (section titles).
 */
export function IconBadge({
  children,
  tone = 'ink',
  size = 56,
  className,
}: {
  children: ReactNode
  tone?: 'ink' | 'gold' | 'soft'
  size?: 32 | 56
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'grid shrink-0 place-items-center',
        size === 56
          ? 'size-14 rounded-[16px] [&_svg]:size-[27px] [&_svg]:stroke-[1.6]'
          : 'size-8 rounded-[10px] [&_svg]:size-[18px]',
        tone === 'ink' && 'border border-gold-400 bg-ink text-gold-300 shadow-btn',
        tone === 'gold' && 'bg-gold-chip text-ink-900 shadow-gold',
        tone === 'soft' && 'border border-gold-300 bg-accent text-gold-700',
        className,
      )}
    >
      {children}
    </span>
  )
}
