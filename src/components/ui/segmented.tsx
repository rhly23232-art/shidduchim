import { useRef, type DOMAttributes, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'

export interface SegmentedItem<T extends string> {
  value: T
  label: string
  id?: string
  /** For role="tab": id of the panel this tab controls. */
  controls?: string
}

/**
 * Segmented control. `role="tablist"` for view switching (WAI-ARIA tabs),
 * `role="radiogroup"` for picking a value in a form. Roving tabindex, RTL-aware arrows.
 */
export function Segmented<T extends string>({
  items,
  value,
  onChange,
  label,
  role = 'tablist',
  size = 'md',
  className,
  itemProps,
}: {
  items: SegmentedItem<T>[]
  value: T
  onChange: (v: T) => void
  label: string
  role?: 'tablist' | 'radiogroup'
  size?: 'sm' | 'md'
  className?: string
  /** Extra handlers / classes per item (e.g. drop targets). */
  itemProps?: (v: T) => DOMAttributes<HTMLButtonElement> & { className?: string }
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onKeyDown = (e: KeyboardEvent) => {
    const idx = items.findIndex((i) => i.value === value)
    let next: number | null = null
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl'
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight'
    const back = rtl ? 'ArrowRight' : 'ArrowLeft'
    if (e.key === fwd || e.key === 'ArrowDown') next = (idx + 1) % items.length
    else if (e.key === back || e.key === 'ArrowUp') next = (idx - 1 + items.length) % items.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = items.length - 1
    if (next === null) return
    e.preventDefault()
    onChange(items[next]!.value)
    const buttons = ref.current?.querySelectorAll<HTMLButtonElement>('[data-seg]')
    requestAnimationFrame(() => buttons?.[next!]?.focus())
  }
  const itemRole = role === 'tablist' ? 'tab' : 'radio'
  return (
    <div
      ref={ref}
      role={role}
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn(
        'inline-flex gap-1 rounded-md border border-border bg-secondary-hover/60 p-1 shadow-field',
        className,
      )}
    >
      {items.map((item) => {
        const on = item.value === value
        const { className: extraClass, ...extra } = itemProps?.(item.value) ?? {}
        return (
          <button
            {...extra}
            key={item.value}
            id={item.id}
            data-seg
            type="button"
            role={itemRole}
            aria-selected={role === 'tablist' ? on : undefined}
            aria-checked={role === 'radiogroup' ? on : undefined}
            aria-controls={item.controls}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(item.value)}
            className={cn(
              'inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-sm font-medium transition-[background-color,color,box-shadow] duration-fast ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              size === 'sm' ? 'h-8 px-3 text-body-sm' : 'h-9 px-4 text-body',
              on
                ? 'bg-card font-semibold text-foreground shadow-[0_1px_2px_rgb(18_26_46/0.08),0_4px_10px_rgb(18_26_46/0.06)]'
                : 'text-muted-foreground hover:text-foreground',
              extraClass,
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
