import { useEffect, useState } from 'react'
import { ErrorNote, Field, FormPage, SubmitButton } from '../forms/formKit'
import { submitToSheet } from '../forms/sheetForm'

/*
 * Shared admin sign-in for /admin/ and /admin/certificate/. The password is
 * checked by the Apps Script on every request (Script property ADMIN_PASS), so
 * nothing secret ships in this bundle. It is kept in sessionStorage only so a
 * page refresh — or moving between the admin pages — doesn't log the admin out.
 */

const PASS_KEY = 'mh-admin-pass'
const passStore = {
  get() {
    try {
      return sessionStorage.getItem(PASS_KEY) || ''
    } catch {
      return ''
    }
  },
  set(value) {
    try {
      if (value) sessionStorage.setItem(PASS_KEY, value)
      else sessionStorage.removeItem(PASS_KEY)
    } catch {
      /* storage blocked — the admin just logs in again after a refresh */
    }
  },
}

/**
 * Admin session. `loadAction` is called with the password to sign in; its
 * response becomes `data` (null while signed out).
 */
export function useAdminSession(loadAction) {
  const [password, setPassword] = useState(passStore.get)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loginError, setLoginError] = useState('')

  const logout = (message = '') => {
    passStore.set('')
    setPassword('')
    setData(null)
    setLoginError(message)
  }

  /** Every admin call goes through here; a wrong/expired password logs out. */
  const api = async (action, extra = {}, pass = password) => {
    try {
      return await submitToSheet(action, { password: pass, ...extra })
    } catch (err) {
      if (err.code === 'auth') logout(err.message)
      throw err
    }
  }

  const load = async (pass = password) => {
    setLoading(true)
    setLoginError('')
    try {
      const res = await api(loadAction, {}, pass)
      passStore.set(pass)
      setPassword(pass)
      setData(res)
      return true
    } catch (err) {
      if (err.code !== 'auth') setLoginError(err.message)
      return false
    } finally {
      setLoading(false)
    }
  }

  // Resume a session after a refresh.
  useEffect(() => {
    if (password) load(password)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return { data, setData, api, load, loading, loginError, logout: () => logout(), resuming: loading && !!password }
}

export function AdminLogin({ session, title = 'Academy dashboard', intro }) {
  const [value, setValue] = useState('')
  const { loading, loginError, load, resuming } = session

  const onSubmit = (e) => {
    e.preventDefault()
    if (!loading && value) load(value)
  }

  return (
    <FormPage eyebrow="Admin" title={title} intro={intro || 'Enter the admin password to manage students and certificates.'}>
      {resuming ? (
        <p className="text-sm text-muted">Signing you back in…</p>
      ) : (
        <form onSubmit={onSubmit} className="grid gap-5">
          <Field
            label="Password"
            name="password"
            type="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            required
            autoComplete="current-password"
            autoFocus
          />
          <ErrorNote message={loginError} />
          <SubmitButton sending={loading}>Sign in</SubmitButton>
        </form>
      )}
    </FormPage>
  )
}
