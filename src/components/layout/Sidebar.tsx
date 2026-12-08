import {
  ArchiveRestore,
  FileStack,
  FileText,
  FileUp,
  House,
  Lightbulb,
  Search,
  UserRound,
  Users,
  UsersRound,
} from 'lucide-react'
import { useMemo, useState, type ReactNode } from 'react'
import { NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { useLastBackup } from '@/features/history/backup'
import { useAppActions } from '@/features/workspace/appActions'
import { dropClasses, useGenderDropTarget } from '@/features/candidates/moveGender'
import type { Gender } from '@/lib/types'
import { useCandidateIndex } from '@/hooks/useWorkspace'
import { he } from '@/lib/strings.he'
import { cn, fullName, hebrewCollator, normalizeSearch } from '@/lib/utils'
import { Tooltip } from '@/components/ui/tooltip'
import { Logo, LogoMark } from './Logo'

const STATUS_DOT = {
  active: 'bg-online',
  in_process: 'bg-warning-dot',
  engaged: 'bg-gold-400',
  paused: 'bg-on-dark-muted',
} as const

/** A sidebar item that also accepts a dragged candidate of the other gender. */
function GenderDrop({ gender, children }: { gender: Gender; children: ReactNode }) {
  const { props, state } = useGenderDropTarget(gender)
  return (
    <div
      {...props}
      className={cn(
        'rounded-md transition-[background-color,box-shadow,transform,outline-color] duration-base',
        dropClasses[state],
      )}
    >
      {children}
    </div>
  )
}

function NavItem({
  to,
  icon,
  label,
  end,
  active,
  onNavigate,
  collapsed,
  hint,
}: {
  /** small reminder dot + text (e.g. backup due) */
  hint?: string
  collapsed?: boolean
  to: string
  icon: ReactNode
  label: string
  end?: boolean
  active?: boolean
  onNavigate?: () => void
}) {
  const link = (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      aria-label={collapsed ? (hint ? `${label} — ${hint}` : label) : undefined}
      aria-current={active === undefined ? undefined : active ? 'page' : false}
      className={({ isActive }) => {
        const on = active ?? isActive
        return cn(
          'group relative flex h-11 items-center gap-3 rounded-md text-body transition-[background-color,color,box-shadow] duration-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900',
          collapsed ? 'justify-center px-0' : 'px-3.5',
          on
            ? 'bg-nav-active font-semibold text-foreground shadow-nav'
            : 'text-nav hover:bg-white/[0.06] hover:text-on-dark',
        )
      }}
    >
      {({ isActive }) => {
        const on = active ?? isActive
        return (
          <>
            <span
              className={cn('[&_svg]:size-5', on ? 'text-gold-600' : 'text-nav')}
              aria-hidden
            >
              {icon}
            </span>
            {!collapsed && <span className="flex-1 truncate">{label}</span>}
            {hint && (
              <>
                <span
                  className={cn(
                    'size-2 shrink-0 rounded-full bg-warning-dot',
                    collapsed && 'absolute end-2 top-2',
                  )}
                  aria-hidden
                />
                <span className="sr-only">{` — ${hint}`}</span>
              </>
            )}
          </>
        )
      }}
    </NavLink>
  )
  return collapsed ? (
    <Tooltip content={label} side="left">
      {link}
    </Tooltip>
  ) : (
    link
  )
}

function SectionLabel({ collapsed, children }: { collapsed: boolean; children: string }) {
  return collapsed ? (
    <div className="mx-2 mb-2 h-px bg-white/10" aria-hidden />
  ) : (
    <p className="px-3.5 pb-1.5 text-caption font-medium text-on-dark-muted">{children}</p>
  )
}

export function Sidebar({
  onNavigate,
  collapsed = false,
}: {
  onNavigate?: () => void
  collapsed?: boolean
}) {
  const { rows } = useCandidateIndex()
  const actions = useAppActions()
  const location = useLocation()
  const [params] = useSearchParams()
  const [q, setQ] = useState('')
  const last = useLastBackup()
  const backupDue = rows.length > 0 && (!last || Date.now() - last.getTime() > 7 * 86_400_000)

  const list = useMemo(() => {
    const terms = normalizeSearch(q).split(' ').filter(Boolean)
    return rows
      .filter((r) => {
        if (!terms.length) return true
        const h = normalizeSearch(`${fullName(r)} ${r.city ?? ''}`)
        return terms.every((t) => h.includes(t))
      })
      .sort((a, b) => hebrewCollator.compare(fullName(a), fullName(b)))
  }, [rows, q])
  const shown = list.slice(0, 300)
  const onCandidates = location.pathname === '/candidates'
  const tabParam = params.get('tab')
  const tab = tabParam === 'female' || tabParam === 'all' ? tabParam : 'male'

  return (
    <nav
      aria-label={he.nav.main}
      className="surface-ink flex h-full flex-col text-on-dark"
    >
      <div
        className={cn(
          'flex h-[88px] shrink-0 items-center',
          collapsed ? 'justify-center px-2' : 'px-5',
        )}
      >
        {collapsed ? <LogoMark className="size-10" /> : <Logo onDark />}
      </div>
      <div className={cn('space-y-5 pt-1', collapsed ? 'px-3' : 'px-5')}>
        <NavItem
          to="/"
          end
          icon={<House />}
          label={he.nav.home}
          onNavigate={onNavigate}
          collapsed={collapsed}
        />
        <div>
          <SectionLabel collapsed={collapsed}>{he.nav.sectionPool}</SectionLabel>
          <div className="space-y-1">
            <GenderDrop gender="male">
              <NavItem
                to="/candidates?tab=male"
                icon={<UserRound />}
                label={he.nav.males}
                active={onCandidates && tab === 'male'}
                onNavigate={onNavigate}
                collapsed={collapsed}
              />
            </GenderDrop>
            <GenderDrop gender="female">
              <NavItem
                to="/candidates?tab=female"
                icon={<Users />}
                label={he.nav.females}
                active={onCandidates && tab === 'female'}
                onNavigate={onNavigate}
                collapsed={collapsed}
              />
            </GenderDrop>
            <NavItem
              to="/candidates?tab=all"
              icon={<UsersRound />}
              label={he.tabs.allTitle}
              active={onCandidates && tab === 'all'}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
          </div>
        </div>
        <div>
          <SectionLabel collapsed={collapsed}>{he.nav.sectionWork}</SectionLabel>
          <NavItem
            to="/ideas"
            icon={<Lightbulb />}
            label={he.nav.ideas}
            onNavigate={onNavigate}
            collapsed={collapsed}
          />
        </div>
        <div>
          <SectionLabel collapsed={collapsed}>{he.nav.sectionDocs}</SectionLabel>
          <div className="space-y-1">
            <NavItem
              to="/documents"
              icon={<FileText />}
              label={he.nav.documents}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
            <NavItem
              to="/resume-table"
              icon={<FileStack />}
              label={he.nav.resumeTable}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
            <NavItem
              to="/import"
              icon={<FileUp />}
              label={he.nav.import}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
            <NavItem
              to="/backup"
              icon={<ArchiveRestore />}
              label={he.nav.backup}
              hint={backupDue ? he.nav.backupDue : undefined}
              onNavigate={onNavigate}
              collapsed={collapsed}
            />
          </div>
        </div>
      </div>

      {/* All candidates — quick access list (hidden in the icon rail) */}
      {!collapsed && (
        <div className="mx-5 mt-6 flex min-h-0 flex-1 flex-col border-t border-white/10 pt-4">
          <p className="px-3.5 pb-2 text-caption font-medium text-on-dark-muted">
            {he.nav.candidates}
          </p>
          <div className="relative pb-2">
            <Search
              className="pointer-events-none absolute start-3.5 top-3 size-4 text-nav"
              aria-hidden
            />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={he.nav.quickFind}
              aria-label={he.nav.quickFind}
              className="h-10 w-full rounded-md border border-white/15 bg-white/[0.04] pe-2 ps-9 text-body-sm text-on-dark placeholder:text-on-dark-muted transition-colors duration-fast hover:border-white/25 focus-visible:border-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/30 focus-visible:ring-offset-0"
            />
          </div>
          <ul className="scroll-thin -mx-1 min-h-0 flex-1 overflow-y-auto overscroll-contain px-1 pb-3">
            {shown.map((r) => (
              <li key={r.id}>
                <button
                  type="button"
                  onClick={() => {
                    actions.openCandidate(r.id)
                    onNavigate?.()
                  }}
                  className="flex w-full items-center gap-3 rounded-md px-3.5 py-2 text-start transition-colors duration-fast hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
                >
                  <span
                    className={cn('size-2 shrink-0 rounded-full', STATUS_DOT[r.status])}
                    aria-hidden
                  />
                  <span className="min-w-0 flex-1 truncate text-body text-on-dark">
                    {fullName(r)}
                    <span className="sr-only"> — {he.status[r.status]}</span>
                  </span>
                  <span className="tabular shrink-0 text-caption text-on-dark-muted">
                    {r.gender === 'male' ? 'בחור' : 'בחורה'}
                    {r.age !== null ? ` · ${r.age}` : ''}
                  </span>
                </button>
              </li>
            ))}
            {list.length === 0 && (
              <li className="px-3.5 py-3 text-body-sm text-on-dark-muted">
                {he.filters.noOptions}
              </li>
            )}
            {list.length > shown.length && (
              <li className="px-3.5 py-2 text-caption text-on-dark-muted">
                {he.filters.results(shown.length, list.length)}
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  )
}
