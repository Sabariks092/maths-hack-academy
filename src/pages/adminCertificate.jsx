import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import { AdminLogin, useAdminSession } from '../components/admin/adminSession'
import {
  NAME_FONT_MISSING,
  drawCertificate,
  issueCertificate,
  loadCertificateAssets,
} from '../components/admin/certificateRenderer'
import { ErrorNote, Field, FormPage, Honeypot, SubmitButton, SuccessPanel } from '../components/forms/formKit'
import { PHONE_PATTERN } from '../components/forms/sheetForm'

/*
 * /admin/certificate/ — the admin enters a student's details and the
 * certificate is issued straight away: emailed to the student/parent, with a
 * copy to the admin. Signing in here is the same as on /admin/.
 */

const initial = { studentName: '', parentName: '', email: '', mobile: '', website: '' }

function AdminCertificateApp() {
  const session = useAdminSession('adminNextCertNo')

  if (!session.data) {
    return (
      <AdminLogin
        session={session}
        title="Issue a certificate"
        intro="Enter the admin password to issue course certificates."
      />
    )
  }
  return <IssueCertificate session={session} />
}

function IssueCertificate({ session }) {
  const { api, data, setData, logout } = session
  const [values, setValues] = useState(initial)
  const [status, setStatus] = useState({ state: 'idle', message: '' })
  const [result, setResult] = useState(null)

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status.state === 'sending' || values.website) return
    const name = values.studentName.replace(/\s+/g, ' ').trim()
    const ok = window.confirm(
      `Issue certificate ${data.certNo} to ${name}?\n\n` +
        `It will be emailed to ${values.email.trim()} and a copy will be sent to the admin.`,
    )
    if (!ok) return

    setStatus({ state: 'sending', message: '' })
    try {
      const { website: _honeypot, ...details } = values
      const res = await issueCertificate(api, 'adminDirectIssue', details, name)
      setResult(res)
      setStatus({ state: 'success', message: res.message })
      setValues(initial)
      if (res.nextCertNo) setData((d) => ({ ...d, certNo: res.nextCertNo, certDate: res.certDate || d.certDate }))
    } catch (err) {
      setStatus({ state: 'error', message: err.message })
      // A number conflict or a failure after numbering: show the current next number.
      api('adminNextCertNo')
        .then((next) => setData((d) => ({ ...d, ...next })))
        .catch(() => {})
    }
  }

  const another = () => {
    setResult(null)
    setStatus({ state: 'idle', message: '' })
  }

  return (
    <FormPage
      eyebrow="Admin · Certificates"
      title="Issue a certificate"
      intro="Enter the student's details. The certificate is issued immediately: it is emailed to the student / parent, and a copy is sent to the admin."
    >
      <nav className="-mt-4 mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold">
        <a href="/admin/" className="text-teal underline-offset-2 hover:underline">
          ← Dashboard
        </a>
        <button type="button" onClick={logout} className="text-muted underline-offset-2 hover:text-ink hover:underline">
          Log out
        </button>
        <span className="ml-auto font-mono font-normal text-muted">Next number: {data.certNo}</span>
      </nav>

      {status.state === 'success' ? (
        <>
          <SuccessPanel title="Certificate issued!" message={status.message} actionLabel="Issue another" onAction={another} />
          {result?.certUrl && (
            <p className="mt-4 text-center text-sm">
              <a href={result.certUrl} target="_blank" rel="noreferrer" className="font-semibold text-teal underline-offset-2 hover:underline">
                Open {result.certNo} in Drive ↗
              </a>
            </p>
          )}
        </>
      ) : (
        <form onSubmit={onSubmit} className="relative grid gap-5">
          <Honeypot value={values.website} onChange={onChange} />
          <Field
            label="Student name"
            name="studentName"
            value={values.studentName}
            onChange={onChange}
            required
            autoComplete="off"
            maxLength={80}
            hint="Printed on the certificate exactly as typed — check the spelling."
          />
          <Field
            label="Parent name"
            name="parentName"
            value={values.parentName}
            onChange={onChange}
            autoComplete="off"
            maxLength={80}
          />
          <Field
            label="Student / parent email"
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            required
            autoComplete="off"
            placeholder="name@example.com"
            hint="The certificate is sent to this address."
          />
          <Field
            label="Student / parent mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            value={values.mobile}
            onChange={onChange}
            autoComplete="off"
            pattern={PHONE_PATTERN}
            title="Enter a valid 10-digit mobile number"
            placeholder="98765 43210"
          />

          <CertificatePreview studentName={values.studentName} certNo={data.certNo} certDate={data.certDate} />

          <ErrorNote message={status.state === 'error' ? status.message : ''} />
          <SubmitButton sending={status.state === 'sending'}>Issue &amp; email certificate</SubmitButton>
          {status.state === 'sending' && (
            <p className="-mt-2 text-center text-xs text-muted">Creating and emailing the certificate — about 15 seconds…</p>
          )}
        </form>
      )}
    </FormPage>
  )
}

/** Live preview of the certificate as it will be issued. */
function CertificatePreview({ studentName, certNo, certDate }) {
  const canvasRef = useRef(null)
  const [assets, setAssets] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let live = true
    loadCertificateAssets()
      .then((a) => live && setAssets(a))
      .catch((err) => live && setError(err.message))
    return () => {
      live = false
    }
  }, [])

  useEffect(() => {
    if (assets && canvasRef.current) {
      drawCertificate(canvasRef.current, assets, { studentName: studentName || 'Student Name', certNo, certDate })
    }
  }, [assets, studentName, certNo, certDate])

  return (
    <div>
      <p className="mb-1.5 block text-[0.78rem] font-semibold tracking-wide text-ink-soft">Preview</p>
      <div className="relative aspect-[2000/1414] w-full overflow-hidden border border-ink/10 bg-paper">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-label="Certificate preview" />
        {!assets && !error && <p className="absolute inset-0 grid place-items-center text-xs text-muted">Loading preview…</p>}
      </div>
      {error && <ErrorNote message={error} />}
      {assets?.nameFontMissing && (
        <p className="mt-2 border-l-2 border-gold bg-gold-soft/50 px-3 py-2 text-xs text-ink">
          {NAME_FONT_MISSING} The preview uses a stand-in script font.
        </p>
      )}
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AdminCertificateApp />
  </StrictMode>,
)
