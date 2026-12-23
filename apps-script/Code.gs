/**
 * ============================================================================
 *  MATH HACKS ACADEMY — Registration + Course Certificate backend
 *  Google Apps Script (bound to a Google Sheet), deployed as a Web App.
 * ============================================================================
 *
 *  WHAT IT DOES
 *  ------------
 *  1. action "register"    → saves the registration in the "Registrations" tab.
 *  2. action "certificate" → the student REQUESTS a certificate. It is checked
 *                            against "Registrations" (email + mobile + student
 *                            name must all match), marked "Requested", logged in
 *                            the "Certificates" tab, and the admin is emailed.
 *                            Nothing is sent to the student yet.
 *  3. Admin page (/admin/, password protected) → lists all students, lets the
 *     admin create trainers, assign a trainer + mode of training, and
 *     ISSUE or REJECT each certificate request. On "Issue" the certificate is
 *     emailed to the student's registered email address.
 *  4. Admin certificate page (/admin/certificate/, password protected) → the
 *     admin types a student's details and the certificate is issued at once:
 *     emailed to the student/parent, with a copy to CONFIG.ADMIN_EMAIL.
 *
 *  CERTIFICATES
 *  ------------
 *  The certificate image (name in Fidelio MN, date, number on the template
 *  public/certificate-template-blank.png) is drawn in the admin's browser and
 *  uploaded here; this script saves it to Drive and emails it. Every new
 *  certificate gets the next number MH-VM-0001, MH-VM-0002, … (Script property
 *  CERT_SEQ holds the last number used; don't edit it by hand).
 *
 *  ONE-TIME SETUP
 *  --------------
 *  1. Create a new Google Sheet → Extensions → Apps Script.
 *     Replace the default Code.gs content with this file.
 *  2. ADMIN PASSWORD: Project Settings (gear icon) → Script properties →
 *     Add script property:  Property = ADMIN_PASS   Value = <your password>.
 *     The admin pages send the typed password; it is checked HERE, so it is
 *     never stored in the website's code.
 *  3. Set CONFIG.ADMIN_EMAIL (and optionally CONFIG.CERT_FOLDER_ID).
 *  4. Select the function "setup" in the toolbar and click Run. Approve the
 *     permissions. This creates the tabs with headers + the Drive folder, and
 *     adds new columns to existing tabs.
 *  5. Deploy → New deployment → type "Web app"
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Copy the Web app URL (ends with /exec) into the website's .env file:
 *       VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 *     then rebuild the website.
 *  6. Whenever you edit this script later: Deploy → Manage deployments →
 *     Edit (pencil) → Version: "New version" → Deploy (the URL stays the same).
 * ============================================================================
 */

const CONFIG = {
  ADMIN_EMAIL: 'mathvmhacks@gmail.com', // ← who gets notified (comma-separate for several)
  ACADEMY_NAME: 'Math Hacks Academy',
  NOTIFY_ADMIN_ON_REGISTRATION: false, // set true to also get an email for each registration
  ADMIN_PAGE_URL: 'https://maths-hack-academy.vercel.app/admin/', // linked in the "new request" email

  REGISTRATION_SHEET: 'Registrations',
  CERTIFICATE_SHEET: 'Certificates',
  TRAINER_SHEET: 'Trainers',

  // Choices for the "Mode of Training" column on the admin page.
  TRAINING_MODES: ['Online', 'Offline', 'Hybrid'],

  CERT_FOLDER_ID: '18rUd4iHIpwKwdXlF5GZkqqIeT1y7r-Vj', //    optional; if empty a "Math Hacks Certificates" folder is created
  CERT_FOLDER_NAME: 'Math Hacks Certificates',

  // Certificate numbers: MH-VM-0001, MH-VM-0002, …
  CERT_NO_PREFIX: 'MH-VM-',
  CERT_NO_DIGITS: 4,
  MAX_CERT_IMAGE_BYTES: 8 * 1024 * 1024,

  TIMEZONE: 'Asia/Kolkata',
  DATE_FORMAT: 'dd MMMM yyyy', // e.g. 02 November 2026

  ADMIN_MAX_FAILED_LOGINS: 10, // wrong passwords allowed per 15 minutes before admin login pauses
};

const REG_HEADERS = [
  'Timestamp', 'Registration ID', 'Student Name', 'Parent Name',
  'Mobile', 'Email', 'Student DOB', 'Message',
  'Trainer', 'Mode of Training',
  'Certificate', 'Certificate URL', 'Certificate Issue Date', 'Certificate File ID',
  'Certificate No',
];
/** Column positions (0-based) in the Registrations tab. */
const RC = {
  TS: 0, ID: 1, NAME: 2, PARENT: 3, MOBILE: 4, EMAIL: 5, DOB: 6, MSG: 7,
  TRAINER: 8, MODE: 9, CERT: 10, CERT_URL: 11, CERT_DATE: 12, CERT_FILE: 13, CERT_NO: 14,
};
const CERT_STATUS = {
  NONE: 'Not requested',
  REQUESTED: 'Requested',
  ISSUED: 'Issued',
  REJECTED: 'Rejected',
};

/** Request log (one row per request; the Registrations tab holds the current state). */
const CERT_HEADERS = [
  'Timestamp', 'Request ID', 'Student Name', 'Email', 'Mobile',
  'Registration ID', 'Certificate Date', 'Certificate Link', 'Certificate File ID', 'Status',
  'Certificate No',
];
const TRAINER_HEADERS = ['Trainer Name', 'Added On'];

/* ========================================================================== */
/*  Web app entry points                                                      */
/* ========================================================================== */

function doGet() {
  return json_({ ok: true, message: 'Math Hacks form endpoint is running.' });
}

function doPost(e) {
  let data;
  try {
    data = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return json_({ ok: false, message: 'Invalid request.' });
  }

  // Honeypot: real users never fill the hidden "website" field.
  if (data.website) return json_({ ok: true, message: 'Thank you!' });

  try {
    if (data.action === 'register') return json_(handleRegistration_(data));
    if (data.action === 'certificate') return json_(handleCertificateRequest_(data));
    if (String(data.action || '').indexOf('admin') === 0) return json_(handleAdmin_(data));
    return json_({ ok: false, message: 'Unknown action.' });
  } catch (err) {
    console.error(err && err.stack ? err.stack : err);
    return json_({ ok: false, message: 'Something went wrong on our side. Please try again in a few minutes.' });
  }
}

/* ========================================================================== */
/*  Registration                                                              */
/* ========================================================================== */

function handleRegistration_(d) {
  const studentName = cleanName_(d.studentName);
  const parentName = cleanName_(d.parentName);
  const mobile = normalizePhone_(d.mobile);
  const email = normalizeEmail_(d.email);
  const dob = String(d.dob || '').trim();
  const message = String(d.message || '').trim().slice(0, 1000);

  if (!studentName || !parentName) return fail_('Please enter both the student and parent names.');
  if (!mobile) return fail_('Please enter a valid 10-digit mobile number.');
  if (!email) return fail_('Please enter a valid email address.');
  if (!isValidDob_(dob)) return fail_('Please enter a valid date of birth.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS);
    const rows = sheet.getDataRange().getValues().slice(1);

    // Same student already registered with the same contact details → don't duplicate.
    const existing = rows.find(r =>
      normalizeEmail_(r[RC.EMAIL]) === email &&
      normalizePhone_(r[RC.MOBILE]) === mobile &&
      nameKey_(r[RC.NAME]) === nameKey_(studentName));
    if (existing) {
      return { ok: true, message: `${studentName} is already registered (ID ${existing[RC.ID]}). We'll be in touch soon!` };
    }

    const regId = 'MHR-' + String(rows.length + 1).padStart(4, '0');
    sheet.appendRow([
      new Date(), regId, safe_(studentName), safe_(parentName),
      "'" + mobile, safe_(email), "'" + dob, safe_(message),
      '', '', CERT_STATUS.NONE, '', '', '', '',
    ]);

    if (CONFIG.NOTIFY_ADMIN_ON_REGISTRATION) {
      MailApp.sendEmail({
        to: CONFIG.ADMIN_EMAIL,
        subject: `New registration: ${studentName} (${regId})`,
        htmlBody: adminTable_('New student registration', [
          ['Registration ID', regId], ['Student', studentName], ['Parent', parentName],
          ['Mobile', mobile], ['Email', email], ['DOB', dob], ['Message', message || '—'],
        ]),
      });
    }

    return {
      ok: true,
      message: `Thank you! ${studentName} has been registered (ID ${regId}). Our team will contact you soon.`,
    };
  } finally {
    lock.releaseLock();
  }
}

/* ========================================================================== */
/*  Certificate request (public form) — needs admin approval                  */
/* ========================================================================== */

function handleCertificateRequest_(d) {
  const studentName = cleanName_(d.studentName);
  const email = normalizeEmail_(d.email);
  const mobile = normalizePhone_(d.mobile);

  if (!studentName) return fail_('Please enter the student name.');
  if (!email) return fail_('Please enter a valid email address.');
  if (!mobile) return fail_('Please enter a valid 10-digit mobile number.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    // ---- 1. Cross-validate against the Registrations tab -------------------
    const regSheet = getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS);
    const regRows = regSheet.getDataRange().getValues().slice(1);
    const contactMatches = regRows.filter(r =>
      normalizeEmail_(r[RC.EMAIL]) === email && normalizePhone_(r[RC.MOBILE]) === mobile);

    if (!contactMatches.length) {
      return fail_('We couldn\'t find a registration with this email and mobile number. ' +
        'Please use the same details you registered with, or contact the academy.');
    }
    const reg = contactMatches.find(r => nameKey_(r[RC.NAME]) === nameKey_(studentName));
    if (!reg) {
      return fail_('The student name doesn\'t match our registration records for this email and mobile. ' +
        'Please enter the name exactly as registered.');
    }
    const regId = String(reg[RC.ID]);
    const regName = String(reg[RC.NAME]);
    const regEmail = normalizeEmail_(reg[RC.EMAIL]);
    const rowNumber = regRows.indexOf(reg) + 2;
    const status = certStatus_(reg);

    // ---- 2. Already issued → re-send (at most once an hour) ---------------
    if (status === CERT_STATUS.ISSUED && reg[RC.CERT_FILE]) {
      const cache = CacheService.getScriptCache();
      const key = 'resent_' + regId;
      if (!cache.get(key)) {
        const file = DriveApp.getFileById(String(reg[RC.CERT_FILE]));
        sendStudentEmail_(regEmail, regName, file.getBlob(), String(reg[RC.CERT_NO] || ''));
        cache.put(key, '1', 3600);
      }
      return {
        ok: true,
        message: `The certificate for ${regName} has already been issued. We've sent it to ${regEmail} — please check your inbox and spam folder.`,
      };
    }

    // ---- 3. Already waiting for approval ----------------------------------
    if (status === CERT_STATUS.REQUESTED) {
      return {
        ok: true,
        message: `We already have a certificate request for ${regName}. It will be emailed to ${regEmail} as soon as the academy approves it.`,
      };
    }

    // ---- 4. New request (or a new request after a rejection) ---------------
    regSheet.getRange(rowNumber, RC.CERT + 1).setValue(CERT_STATUS.REQUESTED);

    const certSheet = getSheet_(CONFIG.CERTIFICATE_SHEET, CERT_HEADERS);
    const requestId = 'MHC-' + String(Math.max(certSheet.getLastRow(), 1)).padStart(4, '0');
    certSheet.appendRow([
      new Date(), requestId, safe_(regName), safe_(regEmail), "'" + mobile,
      regId, '', '', '', 'Pending approval', '',
    ]);

    try {
      MailApp.sendEmail({
        to: CONFIG.ADMIN_EMAIL,
        subject: `Certificate request awaiting approval: ${regName} (${regId})`,
        htmlBody: adminTable_('New course certificate request — please approve or reject', [
          ['Request ID', requestId], ['Registration ID', regId], ['Student', regName],
          ['Email', regEmail], ['Mobile', mobile], ['Trainer', String(reg[RC.TRAINER] || '—')],
          ['Admin page', `<a href="${esc_(CONFIG.ADMIN_PAGE_URL)}">Open the admin page to issue or reject</a>`],
        ], true),
      });
    } catch (err) {
      console.error('Admin notification failed: ' + err.message);
    }

    return {
      ok: true,
      message: `Thank you! Your certificate request for ${regName} has been received. ` +
        `Once the academy approves it, the certificate will be emailed to ${regEmail}.`,
    };
  } finally {
    lock.releaseLock();
  }
}

/* ========================================================================== */
/*  Admin API (password checked here, against Script property ADMIN_PASS)     */
/* ========================================================================== */

function handleAdmin_(d) {
  const auth = checkAdmin_(d.password);
  if (auth) return auth;

  switch (d.action) {
    case 'adminList': return adminList_();
    case 'adminNextCertNo': return adminNextCertNo_();
    case 'adminDirectIssue': return adminDirectIssue_(d);
    case 'adminSaveStudent': return adminSaveStudent_(d);
    case 'adminAddTrainer': return adminAddTrainer_(d);
    case 'adminIssue': return adminIssue_(d);
    case 'adminReject': return adminReject_(d);
    default: return fail_('Unknown admin action.');
  }
}

/** Returns null when the password is right, otherwise an error response. */
function checkAdmin_(password) {
  const expected = PropertiesService.getScriptProperties().getProperty('ADMIN_PASS');
  if (!expected) {
    return { ok: false, code: 'auth', message: 'The admin password is not set up yet (Script property ADMIN_PASS).' };
  }
  const cache = CacheService.getScriptCache();
  const failures = Number(cache.get('admin_failed') || 0);
  if (failures >= CONFIG.ADMIN_MAX_FAILED_LOGINS) {
    return { ok: false, code: 'auth', message: 'Too many wrong passwords. Please wait 15 minutes and try again.' };
  }
  if (String(password || '') !== expected) {
    cache.put('admin_failed', String(failures + 1), 900);
    return { ok: false, code: 'auth', message: 'Wrong password.' };
  }
  return null;
}

function adminList_() {
  const rows = getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS).getDataRange().getValues().slice(1);
  return {
    ok: true,
    students: rows.filter(r => r[RC.ID]).map(studentJson_),
    trainers: listTrainers_(),
    modes: CONFIG.TRAINING_MODES,
  };
}

function adminSaveStudent_(d) {
  const trainer = cleanName_(d.trainer);
  const mode = String(d.mode || '').trim();
  if (trainer && listTrainers_().map(nameKey_).indexOf(nameKey_(trainer)) === -1) {
    return fail_('Please add this trainer first.');
  }
  if (mode && CONFIG.TRAINING_MODES.indexOf(mode) === -1) return fail_('Unknown mode of training.');

  return withStudent_(d.regId, (sheet, rowNumber) => {
    sheet.getRange(rowNumber, RC.TRAINER + 1, 1, 2).setValues([[safe_(trainer), mode]]);
    return { ok: true, message: 'Saved.' };
  });
}

function adminAddTrainer_(d) {
  const name = cleanName_(d.name);
  if (!name) return fail_('Please enter the trainer\'s name.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const trainers = listTrainers_();
    if (trainers.map(nameKey_).indexOf(nameKey_(name)) !== -1) return fail_(`${name} is already in the trainer list.`);
    getSheet_(CONFIG.TRAINER_SHEET, TRAINER_HEADERS).appendRow([safe_(name), new Date()]);
    return { ok: true, message: `Trainer ${name} added.`, trainers: trainers.concat(name) };
  } finally {
    lock.releaseLock();
  }
}

/** Next certificate number + today's date, for the admin pages to draw the certificate. */
function adminNextCertNo_() {
  return { ok: true, certNo: nextCertNo_(), certDate: todayCert_() };
}

/** Approve a request: save the uploaded certificate, email it to the registered address, record it. */
function adminIssue_(d) {
  return withStudent_(d.regId, (sheet, rowNumber, reg) => {
    const status = certStatus_(reg);
    if (status === CERT_STATUS.ISSUED) return fail_('This certificate has already been issued.');
    if (status !== CERT_STATUS.REQUESTED) return fail_('The student hasn\'t requested a certificate.');

    const name = String(reg[RC.NAME]);
    const email = normalizeEmail_(reg[RC.EMAIL]);
    const saved = saveCertificate_(d, name);
    if (!saved.ok) return saved;
    const { file, certNo, certDate } = saved;

    sheet.getRange(rowNumber, RC.CERT + 1, 1, 5)
      .setValues([[CERT_STATUS.ISSUED, file.getUrl(), "'" + certDate, file.getId(), certNo]]);

    let emailError = '';
    try {
      sendStudentEmail_(email, name, file.getBlob(), certNo);
    } catch (err) {
      emailError = err.message || String(err);
    }
    updateRequestLog_(String(reg[RC.ID]), [certDate, file.getUrl(), file.getId(),
      emailError ? 'Issued — email failed: ' + emailError : 'Issued', certNo]);

    return {
      ok: true,
      certNo: certNo,
      certUrl: file.getUrl(),
      message: emailError
        ? `Certificate ${certNo} created for ${name}, but the email failed (${emailError}). The student can submit the certificate form again to have it re-sent.`
        : `Certificate ${certNo} issued and emailed to ${email}.`,
    };
  });
}

/**
 * Admin certificate page: issue a certificate straight away (no request needed),
 * email it to the student/parent and send a copy to the admin.
 */
function adminDirectIssue_(d) {
  const studentName = cleanName_(d.studentName);
  const parentName = cleanName_(d.parentName);
  const email = normalizeEmail_(d.email);
  const mobile = String(d.mobile || '').trim() ? normalizePhone_(d.mobile) : '';

  if (!studentName) return fail_('Please enter the student name.');
  if (!email) return fail_('Please enter a valid email address.');
  if (String(d.mobile || '').trim() && !mobile) return fail_('Please enter a valid 10-digit mobile number, or leave it empty.');

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const saved = saveCertificate_(d, studentName);
    if (!saved.ok) return saved;
    const { file, certNo, certDate } = saved;

    // If this student is registered (same email + name), record it there too.
    const regSheet = getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS);
    const regRows = regSheet.getDataRange().getValues().slice(1);
    const reg = regRows.find(r =>
      normalizeEmail_(r[RC.EMAIL]) === email && nameKey_(r[RC.NAME]) === nameKey_(studentName));
    const regId = reg ? String(reg[RC.ID]) : '';
    if (reg) {
      regSheet.getRange(regRows.indexOf(reg) + 2, RC.CERT + 1, 1, 5)
        .setValues([[CERT_STATUS.ISSUED, file.getUrl(), "'" + certDate, file.getId(), certNo]]);
    }

    let emailError = '';
    try {
      sendStudentEmail_(email, studentName, file.getBlob(), certNo);
    } catch (err) {
      emailError = err.message || String(err);
    }
    let copyError = '';
    try {
      sendAdminCopy_(file.getBlob(), [
        ['Certificate No', certNo], ['Student', studentName], ['Parent', parentName || '—'],
        ['Sent to', email], ['Mobile', mobile || '—'], ['Registration ID', regId || 'Not registered'],
        ['Date of issue', certDate], ['Drive link', `<a href="${esc_(file.getUrl())}">Open the certificate</a>`],
      ], emailError);
    } catch (err) {
      copyError = err.message || String(err);
    }

    const certSheet = getSheet_(CONFIG.CERTIFICATE_SHEET, CERT_HEADERS);
    const requestId = 'MHC-' + String(Math.max(certSheet.getLastRow(), 1)).padStart(4, '0');
    certSheet.appendRow([
      new Date(), requestId, safe_(studentName), safe_(email), mobile ? "'" + mobile : '',
      regId || 'Direct (admin)', "'" + certDate, file.getUrl(), file.getId(),
      emailError ? 'Issued directly — email failed: ' + emailError : 'Issued directly by admin', certNo,
    ]);

    let message = emailError
      ? `Certificate ${certNo} was created for ${studentName}, but emailing ${email} failed (${emailError}).`
      : `Certificate ${certNo} has been issued to ${studentName} and emailed to ${email}.`;
    message += copyError ? ` The admin copy could not be sent (${copyError}).` : ' A copy was sent to the admin.';

    return {
      ok: true,
      message: message,
      certNo: certNo,
      certUrl: file.getUrl(),
      nextCertNo: nextCertNo_(),
      certDate: todayCert_(),
    };
  } finally {
    lock.releaseLock();
  }
}

function adminReject_(d) {
  return withStudent_(d.regId, (sheet, rowNumber, reg) => {
    if (certStatus_(reg) !== CERT_STATUS.REQUESTED) return fail_('There is no pending request to reject.');
    sheet.getRange(rowNumber, RC.CERT + 1).setValue(CERT_STATUS.REJECTED);
    updateRequestLog_(String(reg[RC.ID]), ['', '', '', 'Rejected', '']);
    return { ok: true, message: `Request from ${reg[RC.NAME]} rejected.` };
  });
}

/**
 * Finds a student by registration ID (under the script lock), runs fn, and
 * attaches the student's fresh data to a successful result.
 */
function withStudent_(regId, fn) {
  regId = String(regId || '').trim();
  if (!regId) return fail_('Missing registration ID.');
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    const sheet = getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS);
    const rows = sheet.getDataRange().getValues();
    const index = rows.findIndex((r, i) => i > 0 && String(r[RC.ID]) === regId);
    if (index === -1) return fail_('Student not found. Please refresh the page.');
    const rowNumber = index + 1;

    const result = fn(sheet, rowNumber, rows[index]);
    if (result.ok) {
      SpreadsheetApp.flush();
      result.student = studentJson_(sheet.getRange(rowNumber, 1, 1, REG_HEADERS.length).getValues()[0]);
    }
    return result;
  } finally {
    lock.releaseLock();
  }
}

/** Updates the latest "Pending approval" log row for a registration (Certificate Date … Certificate No). */
function updateRequestLog_(regId, values) {
  const sheet = getSheet_(CONFIG.CERTIFICATE_SHEET, CERT_HEADERS);
  const rows = sheet.getDataRange().getValues();
  for (let i = rows.length - 1; i > 0; i--) {
    if (String(rows[i][5]) === regId && String(rows[i][9]) === 'Pending approval') {
      values[0] = values[0] ? "'" + values[0] : '';
      sheet.getRange(i + 1, 7, 1, 5).setValues([values]);
      return;
    }
  }
}

function studentJson_(r) {
  return {
    regId: String(r[RC.ID]),
    registeredAt: fmtDate_(r[RC.TS], 'dd MMM yyyy, hh:mm a'),
    studentName: String(r[RC.NAME]),
    parentName: String(r[RC.PARENT]),
    mobile: String(r[RC.MOBILE]),
    email: String(r[RC.EMAIL]),
    dob: fmtDate_(r[RC.DOB], 'yyyy-MM-dd'),
    message: String(r[RC.MSG]),
    trainer: String(r[RC.TRAINER] || ''),
    mode: String(r[RC.MODE] || ''),
    certStatus: certStatus_(r),
    certUrl: String(r[RC.CERT_URL] || ''),
    certDate: fmtDate_(r[RC.CERT_DATE], CONFIG.DATE_FORMAT),
    certNo: String(r[RC.CERT_NO] || ''),
  };
}

function certStatus_(r) {
  return String(r[RC.CERT] || '').trim() || CERT_STATUS.NONE;
}

function listTrainers_() {
  return getSheet_(CONFIG.TRAINER_SHEET, TRAINER_HEADERS).getDataRange().getValues().slice(1)
    .map(r => String(r[0]).trim()).filter(Boolean);
}

/* ========================================================================== */
/*  Certificates: numbering + saving the image drawn by the admin page        */
/* ========================================================================== */

/** The number the next certificate will get, e.g. MH-VM-0001. */
function nextCertNo_() {
  const last = Number(PropertiesService.getScriptProperties().getProperty('CERT_SEQ') || 0);
  return CONFIG.CERT_NO_PREFIX + String(last + 1).padStart(CONFIG.CERT_NO_DIGITS, '0');
}

function todayCert_() {
  return Utilities.formatDate(new Date(), CONFIG.TIMEZONE, CONFIG.DATE_FORMAT);
}

/**
 * Checks the uploaded certificate (d.image = base64 JPEG/PNG, d.certNo, d.certDate),
 * saves it to Drive and uses up its number. Call while holding the script lock.
 * If the number was taken meanwhile, answers code "certno" with the new number,
 * and the admin page redraws the certificate.
 */
function saveCertificate_(d, studentName) {
  const expected = nextCertNo_();
  if (String(d.certNo || '') !== expected) {
    return { ok: false, code: 'certno', certNo: expected, certDate: todayCert_(),
      message: `The certificate number changed to ${expected}. Please try again.` };
  }
  const certDate = String(d.certDate || '').replace(/\s+/g, ' ').trim().slice(0, 40) || todayCert_();

  let bytes;
  try {
    bytes = Utilities.base64Decode(String(d.image || ''));
  } catch (err) {
    bytes = [];
  }
  if (!bytes.length) return fail_('The certificate image is missing. Please reload the page and try again.');
  if (bytes.length > CONFIG.MAX_CERT_IMAGE_BYTES) return fail_('The certificate image is too large.');
  const isJpeg = (bytes[0] & 0xff) === 0xff && (bytes[1] & 0xff) === 0xd8;
  const isPng = (bytes[0] & 0xff) === 0x89 && bytes[1] === 0x50;
  if (!isJpeg && !isPng) return fail_('The certificate image is not a JPEG or PNG.');

  const fileName = `${expected} - Math Hacks Certificate - ${studentName.replace(/[\\/:*?"<>|]/g, '')}.${isJpeg ? 'jpg' : 'png'}`;
  const blob = Utilities.newBlob(bytes, isJpeg ? 'image/jpeg' : 'image/png', fileName);
  const file = getCertFolder_().createFile(blob);
  file.setDescription(`${expected} — ${studentName} — ${certDate}`);

  // The number is used once the file exists.
  const seq = Number(expected.slice(CONFIG.CERT_NO_PREFIX.length));
  PropertiesService.getScriptProperties().setProperty('CERT_SEQ', String(seq));
  return { ok: true, file: file, certNo: expected, certDate: certDate };
}

function getCertFolder_() {
  if (CONFIG.CERT_FOLDER_ID) return DriveApp.getFolderById(CONFIG.CERT_FOLDER_ID);
  const props = PropertiesService.getScriptProperties();
  const savedId = props.getProperty('CERT_FOLDER_ID');
  if (savedId) {
    try {
      const f = DriveApp.getFolderById(savedId);
      if (!f.isTrashed()) return f;
    } catch (e) { /* folder deleted → recreate */ }
  }
  const folder = DriveApp.createFolder(CONFIG.CERT_FOLDER_NAME);
  props.setProperty('CERT_FOLDER_ID', folder.getId());
  return folder;
}

/* ========================================================================== */
/*  Emails                                                                    */
/* ========================================================================== */

function sendStudentEmail_(to, studentName, blob, certNo) {
  const name = esc_(studentName);
  MailApp.sendEmail({
    to: to,
    replyTo: CONFIG.ADMIN_EMAIL.split(',')[0].trim(),
    name: CONFIG.ACADEMY_NAME,
    subject: `🎓 Your Course Completion Certificate — ${CONFIG.ACADEMY_NAME}`,
    htmlBody: `
      <div style="font-family:Georgia,serif;max-width:560px;margin:auto;color:#16150f;line-height:1.6">
        <div style="height:4px;background:linear-gradient(90deg,#c8912a,#e2b23c,#1f8a7e)"></div>
        <h2 style="font-weight:normal;margin:24px 0 8px">Congratulations, ${name}! 🎉</h2>
        <p>You have successfully completed the <b>Vedic Mathematics course</b> at ${esc_(CONFIG.ACADEMY_NAME)}.
           Your course completion certificate${certNo ? ` (No. <b>${esc_(certNo)}</b>)` : ''} is attached to this email.</p>
        <p>We are proud of your dedication and wish you continued growth, confidence and success
           in your mathematical journey.</p>
        <p style="margin-top:28px">Warm regards,<br><b>Kiruthika R</b><br>Founder &amp; Director, ${esc_(CONFIG.ACADEMY_NAME)}</p>
        <p style="font-size:12px;color:#6b6555;margin-top:28px">Math Hacks — Smart way to success</p>
      </div>`,
    attachments: [blob],
  });
}

/** Copy of a directly issued certificate for the admin. */
function sendAdminCopy_(blob, rows, emailError) {
  const certNo = rows[0][1];
  const student = rows[1][1];
  MailApp.sendEmail({
    to: CONFIG.ADMIN_EMAIL,
    name: CONFIG.ACADEMY_NAME,
    subject: `Copy: certificate ${certNo} issued to ${student}`,
    htmlBody: adminTable_(emailError
      ? `Certificate issued, but the email to the student FAILED: ${emailError}`
      : 'Course certificate issued — your copy', rows, true),
    attachments: [blob],
  });
}

function adminTable_(title, rows, allowHtmlInLast) {
  const tr = rows.map(([k, v], i) => {
    const val = allowHtmlInLast && i === rows.length - 1 ? v : esc_(v);
    return `<tr><td style="padding:6px 12px;background:#f7f1e3;font-weight:bold">${esc_(k)}</td>` +
      `<td style="padding:6px 12px">${val}</td></tr>`;
  }).join('');
  return `<div style="font-family:Arial,sans-serif;color:#16150f">
      <h3>${esc_(title)}</h3>
      <table style="border-collapse:collapse;border:1px solid #e5dcc4">${tr}</table>
      <p style="font-size:12px;color:#6b6555">Spreadsheet: ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}</p>
    </div>`;
}

/* ========================================================================== */
/*  Setup + test helpers (run these from the editor)                          */
/* ========================================================================== */

/** Run once (safe to re-run): creates/updates the tabs and checks the config. */
function setup() {
  getSheet_(CONFIG.REGISTRATION_SHEET, REG_HEADERS);
  getSheet_(CONFIG.CERTIFICATE_SHEET, CERT_HEADERS);
  getSheet_(CONFIG.TRAINER_SHEET, TRAINER_HEADERS);
  const folder = getCertFolder_();
  if (!PropertiesService.getScriptProperties().getProperty('ADMIN_PASS')) {
    console.warn('ADMIN_PASS is not set yet — the admin pages will not open (setup step 2).');
  }
  console.log('Setup complete. Certificates folder: ' + folder.getUrl() + '. Next certificate number: ' + nextCertNo_());
}

/* ========================================================================== */
/*  Utilities                                                                 */
/* ========================================================================== */

/** Gets (or creates) a tab and makes sure its header row has every column. */
function getSheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  const isEmpty = sheet.getLastRow() === 0;
  if (isEmpty || sheet.getLastColumn() < headers.length) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers])
      .setFontWeight('bold').setBackground('#16150f').setFontColor('#f7f1e3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function fail_(message) {
  return { ok: false, message: message };
}

function fmtDate_(v, pattern) {
  if (v instanceof Date && !isNaN(v)) return Utilities.formatDate(v, CONFIG.TIMEZONE, pattern);
  return String(v == null ? '' : v);
}

/** Trim, collapse spaces, cap length. */
function cleanName_(v) {
  return String(v || '').replace(/\s+/g, ' ').trim().slice(0, 80);
}

/** Comparison key for names: case/spacing/punctuation-insensitive. */
function nameKey_(v) {
  return String(v || '').toLowerCase().replace(/[^a-z\u0080-￿]+/g, '');
}

function normalizeEmail_(v) {
  const e = String(v || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) ? e : '';
}

/** Returns the 10-digit Indian mobile number, or '' if invalid. */
function normalizePhone_(v) {
  let digits = String(v || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
  if (digits.length === 11 && digits[0] === '0') digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

function isValidDob_(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(s + 'T00:00:00');
  return !isNaN(d) && d <= new Date() && d.getFullYear() > 1900;
}

/** Prevent spreadsheet formula injection from user input. */
function safe_(v) {
  const s = String(v == null ? '' : v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function esc_(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
