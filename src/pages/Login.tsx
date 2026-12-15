import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { Database, FlaskConical, LogIn, Mail, UserPlus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { AuthFrame } from '@/components/layout/AuthFrame'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/lib/api/demoApi'
import { useAuth } from '@/lib/auth'
import { authApi, backendMode } from '@/lib/api'
import { he } from '@/lib/strings.he'
import { errorMessage } from '@/lib/utils'
import {
  forgotSchema,
  loginSchema,
  signupSchema,
  type ForgotValues,
  type LoginValues,
  type SignupValues,
} from '@/lib/validators'
import { safeRedirect } from '@/lib/safeRedirect'
import { peekLoginIntent, setLoginIntent } from '@/lib/recentAccounts'

type Mode = 'login' | 'signup' | 'forgot'

function LoginForm({
  onDone,
  onForgot,
  initialEmail,
}: {
  onDone: () => void
  onForgot: () => void
  initialEmail?: string
}) {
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
      {authApi.requestPasswordReset && (
        <p className="text-center">
          <Button variant="link" onClick={onForgot}>
            {he.auth.forgot}
          </Button>
        </p>
      )}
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

function ForgotForm({ initialEmail }: { initialEmail?: string }) {
  const [error, setError] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const form = useForm<ForgotValues>({
    resolver: zodResolver(forgotSchema),
    defaultValues: { email: initialEmail ?? '' },
  })
  const submit = form.handleSubmit(async (v) => {
    setError(null)
    try {
      await authApi.requestPasswordReset!(v.email)
      setSent(true)
    } catch (e) {
      setError(errorMessage(e))
    }
  })
  if (sent) return <Alert tone="success">{he.auth.forgotSent}</Alert>
  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <Field label={he.auth.email} error={form.formState.errors.email?.message} required>
        {(id, aria) => (
          <Input
            id={id}
            {...aria}
            type="email"
            dir="ltr"
            className="text-start"
            autoComplete="email"
            autoFocus
            {...form.register('email')}
          />
        )}
      </Field>
      {error && <Alert tone="destructive">{error}</Alert>}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        loading={form.formState.isSubmitting}
      >
        {!form.formState.isSubmitting && <Mail />}
        {he.auth.forgotSend}
      </Button>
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
    <AuthFrame
      footer={
        <p className="mt-6 text-center">
          <Button variant="link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
            {
              { login: he.auth.toSignup, signup: he.auth.toLogin, forgot: he.auth.backToLogin }[
                mode
              ]
            }
          </Button>
        </p>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <h2 className="text-dialog text-foreground">
            {
              {
                login: he.auth.loginTitle,
                signup: he.auth.signupTitle,
                forgot: he.auth.forgotTitle,
              }[mode]
            }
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
            {
              {
                login: he.auth.loginSubtitle,
                signup: he.auth.signupSubtitle,
                forgot: he.auth.forgotSubtitle,
              }[mode]
            }
          </p>
          {mode === 'login' ? (
            <LoginForm
              onDone={done}
              onForgot={() => setMode('forgot')}
              initialEmail={switchEmail}
            />
          ) : mode === 'forgot' ? (
            <ForgotForm initialEmail={switchEmail} />
          ) : (
            <SignupForm onDone={done} />
          )}
        </motion.div>
      </AnimatePresence>
    </AuthFrame>
  )
}
