import { useEffect, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { api } from '../lib/api'
import { PrimaryButton } from '../components/PrimaryButton'
import { Spinner } from '../components/Spinner'

/**
 * Login screen. Sign-in is the primary flow; the sign-up toggle appears only
 * while the backend allows signup (mirrored in the app_config table — the
 * backend rejects signups regardless once signup_enabled is unset). Signup is
 * gated by the two-person allowlist; no email verification is involved.
 */
export function LoginScreen() {
  const { user, reloadUser } = useApp()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)
  const [signupEnabled, setSignupEnabled] = useState(false)

  // Hidden by default (safe state while the flag loads); the toggle shows only
  // when the project explicitly allows signup.
  useEffect(() => {
    let cancelled = false
    void (async () => {
      const { data } = await api.getConfig('signup_enabled')
      if (!cancelled && data?.value === 'true') setSignupEnabled(true)
    })()
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (busy) return
    setBusy(true)
    setError(null)
    setNotice(null)
    try {
      if (mode === 'signin') {
        const { error: signInError } = await api.signInWithPassword(email, password)
        if (signInError) throw signInError
        await reloadUser()
      } else {
        const { data, error: signUpError } = await api.signUp(email, password)
        if (signUpError) throw signUpError
        if (data?.user) {
          await reloadUser()
        } else {
          setNotice('Account created. You can sign in now.')
          setMode('signin')
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Try again.')
    } finally {
      setBusy(false)
    }
  }

  // After a successful sign-in/up the auth state changes while this route is
  // still mounted — leave for the app as soon as a session exists.
  if (user) return <Navigate to="/" replace />

  return (
    <div className="mx-auto flex min-h-0 w-full max-w-[26rem] flex-1 flex-col justify-center px-8">
      <div className="mb-10 text-center">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-nl text-4xl font-bold text-white">
          NL
        </div>
        <h1 className="text-[28px] font-bold">Nederlands Flashcards</h1>
        <p className="mt-1 text-[15px] text-iosgray">
          {mode === 'signin' ? 'Sign in to continue' : 'Create your account'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[17px] outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-iosblue"
        />
        <input
          type="password"
          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          className="w-full rounded-2xl border-0 bg-white px-4 py-3.5 text-[17px] outline-none ring-1 ring-black/5 focus:ring-2 focus:ring-iosblue"
        />
        {error && (
          <p className="rounded-xl bg-iosred/10 px-4 py-2.5 text-[15px] text-iosred">{error}</p>
        )}
        {notice && (
          <p className="rounded-xl bg-iosblue/10 px-4 py-2.5 text-[15px] text-iosblue">{notice}</p>
        )}

        <PrimaryButton type="submit" disabled={busy || !email || !password}>
          {busy ? (
            <span className="inline-flex items-center justify-center gap-2">
              <Spinner className="h-5 w-5 border-2" /> Please wait…
            </span>
          ) : mode === 'signin' ? (
            'Sign in'
          ) : (
            'Sign up'
          )}
        </PrimaryButton>
      </form>

      {signupEnabled && (
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'signin' ? 'signup' : 'signin')
            setError(null)
            setNotice(null)
          }}
          className="mt-5 text-center text-[15px] text-iosblue"
        >
          {mode === 'signin' ? 'First time? Create an account' : 'Already have an account? Sign in'}
        </button>
      )}
    </div>
  )
}
