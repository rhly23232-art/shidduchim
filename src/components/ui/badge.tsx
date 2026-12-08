import { cva, type VariantProps } from 'class-variance-authority'
import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/** Small status / category label. Color is never the only signal — badges always carry text. */
export const badgeVariants = cva(
  'inline-flex items-center gap-[5px] whitespace-nowrap rounded-full px-2.5 py-1 text-caption font-medium leading-[1.4]',
  {
    variants: {
      tone: {
        neutral: 'bg-secondary text-muted-foreground',
        accent: 'bg-accent text-accent-foreground',
        gold: 'bg-gold-chip text-ink-900',
        ink: 'bg-ink text-gold-100',
        male: 'bg-male-soft text-male',
        female: 'bg-female-soft text-female',
        info: 'bg-info-soft text-info',
        success: 'bg-success-soft text-success',
        warning: 'bg-warning-soft text-warning',
        destructive: 'bg-destructive-soft text-destructive',
      },
    },
    defaultVariants: { tone: 'neutral' },
  },
)

export function Badge({
  className,
  tone,
  ...props
}: HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ tone }), className)} {...props} />
}
