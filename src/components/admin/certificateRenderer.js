/*
 * Draws the course certificate in the browser (canvas) on the blank template
 * public/certificate-template-blank.png — a copy of new-certifcate-tempalte.png
 * with the sample date and certificate number removed.
 *
 * Rendering happens here, not in Apps Script, because Google Slides can only
 * use Google Fonts and the student name is set in Fidelio ND.
 */

export const TEMPLATE_URL = '/certificate-template-blank.png'
const W = 2000
const H = 1414

/*
 * Fidelio ND is a licensed font (Neufville Digital): put the file in
 * public/fonts/ with one of these names. A copy installed on the admin's
 * computer also works.
 */
const NAME_FAMILY = 'Fidelio ND (certificate)'
const NAME_SOURCES = [
  'local("Fidelio ND")',
  'local("FidelioND")',
  'local("FidelioND-Regular")',
  'url("/fonts/FidelioND.woff2") format("woff2")',
  'url("/fonts/FidelioND.woff") format("woff")',
  'url("/fonts/FidelioND.otf") format("opentype")',
  'url("/fonts/FidelioND.ttf") format("truetype")',
].join(', ')
export const NAME_FONT_MISSING =
  'The Fidelio ND font was not found. Add the font file as public/fonts/FidelioND.woff2 (or .otf / .ttf) and redeploy before issuing certificates.'
const NAME_FALLBACK = 'Pinyon Script' // loaded by the admin pages; preview only
const SERIF = 'Playfair Display' // matches the template's lettering

/** Positions in pixels of the 2000 × 1414 template. */
const LAYOUT = {
  name: { cx: 1048, baseline: 768, maxPx: 124, minPx: 60, maxWidth: 1000 },
  nameRule: { y: 818, extra: 70 },
  date: { x: 426, baseline: 1143, px: 36, color: '#111111' },
  certNo: { x: 1527, baseline: 1396, px: 35, color: '#F4EFE6' },
}

let assetsPromise

/** Loads the template image and fonts once. Resolves to { template, nameFamily, nameFontMissing }. */
export function loadCertificateAssets() {
  assetsPromise ??= (async () => {
    const template = new Image()
    template.src = TEMPLATE_URL
    const imageReady = template.decode().catch(() => {
      throw new Error('Could not load the certificate template image.')
    })

    let nameFontMissing = false
    try {
      const face = new FontFace(NAME_FAMILY, NAME_SOURCES)
      await face.load()
      document.fonts.add(face)
    } catch {
      nameFontMissing = true
    }

    await Promise.all([
      imageReady,
      document.fonts.load(`700 40px "${SERIF}"`),
      nameFontMissing ? document.fonts.load(`80px "${NAME_FALLBACK}"`) : null,
    ])
    return { template, nameFamily: nameFontMissing ? NAME_FALLBACK : NAME_FAMILY, nameFontMissing }
  })()
  // Let a failed load (e.g. offline) be retried on the next call.
  assetsPromise.catch(() => {
    assetsPromise = undefined
  })
  return assetsPromise
}

/** Draws the certificate onto a canvas (resized to the template size). */
export function drawCertificate(canvas, assets, { studentName, certDate, certNo }) {
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  ctx.drawImage(assets.template, 0, 0, W, H)

  // ---- Student name, centred and shrunk to fit -------------------------------
  const name = String(studentName || '').replace(/\s+/g, ' ').trim()
  if (name) {
    const L = LAYOUT.name
    let px = L.maxPx
    const font = (size) => `${size}px "${assets.nameFamily}"`
    ctx.font = font(px)
    while (px > L.minPx && ctx.measureText(name).width > L.maxWidth) {
      px -= 2
      ctx.font = font(px)
    }
    const width = Math.min(ctx.measureText(name).width, L.maxWidth)

    const gold = ctx.createLinearGradient(L.cx - width / 2, 0, L.cx + width / 2, 0)
    gold.addColorStop(0, '#7d5310')
    gold.addColorStop(0.3, '#b07a1f')
    gold.addColorStop(0.5, '#c8912a')
    gold.addColorStop(0.7, '#a26f1a')
    gold.addColorStop(1, '#7d5310')
    ctx.fillStyle = gold
    ctx.textAlign = 'center'
    ctx.textBaseline = 'alphabetic'
    ctx.fillText(name, L.cx, L.baseline, L.maxWidth)

    // Thin gold rule under the name, fading out at both ends.
    const R = LAYOUT.nameRule
    const half = width / 2 + R.extra
    const rule = ctx.createLinearGradient(L.cx - half, 0, L.cx + half, 0)
    rule.addColorStop(0, 'rgba(200,145,42,0)')
    rule.addColorStop(0.2, 'rgba(200,145,42,0.9)')
    rule.addColorStop(0.8, 'rgba(200,145,42,0.9)')
    rule.addColorStop(1, 'rgba(200,145,42,0)')
    ctx.fillStyle = rule
    ctx.fillRect(L.cx - half, R.y, half * 2, 2.5)
  }

  // ---- Date of issue (bottom left) and certificate number (bottom right) -----
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  const D = LAYOUT.date
  ctx.font = `700 ${D.px}px "${SERIF}"`
  ctx.fillStyle = D.color
  ctx.fillText(`Date: ${certDate || ''}`, D.x, D.baseline)

  const N = LAYOUT.certNo
  ctx.font = `700 ${N.px}px "${SERIF}"`
  ctx.fillStyle = N.color
  ctx.fillText(certNo || '', N.x, N.baseline)
}

/** Renders the final certificate and returns it as base64 JPEG (no data: prefix). */
export async function renderCertificateJpeg(details) {
  const assets = await loadCertificateAssets()
  if (assets.nameFontMissing) throw new Error(NAME_FONT_MISSING)
  const canvas = document.createElement('canvas')
  drawCertificate(canvas, assets, details)
  return canvas.toDataURL('image/jpeg', 0.93).split(',')[1]
}

/**
 * Issues a certificate: asks the server for the next number (MH-CH-001, …),
 * draws the certificate with it and uploads it with the action. If another
 * admin took that number in the meantime, the server answers with the new
 * one and the certificate is redrawn.
 */
export async function issueCertificate(api, action, payload, studentName) {
  let { certNo, certDate } = await api('adminNextCertNo')
  for (let attempt = 0; ; attempt++) {
    const image = await renderCertificateJpeg({ studentName, certNo, certDate })
    try {
      return await api(action, { ...payload, certNo, certDate, image })
    } catch (err) {
      if (err.code !== 'certno' || attempt >= 2 || !err.data?.certNo) throw err
      ;({ certNo, certDate } = err.data)
    }
  }
}
