import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2 } from 'lucide-react'
import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

/**
 * Button — the only clickable action component in the app.
 * Variants (Figma "כפתור"): primary = ראשי (one per area), outline = משני (default), gold = זהב,
 * ghost = שקוף, destructive = מחיקה, destructive-outline = מחיקה-מתאר, secondary, link.
 */
export const buttonVariants = cva(
  'inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap rounded-md text-button transition-[background-color,border-color,color,box-shadow,transform] duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        // ראשי — ink fill with depth
        primary:
          'bg-ink text-primary-foreground shadow-btn hover:brightness-[1.12] active:brightness-95',
        // משני — parchment with a hairline
        outline:
          'border border-input bg-card text-foreground shadow-sm hover:border-input-hover hover:bg-secondary',
        secondary: 'bg-secondary text-foreground hover:bg-secondary-hover',
        // זהב
        gold: 'bg-gold text-ink-900 shadow-gold hover:brightness-105 active:brightness-95',
        // שקוף
        ghost: 'text-muted-foreground hover:bg-secondary hover:text-foreground',
        // מחיקה
        destructive:
          'bg-danger text-primary-foreground shadow-danger hover:brightness-110 active:brightness-95',
        // מחיקה-מתאר
        'destructive-outline':
          'border border-destructive-line bg-card text-destructive hover:bg-destructive-soft',
        link: 'h-auto px-0 text-gold-700 underline-offset-4 hover:underline',
      },
      size: {
        sm: 'h-9 rounded-md px-3.5 text-body-sm',
        md: 'h-11 px-[18px] [&_svg]:size-[18px]',
        lg: 'h-12 px-6 text-body-lg [&_svg]:size-[18px]',
        icon: 'size-11',
        'icon-sm': 'size-9',
      },
    },
    defaultVariants: { variant: 'outline', size: 'md' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  /** Shows a spinner, keeps the width and blocks clicks. */
  loading?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, asChild = false, loading, disabled, type, children, ...props },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? 'button')}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={asChild ? undefined : disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {asChild ? (
          children
        ) : (
          <>
            {loading && <Loader2 className="animate-spin" aria-hidden />}
            {children}
          </>
        )}
      </Comp>
    )
  },
)
Button.displayName = 'Button'
