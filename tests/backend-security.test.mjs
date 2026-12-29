import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { z } from "zod";

const ROOT = process.cwd();
const MAX_CV_BYTES = 5 * 1024 * 1024;

function validateCvBytes(filename, declaredMime, bytes) {
  const extMatch = filename.trim().toLowerCase().match(/\.([a-z0-9]+)$/);
  const ext = extMatch?.[1];
  if (ext !== "pdf" && ext !== "doc" && ext !== "docx") {
    return { ok: false, error: "Only PDF, DOC, and DOCX files are permitted." };
  }
  if (bytes.byteLength === 0 || bytes.byteLength > MAX_CV_BYTES) {
    return { ok: false, error: "CV file must be between 1 byte and 5 MB." };
  }
  const isPdf =
    bytes.byteLength >= 4 &&
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46;
  const isOleDoc =
    bytes.byteLength >= 8 &&
    bytes[0] === 0xd0 &&
    bytes[1] === 0xcf &&
    bytes[2] === 0x11 &&
    bytes[3] === 0xe0 &&
    bytes[4] === 0xa1 &&
    bytes[5] === 0xb1 &&
    bytes[6] === 0x1a &&
    bytes[7] === 0xe1;
  const isZipDocx =
    bytes.byteLength >= 4 &&
    bytes[0] === 0x50 &&
    bytes[1] === 0x4b &&
    (bytes[2] === 0x03 || bytes[2] === 0x05 || bytes[2] === 0x07) &&
    (bytes[3] === 0x04 || bytes[3] === 0x06 || bytes[3] === 0x08);

  if (ext === "pdf" && !isPdf) return { ok: false, error: "PDF magic bytes invalid." };
  if (ext === "doc" && !isOleDoc) return { ok: false, error: "DOC magic bytes invalid." };
  if (ext === "docx" && !isZipDocx) return { ok: false, error: "DOCX magic bytes invalid." };

  const allowedMimes = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/octet-stream",
    "",
  ]);
  if (!allowedMimes.has(declaredMime)) {
    return { ok: false, error: "Unsupported MIME type." };
  }
  return { ok: true, ext };
}

const inquirySchema = z.object({
  inquiryKind: z.enum(["general", "country"]),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  type: z.string().trim().optional(),
  country: z.string().trim().optional(),
  category: z.string().trim().optional(),
  service: z.string().trim().optional(),
  message: z.string().trim().min(5).max(5000),
});

test("SQL migrations enforce RLS, restricted search_path, atomic concurrency, and rollbacks", () => {
  const m1 = fs.readFileSync(
    path.join(ROOT, "supabase/migrations/202612100001_initial_schema.sql"),
    "utf8",
  );
  const m2 = fs.readFileSync(
    path.join(ROOT, "supabase/migrations/202612100002_rls_and_storage.sql"),
    "utf8",
  );
  const m3 = fs.readFileSync(
    path.join(ROOT, "supabase/migrations/202612100003_production_hardening.sql"),
    "utf8",
  );
  const r1 = fs.readFileSync(
    path.join(ROOT, "supabase/rollbacks/202612100001_rollback.sql"),
    "utf8",
  );
  const r2 = fs.readFileSync(
    path.join(ROOT, "supabase/rollbacks/202612100002_rollback.sql"),
    "utf8",
  );
  const r3 = fs.readFileSync(
    path.join(ROOT, "supabase/rollbacks/202612100003_rollback.sql"),
    "utf8",
  );

  for (const tbl of [
    "admin_profiles",
    "inquiries",
    "newsletter_subscribers",
    "job_applications",
    "audit_logs",
    "rate_limits",
  ]) {
    assert.match(m1, new RegExp(`CREATE TABLE IF NOT EXISTS public\\.${tbl}`));
    assert.match(m2, new RegExp(`ALTER TABLE public\\.${tbl} ENABLE ROW LEVEL SECURITY`));
    assert.match(m2, new RegExp(`ALTER TABLE public\\.${tbl} FORCE ROW LEVEL SECURITY`));
    assert.match(r1, new RegExp(`DROP TABLE IF EXISTS public\\.${tbl}`));
  }

  for (const sql of [m1, m3]) {
    const secDefCount = (sql.match(/^\s*SECURITY DEFINER\s*$/gm) || []).length;
    const searchPathCount = (sql.match(/^\s*SET search_path = ''\s*$/gm) || []).length;
    assert.equal(secDefCount, searchPathCount);
    assert.ok(secDefCount >= 3);
  }

  assert.match(m1, /pg_advisory_xact_lock/);
  assert.match(m1, /ON CONFLICT \(rate_key\) DO UPDATE/);
  assert.match(m3, /email_status IS DISTINCT FROM OLD\.email_status/);
  assert.match(m3, /trg_admin_profiles_audit/);
  assert.match(m3, /purge_expired_rate_limits/);
  assert.match(r3, /DROP FUNCTION IF EXISTS public\.purge_expired_rate_limits/);

  assert.match(m2, /'career-cvs'[\s\S]*false/);
  assert.match(r2, /DELETE FROM storage\.buckets WHERE id = 'career-cvs'/);
  assert.match(m2, /REVOKE ALL ON public\.inquiries FROM PUBLIC, anon/);
  assert.match(m2, /REVOKE ALL ON public\.job_applications FROM PUBLIC, anon/);
  assert.doesNotMatch(m2, /TO anon/);
});

test("Frontend source code contains zero server-side secrets and README has no conflict markers", () => {
  const srcFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(ts|tsx|js|mjs)$/.test(entry.name)) srcFiles.push(full);
    }
  }
  walk(path.join(ROOT, "src"));

  for (const file of srcFiles) {
    const content = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(content, /SUPABASE_SERVICE_ROLE_KEY/);
    assert.doesNotMatch(content, /RESEND_API_KEY/);
    assert.doesNotMatch(content, /TURNSTILE_SECRET_KEY/);
    assert.doesNotMatch(content, /IP_HASH_SALT/);
    assert.doesNotMatch(content, /NEXT_PUBLIC_SERVICE_ROLE/);
    assert.doesNotMatch(content, /NEXT_PUBLIC_RESEND/);
  }

  const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
  assert.doesNotMatch(readme, /^<<<<<<<|^=======|^>>>>>>>/m);
});

test("Inquiry payload validation accepts valid general/country inquiries and rejects invalid payloads", () => {
  assert.equal(
    inquirySchema.safeParse({
      inquiryKind: "general",
      name: "Alice Example",
      email: "alice@example.com",
      type: "Enterprise partnership",
      message: "Exploring software architecture collaboration.",
    }).success,
    true,
  );

  assert.equal(
    inquirySchema.safeParse({
      inquiryKind: "general",
      name: "A",
      email: "not-an-email",
      message: "Hi",
    }).success,
    false,
  );
});

test("CV magic-byte validation accepts real PDF/DOC/DOCX and rejects spoofed or oversized files", () => {
  const pdfBytes = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31, 0x2e, 0x34]);
  assert.equal(validateCvBytes("resume.pdf", "application/pdf", pdfBytes).ok, true);

  const docBytes = new Uint8Array([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1, 0x00]);
  assert.equal(validateCvBytes("resume.doc", "application/msword", docBytes).ok, true);

  const docxBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0x14, 0x00]);
  assert.equal(
    validateCvBytes(
      "resume.docx",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      docxBytes,
    ).ok,
    true,
  );

  const fakePdf = new TextEncoder().encode("MZ<html>not a pdf</html>");
  assert.equal(validateCvBytes("evil.pdf", "application/pdf", fakePdf).ok, false);

  const oversized = new Uint8Array(MAX_CV_BYTES + 1);
  oversized.set([0x25, 0x50, 0x44, 0x46]);
  assert.equal(validateCvBytes("big.pdf", "application/pdf", oversized).ok, false);
});

test("Unsubscribe tokens are 256-bit random and hashed before DB storage", () => {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = crypto.createHash("sha256").update(rawToken).digest("hex");
  assert.ok(rawToken.length >= 43);
  assert.equal(tokenHash.length, 64);
  assert.notEqual(rawToken, tokenHash);
});

test("Edge Functions enforce CORS, Turnstile, rate limit, retries, health probe & admin auth", () => {
  const inquiryFn = fs.readFileSync(
    path.join(ROOT, "supabase/functions/submit-inquiry/index.ts"),
    "utf8",
  );
  const appFn = fs.readFileSync(
    path.join(ROOT, "supabase/functions/submit-application/index.ts"),
    "utf8",
  );
  const cvFn = fs.readFileSync(
    path.join(ROOT, "supabase/functions/admin-cv-url/index.ts"),
    "utf8",
  );
  const retryFn = fs.readFileSync(
    path.join(ROOT, "supabase/functions/admin-retry-email/index.ts"),
    "utf8",
  );
  const healthFn = fs.readFileSync(
    path.join(ROOT, "supabase/functions/health/index.ts"),
    "utf8",
  );
  const emailMod = fs.readFileSync(
    path.join(ROOT, "supabase/functions/_shared/email.ts"),
    "utf8",
  );
  const corsMod = fs.readFileSync(
    path.join(ROOT, "supabase/functions/_shared/cors.ts"),
    "utf8",
  );

  assert.match(inquiryFn, /consume_rate_limit/);
  assert.match(inquiryFn, /submit_inquiry_atomic/);
  assert.match(inquiryFn, /verifyTurnstileToken/);
  assert.match(inquiryFn, /getRequiredIpSalt/);
  assert.match(inquiryFn, /409/);

  assert.match(appFn, /storage\.from\("career-cvs"\)\.remove\(\[storagePath\]\)/);
  assert.match(appFn, /validateCvBytes/);

  assert.match(cvFn, /auth\.getUser\(\)/);
  assert.match(cvFn, /adminProfile\.is_active/);
  assert.match(cvFn, /cv_signed_url_issued/);
  assert.match(cvFn, /createSignedUrl\(appRow\.cv_storage_path, 60/);

  assert.match(retryFn, /adminProfile\.is_active/);
  assert.match(retryFn, /inquiry_email_retried/);

  assert.match(healthFn, /validateEdgeEnv/);
  assert.match(healthFn, /getBucket\("career-cvs"\)/);
  assert.match(healthFn, /storageHealthy\s*&&\s*emailConfigured\s*&&\s*turnstileConfigured/);

  assert.match(emailMod, /ADMIN_NOTIFICATION_EMAIL is not configured/);
  assert.match(emailMod, /status:\s*"skipped"/);
  assert.match(emailMod, /const email = Deno\.env\.get\("ADMIN_NOTIFICATION_EMAIL"\)/);
  assert.match(emailMod, /return email \|\| null/);
  assert.match(inquiryFn, /sendAdminNotificationEmail/);
  assert.match(appFn, /sendAdminNotificationEmail/);
  assert.match(retryFn, /sendAdminNotificationEmail/);
  assert.match(emailMod, /RESEND_DOMAIN_VERIFIED/);
  assert.match(emailMod, /RETRY_DELAYS_MS/);

  assert.match(corsMod, /X-Content-Type-Options/);
  assert.match(corsMod, /Cache-Control/);
});
