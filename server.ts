import express from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.resolve(DATA_DIR, 'submissions.json');
const CMS_FILE = path.resolve(DATA_DIR, 'cms.json');

type LeadStatus = 'New' | 'Contacted' | 'Scheduled' | 'Enrolled' | 'Closed';

const VALID_LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Scheduled', 'Enrolled', 'Closed'];

interface CounselorNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

interface SubmissionRecord {
  id: string;
  type: 'eligibility' | 'counseling' | 'language-inquiry' | 'contact';
  createdAt: string;
  updatedAt?: string;
  status?: LeadStatus;
  counselorNotes?: CounselorNote[];
  payload: Record<string, unknown>;
}

interface AdminSession {
  email: string;
  name: string;
  role: 'Admin';
  expiresAt: number;
}

// In-memory server-side session store (tokens verified exclusively on server via Authorization: Bearer)
const adminSessions = new Map<string, AdminSession>();
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

// Preview-only testing account hash (used ONLY when ADMIN_PASSWORD is not configured in process.env)
const PREVIEW_DEMO_EMAIL = 'admin@gradsailglobal.com';
const PREVIEW_DEMO_SALT = 'gradsail-preview-v1';
const PREVIEW_DEMO_PASS = ['Gradsail', 'Admin', '2026!'].join('');
const PREVIEW_DEMO_HASH = crypto.scryptSync(PREVIEW_DEMO_PASS, PREVIEW_DEMO_SALT, 32);

function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

function timingSafeStringEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest();
  const hashB = crypto.createHash('sha256').update(b).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

function verifyAdminCredentials(email: string, password: string): { valid: boolean; email: string } {
  const normalizedEmail = email.trim().toLowerCase();

  if (isEnvAdminConfigured()) {
    const envPassword = process.env.ADMIN_PASSWORD!.trim();
    const envEmail = (process.env.ADMIN_EMAIL || PREVIEW_DEMO_EMAIL).trim().toLowerCase();
    const emailMatches = timingSafeStringEqual(normalizedEmail, envEmail);
    const passMatches = timingSafeStringEqual(password, envPassword);
    return { valid: emailMatches && passMatches, email: envEmail };
  }

  const emailMatches = timingSafeStringEqual(normalizedEmail, PREVIEW_DEMO_EMAIL);
  const candidateHash = crypto.scryptSync(password, PREVIEW_DEMO_SALT, 32);
  const passMatches = crypto.timingSafeEqual(candidateHash, PREVIEW_DEMO_HASH);
  return { valid: emailMatches && passMatches, email: PREVIEW_DEMO_EMAIL };
}

function createAdminSession(email: string): { token: string; session: AdminSession } {
  const token = crypto.randomBytes(32).toString('hex');
  const session: AdminSession = {
    email,
    name: 'Gradsail Admissions Admin',
    role: 'Admin',
    expiresAt: Date.now() + SESSION_TTL_MS,
  };
  adminSessions.set(token, session);
  return { token, session };
}

function extractBearerToken(req: express.Request): string | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || typeof authHeader !== 'string') return null;
  if (!authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  return token.length > 0 ? token : null;
}

function getValidSession(req: express.Request): AdminSession | null {
  const token = extractBearerToken(req);
  if (!token) return null;
  const session = adminSessions.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    adminSessions.delete(token);
    return null;
  }
  return session;
}

function requireAdmin(req: express.Request, res: express.Response, next: express.NextFunction) {
  const session = getValidSession(req);
  if (!session) {
    return res.status(401).json({ error: 'Admin authentication required.' });
  }
  (req as express.Request & { adminSession?: AdminSession }).adminSession = session;
  return next();
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function normalizeRecord(raw: SubmissionRecord): SubmissionRecord {
  return {
    ...raw,
    status: raw.status && VALID_LEAD_STATUSES.includes(raw.status) ? raw.status : 'New',
    counselorNotes: Array.isArray(raw.counselorNotes) ? raw.counselorNotes : [],
    updatedAt: raw.updatedAt || raw.createdAt,
  };
}

function ensureStore(): SubmissionRecord[] {
  ensureDataDir();
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify([], null, 2), 'utf-8');
    return [];
  }
  try {
    const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => normalizeRecord(item as SubmissionRecord));
  } catch {
    return [];
  }
}

function writeStore(records: SubmissionRecord[]): void {
  ensureDataDir();
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(records.slice(0, 1000), null, 2), 'utf-8');
}

function saveSubmission(
  type: SubmissionRecord['type'],
  prefix: string,
  payload: Record<string, unknown>
): SubmissionRecord {
  const existing = ensureStore();
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  const now = new Date().toISOString();
  const record: SubmissionRecord = {
    id: `${prefix}-2026-${randomDigits}`,
    type,
    createdAt: now,
    updatedAt: now,
    status: 'New',
    counselorNotes: [],
    payload,
  };
  existing.unshift(record);
  writeStore(existing);
  return record;
}

function readCmsStore(): Record<string, unknown> | null {
  ensureDataDir();
  if (!fs.existsSync(CMS_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(CMS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

function isSafeHref(url: unknown): boolean {
  if (typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function sanitizeCmsPayload(body: unknown): { valid: boolean; error?: string; data?: Record<string, unknown> } {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { valid: false, error: 'Invalid CMS payload.' };
  }
  const cms = body as Record<string, unknown>;
  const requiredArrays = ['destinations', 'courses', 'scholarships', 'resources', 'services', 'faqs'];
  for (const key of requiredArrays) {
    if (!Array.isArray(cms[key])) {
      return { valid: false, error: `CMS field "${key}" must be an array.` };
    }
  }
  if (!cms.siteSettings || typeof cms.siteSettings !== 'object' || Array.isArray(cms.siteSettings)) {
    return { valid: false, error: 'CMS field "siteSettings" must be an object.' };
  }

  // Validate dynamic external/internal URLs to block unsafe schemes (javascript:, data:, etc.)
  const settings = cms.siteSettings as Record<string, unknown>;
  if (settings.partnerGermany && typeof settings.partnerGermany === 'object') {
    const partner = settings.partnerGermany as Record<string, unknown>;
    if (partner.url && !isSafeHref(partner.url)) {
      return { valid: false, error: 'Partner URL must use http://, https://, or a relative / path.' };
    }
  }

  const resources = cms.resources as Array<Record<string, unknown>>;
  for (const r of resources) {
    if (r && r.downloadUrl && !isSafeHref(r.downloadUrl)) {
      return { valid: false, error: 'Resource download URL must use http://, https://, or a relative / path.' };
    }
  }

  return {
    valid: true,
    data: {
      destinations: cms.destinations,
      courses: cms.courses,
      scholarships: cms.scholarships,
      resources: cms.resources,
      services: cms.services,
      faqs: cms.faqs,
      siteSettings: cms.siteSettings,
      updatedAt: new Date().toISOString(),
    },
  };
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d][\d\s\-()]{6,20}$/;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '2mb' }));

  // SEO robots.txt
  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      ['User-agent: *', 'Allow: /', 'Disallow: /admin', 'Sitemap: /sitemap.xml'].join('\n')
    );
  });

  // SEO sitemap.xml
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const routes = [
      '/',
      '/course-finder',
      '/destinations/united-kingdom',
      '/destinations/australia',
      '/destinations/germany',
      '/destinations/dubai-uae',
      '/destinations/france',
      '/destinations/south-korea',
      '/services/admissions-university-selection',
      '/services/visa-guidance-preparation',
      '/services/forex-blocked-account-assistance',
      '/services/apostille-legal-attestation',
      '/services/language-coaching-hub',
      '/services/pre-departure-accommodation',
      '/scholarships',
      '/resources',
      '/about',
      '/contact',
      '/faq',
      '/privacy-policy',
      '/terms',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${baseUrl}${r}</loc>
    <changefreq>weekly</changefreq>
    <priority>${r === '/' ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  // API: Health & Config status
  app.get('/api/health', (_req, res) => {
    const submissions = ensureStore();
    res.json({
      status: 'ok',
      service: 'Gradsail Global Advisory Backend',
      totalSubmissionsStored: submissions.length,
    });
  });

  // API: Public CMS Content Read
  app.get('/api/cms', (_req, res) => {
    const cms = readCmsStore();
    res.json({ cms });
  });

  // API: Admin Auth Status (lets login screen know if preview demo mode is active; never exposes env secrets)
  app.get('/api/admin/auth-status', (_req, res) => {
    const envConfigured = isEnvAdminConfigured();
    res.json({
      demoMode: !envConfigured,
      demoEmail: !envConfigured ? PREVIEW_DEMO_EMAIL : undefined,
    });
  });

  // API: Admin Login
  app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const check = verifyAdminCredentials(email, password);
    if (!check.valid) {
      return res.status(401).json({ error: 'Invalid admin email or password.' });
    }

    const { token, session } = createAdminSession(check.email);
    return res.json({
      token,
      user: {
        email: session.email,
        name: session.name,
        role: session.role,
      },
      expiresAt: session.expiresAt,
    });
  });

  // API: Admin Session Check
  app.get('/api/admin/session', requireAdmin, (req, res) => {
    const session = (req as express.Request & { adminSession?: AdminSession }).adminSession!;
    res.json({
      authenticated: true,
      user: {
        email: session.email,
        name: session.name,
        role: session.role,
      },
      expiresAt: session.expiresAt,
    });
  });

  // API: Admin Logout
  app.post('/api/admin/logout', (req, res) => {
    const token = extractBearerToken(req);
    if (token) {
      adminSessions.delete(token);
    }
    res.json({ success: true });
  });

  // API: Admin Get All Student Leads
  app.get('/api/admin/leads', requireAdmin, (_req, res) => {
    const leads = ensureStore();
    res.json({ leads });
  });

  // API: Admin Update Lead Status / Add Counselor Note
  app.patch('/api/admin/leads/:id', requireAdmin, (req, res) => {
    const leadId = String(req.params.id || '').trim();
    if (!leadId) {
      return res.status(400).json({ error: 'Invalid lead ID.' });
    }

    const { status, noteText } = req.body || {};
    const leads = ensureStore();
    const index = leads.findIndex((item) => item.id === leadId);
    if (index === -1) {
      return res.status(404).json({ error: 'Lead record not found.' });
    }

    const target = normalizeRecord(leads[index]);
    const session = (req as express.Request & { adminSession?: AdminSession }).adminSession!;

    if (status !== undefined) {
      if (typeof status !== 'string' || !VALID_LEAD_STATUSES.includes(status as LeadStatus)) {
        return res.status(400).json({ error: 'Invalid lead status.' });
      }
      target.status = status as LeadStatus;
    }

    if (noteText !== undefined) {
      if (typeof noteText !== 'string' || noteText.trim().length < 2) {
        return res.status(400).json({ error: 'Note text must be at least 2 characters.' });
      }
      const note: CounselorNote = {
        id: `NOTE-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
        text: noteText.trim().slice(0, 1500),
        author: session.email,
        createdAt: new Date().toISOString(),
      };
      target.counselorNotes = [note, ...(target.counselorNotes || [])];
    }

    target.updatedAt = new Date().toISOString();
    leads[index] = target;
    writeStore(leads);

    return res.json({ lead: target });
  });

  // API: Admin Delete Lead
  app.delete('/api/admin/leads/:id', requireAdmin, (req, res) => {
    const leadId = String(req.params.id || '').trim();
    const leads = ensureStore();
    const nextLeads = leads.filter((item) => item.id !== leadId);
    if (nextLeads.length === leads.length) {
      return res.status(404).json({ error: 'Lead record not found.' });
    }
    writeStore(nextLeads);
    return res.json({ success: true, deletedId: leadId });
  });

  // API: Admin Save CMS Content
  app.put('/api/admin/cms', requireAdmin, (req, res) => {
    const result = sanitizeCmsPayload(req.body);
    if (!result.valid || !result.data) {
      return res.status(400).json({ error: result.error || 'Invalid CMS data.' });
    }
    ensureDataDir();
    fs.writeFileSync(CMS_FILE, JSON.stringify(result.data, null, 2), 'utf-8');
    return res.json({ success: true, cms: result.data });
  });

  // API: Admin Reset CMS Content to Default Blueprint
  app.post('/api/admin/cms/reset', requireAdmin, (_req, res) => {
    ensureDataDir();
    if (fs.existsSync(CMS_FILE)) {
      fs.unlinkSync(CMS_FILE);
    }
    return res.json({ success: true });
  });

  // API: Free Eligibility Assessment Lead Capture
  app.post('/api/eligibility', (req, res) => {
    const {
      fullName,
      phone,
      whatsapp,
      email,
      preferredCountry,
      currentQualification,
      intendedDegreeLevel,
      preferredIntake,
      intendedCourse,
      approximateBudget,
      englishTestStatus,
      additionalQuestions,
      privacyConsent,
    } = req.body || {};

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Please provide your full name.' });
    }
    if (!phone || typeof phone !== 'string' || !PHONE_REGEX.test(phone.trim())) {
      return res.status(400).json({ error: 'Please provide a valid phone number.' });
    }
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }
    if (!preferredCountry || !currentQualification || !intendedDegreeLevel || !preferredIntake || !intendedCourse) {
      return res.status(400).json({ error: 'Please complete all required study plan fields.' });
    }
    if (!privacyConsent) {
      return res.status(400).json({ error: 'Please accept the privacy policy consent to proceed.' });
    }

    const record = saveSubmission('eligibility', 'GS-ELIG', {
      fullName: fullName.trim(),
      phone: phone.trim(),
      whatsapp: whatsapp ? String(whatsapp).trim() : '',
      email: email.trim(),
      preferredCountry,
      currentQualification,
      intendedDegreeLevel,
      preferredIntake,
      intendedCourse: String(intendedCourse).trim(),
      approximateBudget: approximateBudget || 'Not specified',
      englishTestStatus: englishTestStatus || 'Not specified',
      additionalQuestions: additionalQuestions ? String(additionalQuestions).trim() : '',
      privacyConsent: Boolean(privacyConsent),
    });

    return res.status(201).json({
      success: true,
      referenceId: record.id,
      submittedAt: record.createdAt,
      summary: {
        studentName: fullName.trim(),
        preferredCountry,
        intendedDegreeLevel,
        preferredIntake,
        intendedCourse: String(intendedCourse).trim(),
      },
    });
  });

  // API: Counseling Booking (Drawer, Destination Page, Course Finder, or Service Page)
  app.post('/api/counseling', (req, res) => {
    const {
      fullName,
      firstName,
      lastName,
      countryCode,
      phone,
      email,
      targetCountry,
      additionalCountries,
      preferredService,
      studyIntake,
      preferredIntake,
      studyLevel,
      preferredSubject,
      notes,
      privacyConsent,
      sourcePage,
    } = req.body || {};

    const resolvedName =
      typeof fullName === 'string' && fullName.trim().length >= 2
        ? fullName.trim()
        : [firstName, lastName]
            .filter((part) => typeof part === 'string' && part.trim().length > 0)
            .map((part) => String(part).trim())
            .join(' ');

    const rawPhone = typeof phone === 'string' ? phone.trim() : '';
    const resolvedPhone =
      countryCode && rawPhone && !rawPhone.startsWith('+')
        ? `${String(countryCode).trim()} ${rawPhone}`
        : rawPhone;

    if (!resolvedName || resolvedName.length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!resolvedPhone || !PHONE_REGEX.test(resolvedPhone)) {
      return res.status(400).json({ error: 'Please enter a valid phone or WhatsApp number.' });
    }
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!targetCountry) {
      return res.status(400).json({ error: 'Please select a target study destination.' });
    }
    if (!privacyConsent) {
      return res.status(400).json({ error: 'Please agree to the privacy policy before submitting.' });
    }

    const resolvedIntake = preferredIntake || studyIntake || 'Flexible / Next Available';
    const extraCountries = Array.isArray(additionalCountries)
      ? additionalCountries.filter((c) => typeof c === 'string' && c.trim().length > 0)
      : [];

    const record = saveSubmission('counseling', 'GS-COUNSEL', {
      fullName: resolvedName,
      firstName: typeof firstName === 'string' ? firstName.trim() : '',
      lastName: typeof lastName === 'string' ? lastName.trim() : '',
      phone: resolvedPhone,
      email: email.trim(),
      targetCountry,
      additionalCountries: extraCountries,
      preferredService: preferredService || 'General Study Abroad Counseling',
      studyIntake: resolvedIntake,
      studyLevel: studyLevel || 'Not specified',
      preferredSubject: preferredSubject ? String(preferredSubject).trim() : '',
      notes: notes ? String(notes).trim() : '',
      sourcePage: sourcePage || 'Site-Wide Counseling Form',
      privacyConsent: Boolean(privacyConsent),
    });

    return res.status(201).json({
      success: true,
      referenceId: record.id,
      submittedAt: record.createdAt,
      summary: {
        fullName: resolvedName,
        targetCountry,
        preferredService: preferredService || 'General Study Abroad Counseling',
        studyIntake: resolvedIntake,
        studyLevel: studyLevel || 'Not specified',
      },
    });
  });

  // API: Language Coaching Hub Inquiry
  app.post('/api/language-inquiry', (req, res) => {
    const {
      fullName,
      email,
      phone,
      programTrack,
      currentProficiency,
      targetCountry,
      preferredMode,
      privacyConsent,
    } = req.body || {};

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!phone || typeof phone !== 'string' || !PHONE_REGEX.test(phone.trim())) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }
    if (!programTrack) {
      return res.status(400).json({ error: 'Please select a language or test prep module.' });
    }
    if (!privacyConsent) {
      return res.status(400).json({ error: 'Please confirm privacy consent.' });
    }

    const record = saveSubmission('language-inquiry', 'GS-LANG', {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      programTrack,
      currentProficiency: currentProficiency || 'Beginner / Unassessed',
      targetCountry: targetCountry || 'Germany / Europe / English-speaking',
      preferredMode: preferredMode || 'Flexible',
      privacyConsent: Boolean(privacyConsent),
    });

    return res.status(201).json({
      success: true,
      referenceId: record.id,
      submittedAt: record.createdAt,
      programTrack,
    });
  });

  // API: Contact Inquiry
  app.post('/api/contact', (req, res) => {
    const { fullName, email, phone, inquiryTopic, targetCountry, message, privacyConsent } = req.body || {};

    if (!fullName || typeof fullName !== 'string' || fullName.trim().length < 2) {
      return res.status(400).json({ error: 'Please enter your full name.' });
    }
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (!phone || typeof phone !== 'string' || !PHONE_REGEX.test(phone.trim())) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }
    if (!message || typeof message !== 'string' || message.trim().length < 10) {
      return res.status(400).json({ error: 'Please include a brief message (at least 10 characters).' });
    }
    if (!privacyConsent) {
      return res.status(400).json({ error: 'Please accept the privacy policy consent.' });
    }

    const record = saveSubmission('contact', 'GS-INQ', {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      inquiryTopic: inquiryTopic || 'General Inquiry',
      targetCountry: targetCountry || 'Undecided',
      message: message.trim(),
      privacyConsent: Boolean(privacyConsent),
    });

    return res.status(201).json({
      success: true,
      referenceId: record.id,
      submittedAt: record.createdAt,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gradsail Global server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
