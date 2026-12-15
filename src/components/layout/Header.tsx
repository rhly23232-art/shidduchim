import { Menu, Plus, Search } from 'lucide-react'
import { useRef } from 'react'
import { Button } from '@/components/ui/button'
import { useMeasureVar } from '@/hooks/useMeasureVar'
import { he } from '@/lib/strings.he'
import { UserMenu } from './UserMenu'

interface Props {
  title: string
  onMenu: () => void
  menuOpen: boolean
  onSearch: () => void
  onAdd: () => void
}

export function Header({ title, onMenu, menuOpen, onSearch, onAdd }: Props) {
  const ref = useRef<HTMLElement>(null)
  useMeasureVar(ref, '--header-h')
  return (
    <header
      ref={ref}
      className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-sm"
    >
      <div className="flex h-[72px] items-center gap-2 px-3 sm:gap-3 sm:px-4 md:px-8">
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onMenu}
          aria-label={menuOpen ? he.nav.close : he.nav.open}
          aria-expanded={menuOpen}
          className="shrink-0 lg:hidden"
        >
          <Menu className="size-5" />
        </Button>
        <h1 className="min-w-0 truncate text-h2 text-foreground sm:text-h1">{title}</h1>
        <button
          type="button"
          onClick={onSearch}
          className="ms-auto flex h-11 items-center gap-2.5 rounded-md border border-input bg-card px-3.5 text-body text-muted-foreground shadow-field transition-colors duration-fast hover:border-input-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring max-md:size-11 max-md:justify-center max-md:px-0 md:w-72"
          aria-label={he.palette.title}
        >
          <Search className="size-4" aria-hidden />
          <span className="hidden flex-1 text-start md:inline">{he.nav.quickFind}</span>
          <kbd
            className="hidden rounded-[6px] border border-input bg-secondary px-1.5 py-0.5 font-sans text-tiny text-muted-foreground md:inline"
            dir="ltr"
          >
            Ctrl K
          </kbd>
        </button>
        <Button
          variant="primary"
          onClick={onAdd}
          className="max-sm:px-3"
          aria-label={he.header.addCandidate}
        >
          <Plus />
          <span className="max-sm:sr-only">{he.header.addCandidate}</span>
        </Button>
        <UserMenu />
      </div>
    </header>
  )
}
