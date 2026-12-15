import { zodResolver } from '@hookform/resolvers/zod'
import { KeyRound } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { AuthFrame } from '@/components/layout/AuthFrame'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { authApi } from '@/lib/api'
import { useAuth } from '@/lib/auth'
import { he } from '@/lib/strings.he'
import { errorMessage } from '@/lib/utils'
import { newPasswordSchema, type NewPasswordValues } from '@/lib/validators'

/** Opened from the link in the reset mail: the link itself signs the user in. */
export default function ResetPasswordPage() {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const form = useForm<NewPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { password: '' },
  })
  const { errors, isSubmitting } = form.formState
  const submit = form.handleSubmit(async (v) => {
    setError(null)
    try {
      await authApi.updatePassword!(v.password)
      toast.success(he.auth.passwordSaved)
      navigate('/', { replace: true })
    } catch (e) {
      setError(errorMessage(e))
    }
  })
  return (
    <AuthFrame>
      <h2 className="mb-5 text-dialog text-foreground">{he.auth.newPasswordTitle}</h2>
      {loading ? (
        <p role="status" className="text-body text-muted-foreground">
          {he.common.loading}
        </p>
      ) : !user || !authApi.updatePassword ? (
        <div className="space-y-4">
          <Alert tone="warning">{he.auth.resetLinkInvalid}</Alert>
          <Button asChild variant="primary" size="lg" className="w-full">
            <Link to="/login">{he.auth.backToLogin}</Link>
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-4">
          <Field
            label={he.auth.newPassword}
            error={errors.password?.message}
            hint={he.validation.passwordMin}
            required
          >
            {(id, aria) => (
              <Input
                id={id}
                {...aria}
                type="password"
                dir="ltr"
                className="text-start"
                autoComplete="new-password"
                autoFocus
                {...form.register('password')}
              />
            )}
          </Field>
          {error && <Alert tone="destructive">{error}</Alert>}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full"
            loading={isSubmitting}
          >
            {!isSubmitting && <KeyRound />}
            {he.auth.savePassword}
          </Button>
        </form>
      )}
    </AuthFrame>
  )
}
