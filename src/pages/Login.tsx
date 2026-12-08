import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { Database, FlaskConical, LogIn, ShieldCheck, UserPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { LogoMark } from '@/components/layout/Logo'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/lib/api/demoApi'
import { useAuth } from '@/lib/auth'
import { authApi, backendMode } from '@/lib/api'
import { he } from '@/lib/strings.he'
import { errorMessage } from '@/lib/utils'
import { loginSchema, signupSchema, type LoginValues, type SignupValues } from '@/lib/validators'
import { safeRedirect } from '@/lib/safeRedirect'
import { peekLoginIntent, setLoginIntent } from '@/lib/recentAccounts'

type Mode = 'login' | 'signup'

function LoginForm({ onDone, initialEmail }: { onDone: () => void; initialEmail?: string }) {
  const { signIn } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: initialEmail ?? '', password: '' },
  })
  const submit = form.handleSubmit(async (v) => {
    setError(null)
    try {
      await signIn(v.email, v.password)
      onDone()
    } catch (e) {
      setError(errorMessage(e))
    }
  })
  const demo = async () => {
    setError(null)
    form.setValue('email', DEMO_EMAIL)
    form.setValue('password', DEMO_PASSWORD)
    await submit()
  }
  const { errors, isSubmitting } = form.formState
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label={he.auth.email} error={errors.email?.message} required>
        {(id, aria) => (
          <Input
            id={id}
            {...aria}
            type="email"
            dir="ltr"
            className="text-start"
            autoComplete="email"
            autoFocus={!initialEmail}
            {...form.register('email')}
          />
        )}
      </Field>
      <Field label={he.auth.password} error={errors.password?.message} required>
        {(id, aria) => (
          <Input
            id={id}
            {...aria}
            type="password"
            dir="ltr"
            className="text-start"
            autoComplete="current-password"
            autoFocus={!!initialEmail}
            {...form.register('password')}
          />
        )}
      </Field>
      {error && <Alert tone="destructive">{error}</Alert>}
      <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting}>
        {!isSubmitting && <LogIn />}
        {he.auth.login}
      </Button>
      {backendMode() === 'demo' && (
        <>
          <div className="flex items-center gap-3 text-caption text-muted-foreground" aria-hidden>
            <span className="h-px flex-1 bg-border" />
            {he.auth.or}
            <span className="h-px flex-1 bg-border" />
          </div>
          <Button size="lg" className="w-full" onClick={() => void demo()} disabled={isSubmitting}>
            <FlaskConical />
            {he.auth.demoLogin}
          </Button>
          <p className="text-center text-caption text-muted-foreground">{he.auth.demoHint}</p>
        </>
      )}
    </form>
  )
}

function SignupForm({ onDone }: { onDone: () => void }) {
  const { signUp } = useAuth()
  const [error, setError] = useState<string | null>(null)
  const [pendingConfirm, setPendingConfirm] = useState(false)
  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  })
  const submit = form.handleSubmit(async (v) => {
    setError(null)
    try {
      const res = await signUp(v.email, v.password, v.fullName)
      if (res.signedIn) {
        toast.success(he.auth.signupSuccess)
        onDone()
      } else setPendingConfirm(true)
    } catch (e) {
      setError(errorMessage(e))
    }
  })
  const { errors, isSubmitting } = form.formState
  if (pendingConfirm) {
    return <Alert tone="success">{he.auth.checkEmail}</Alert>
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label={he.auth.fullName} error={errors.fullName?.message} required>
        {(id, aria) => (
          <Input id={id} {...aria} autoComplete="name" autoFocus {...form.register('fullName')} />
        )}
      </Field>
      <Field label={he.auth.email} error={errors.email?.message} required>
        {(id, aria) => (
          <Input
            id={id}
            {...aria}
            type="email"
            dir="ltr"
            className="text-start"
            autoComplete="email"
            {...form.register('email')}
          />
        )}
      </Field>
      <Field
        label={he.auth.password}
        error={errors.password?.message}
        required
        hint={he.validation.passwordMin}
      >
        {(id, aria) => (
          <Input
            id={id}
            {...aria}
            type="password"
            dir="ltr"
            className="text-start"
            autoComplete="new-password"
            {...form.register('password')}
          />
        )}
      </Field>
      {error && <Alert tone="destructive">{error}</Alert>}
      <Button type="submit" variant="primary" size="lg" className="w-full" loading={isSubmitting}>
        {!isSubmitting && <UserPlus />}
        {he.auth.signup}
      </Button>
    </form>
  )
}

export default function LoginPage() {
  const { user, loading } = useAuth()
  const location = useLocation()
  const routeState = location.state as { from?: string } | null
  // "switch account" → open on that account (or on sign-up)
  const [intent] = useState(peekLoginIntent)
  useEffect(() => setLoginIntent(null), [])
  const [mode, setMode] = useState<Mode>(intent?.signup ? 'signup' : 'login')
  const [firstVisit, setFirstVisit] = useState(false)
  // Database mode, first visit: no account yet → open on "create account".
  useEffect(() => {
    if (backendMode() !== 'host' || !authApi.hasAccounts) return
    void authApi.hasAccounts().then((has) => {
      if (!has) {
        setFirstVisit(true)
        setMode('signup')
      }
    })
  }, [])
  const navigate = useNavigate()
  const from = safeRedirect(routeState?.from)
  const switchEmail = intent?.email

  if (!loading && user) return <Navigate to={from} replace />
  const done = () => navigate(from, { replace: true })

  return (
    <main className="relative min-h-[100dvh] overflow-hidden bg-background px-4 pb-10">
      {/* רקע גיבור — ink hero with waves, two dashed rings behind the logo */}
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
          {/* stitch */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-1.5 rounded-[18px] border border-dashed border-gold-300"
          />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              <h2 className="text-dialog text-foreground">
                {mode === 'login' ? he.auth.loginTitle : he.auth.signupTitle}
              </h2>
              {backendMode() === 'host' && (
                <Alert
                  tone="info"
                  className="mt-3"
                  icon={<Database className="mt-0.5 size-4 shrink-0" aria-hidden />}
                >
                  {firstVisit ? he.hostDb.firstAccount : he.hostDb.loginNote}
                </Alert>
              )}
              <p className="mb-6 mt-1 text-body text-muted-foreground">
                {mode === 'login' ? he.auth.loginSubtitle : he.auth.signupSubtitle}
              </p>
              {mode === 'login' ? (
                <LoginForm onDone={done} initialEmail={switchEmail} />
              ) : (
                <SignupForm onDone={done} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-6 text-center">
          <Button variant="link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
            {mode === 'login' ? he.auth.toSignup : he.auth.toLogin}
          </Button>
        </p>
        <p className="mt-10 flex items-center justify-center gap-2 text-caption text-muted-foreground">
          <ShieldCheck className="size-4" aria-hidden />
          {he.auth.dataNote}
        </p>
      </div>
    </main>
  )
}
