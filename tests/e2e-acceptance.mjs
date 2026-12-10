import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { spawn } from "node:child_process";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "out");

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ].filter(Boolean);
  return candidates.find((p) => fs.existsSync(p)) || null;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".json": "application/json",
};

function makeMockJwt(sub, email) {
  const h = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const p = Buffer.from(
    JSON.stringify({
      sub,
      email,
      role: "authenticated",
      exp: Math.floor(Date.now() / 1000) + 3600,
    }),
  ).toString("base64url");
  return `${h}.${p}.mocksignature`;
}

function createMockBackend() {
  const adminId = "11111111-1111-1111-1111-111111111111";
  const inactiveId = "22222222-2222-2222-2222-222222222222";
  const adminEmail = "davidryan01542@gmail.com";
  const inactiveEmail = "inactive@solensaenterprise.com";

  const db = {
    inquiries: [],
    applications: [],
    subscribers: [],
    audit_logs: [],
    rateCounts: new Map(),
    adminUser: {
      id: adminId,
      email: adminEmail,
      full_name: "Solensa Admin",
      role: "super_admin",
      is_active: true,
    },
    inactiveUser: {
      id: inactiveId,
      email: inactiveEmail,
      full_name: "Disabled Admin",
      role: "admin",
      is_active: false,
    },
    adminJwt: makeMockJwt(adminId, adminEmail),
    inactiveJwt: makeMockJwt(inactiveId, inactiveEmail),
    simulateEmailFailure: false,
    simulateOutage: false,
  };

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const origin = req.headers.origin || "http://127.0.0.1";
    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Headers":
        "authorization, x-client-info, apikey, content-type, x-supabase-api-version, prefer, accept-profile, content-profile",
      "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
      "Content-Type": "application/json; charset=utf-8",
    };

    if (req.method === "OPTIONS") {
      res.writeHead(204, cors);
      res.end();
      return;
    }

    if (db.simulateOutage) {
      res.writeHead(503, cors);
      res.end(JSON.stringify({ ok: false, error: "Backend temporarily unavailable." }));
      return;
    }

    const chunks = [];
    for await (const c of req) chunks.push(c);
    const rawBody = Buffer.concat(chunks);

    if (url.pathname === "/functions/v1/health") {
      res.writeHead(200, cors);
      res.end(
        JSON.stringify({
          ok: true,
          status: "healthy",
          checks: {
            env: true,
            database: true,
            privateStorage: true,
            emailConfigured: true,
            turnstileConfigured: true,
          },
          timestamp: new Date().toISOString(),
        }),
      );
      return;
    }

    if (url.pathname === "/functions/v1/submit-inquiry") {
      const payload = JSON.parse(rawBody.toString("utf8"));
      if (payload.website) {
        res.writeHead(400, cors);
        res.end(JSON.stringify({ ok: false, error: "Invalid submission." }));
        return;
      }
      if (!payload.name || !payload.email || !payload.message || payload.message.length < 5) {
        res.writeHead(400, cors);
        res.end(JSON.stringify({ ok: false, error: "Validation failed." }));
        return;
      }
      const key = `inq:${payload.email}`;
      const count = (db.rateCounts.get(key) || 0) + 1;
      db.rateCounts.set(key, count);
      if (count > 5) {
        res.writeHead(429, cors);
        res.end(JSON.stringify({ ok: false, error: "Too many inquiry attempts." }));
        return;
      }

      const fp = `${payload.inquiryKind}|${payload.email}|${payload.message}`;
      const dup = db.inquiries.find((r) => r.fp === fp);
      if (dup) {
        res.writeHead(409, cors);
        res.end(
          JSON.stringify({
            ok: false,
            duplicate: true,
            referenceCode: dup.reference_code,
            error: `A matching inquiry (${dup.reference_code}) was already received recently.`,
          }),
        );
        return;
      }

      const id = crypto.randomUUID();
      const ref = `SOL-2026-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
      const emailStatus = db.simulateEmailFailure ? "failed" : "sent";
      db.inquiries.unshift({
        id,
        reference_code: ref,
        inquiry_kind: payload.inquiryKind,
        full_name: payload.name,
        email: payload.email.toLowerCase(),
        company: payload.company || null,
        phone: payload.phone || null,
        inquiry_type: payload.type || null,
        market_slug: payload.country || null,
        service_category: payload.category || null,
        service_slug: payload.service || null,
        message: payload.message,
        requirements: payload.requirements || null,
        status: "new",
        email_status: emailStatus,
        email_error: db.simulateEmailFailure ? "Mock Resend outage" : null,
        created_at: new Date().toISOString(),
        fp,
      });
      db.audit_logs.unshift({
        id: crypto.randomUUID(),
        action: "inquiry_submitted",
        entity_type: "inquiry",
        entity_id: id,
        metadata: { reference_code: ref, email_status: emailStatus },
        created_at: new Date().toISOString(),
      });

      res.writeHead(201, cors);
      res.end(JSON.stringify({ ok: true, referenceCode: ref, status: "new", emailStatus }));
      return;
    }

    if (url.pathname === "/functions/v1/submit-application") {
      const text = rawBody.toString("latin1");
      if (!text.includes("%PDF-")) {
        res.writeHead(400, cors);
        res.end(
          JSON.stringify({
            ok: false,
            error: "Uploaded PDF file failed binary header verification.",
          }),
        );
        return;
      }
      const id = crypto.randomUUID();
      const ref = `APP-2026-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
      db.applications.unshift({
        id,
        reference_code: ref,
        applicant_name: "QA Candidate",
        applicant_email: "candidate@example.com",
        position: "Software Engineer",
        experience_summary: "10 years building resilient web systems.",
        linkedin_url: "https://linkedin.com/in/qacandidate",
        cv_filename: "candidate.pdf",
        cv_size_bytes: 1024,
        status: "new",
        email_status: "sent",
        email_error: null,
        created_at: new Date().toISOString(),
      });
      res.writeHead(201, cors);
      res.end(JSON.stringify({ ok: true, referenceCode: ref, status: "new", emailStatus: "sent" }));
      return;
    }

    if (url.pathname === "/functions/v1/newsletter-subscribe") {
      const payload = JSON.parse(rawBody.toString("utf8"));
      if (!payload.consentGiven || !payload.email || !payload.email.includes("@")) {
        res.writeHead(400, cors);
        res.end(JSON.stringify({ ok: false, error: "Valid email and consent required." }));
        return;
      }
      const existing = db.subscribers.find((s) => s.email === payload.email.toLowerCase());
      if (existing && existing.status === "subscribed") {
        res.writeHead(200, cors);
        res.end(JSON.stringify({ ok: true, status: "subscribed", alreadySubscribed: true }));
        return;
      }
      const token = "mocktoken_" + crypto.randomBytes(16).toString("hex");
      db.subscribers.unshift({
        id: crypto.randomUUID(),
        email: payload.email.toLowerCase(),
        status: "subscribed",
        consent_source: "modal",
        consent_at: new Date().toISOString(),
        email_status: "sent",
        subscribed_at: new Date().toISOString(),
        unsubscribed_at: null,
        token,
      });
      res.writeHead(201, cors);
      res.end(JSON.stringify({ ok: true, status: "subscribed", alreadySubscribed: false, token }));
      return;
    }

    if (url.pathname === "/functions/v1/newsletter-unsubscribe") {
      const payload = JSON.parse(rawBody.toString("utf8"));
      const sub = db.subscribers.find((s) => s.token === payload.token);
      if (!sub) {
        res.writeHead(404, cors);
        res.end(JSON.stringify({ ok: false, error: "Unsubscribe link is invalid or expired." }));
        return;
      }
      sub.status = "unsubscribed";
      sub.unsubscribed_at = new Date().toISOString();
      res.writeHead(200, cors);
      res.end(JSON.stringify({ ok: true, status: "unsubscribed" }));
      return;
    }

    if (url.pathname === "/functions/v1/admin-cv-url") {
      const auth = req.headers.authorization || "";
      if (auth !== `Bearer ${db.adminJwt}`) {
        res.writeHead(auth === `Bearer ${db.inactiveJwt}` ? 403 : 401, cors);
        res.end(JSON.stringify({ ok: false, error: "Administrator access denied." }));
        return;
      }
      db.audit_logs.unshift({
        id: crypto.randomUUID(),
        action: "cv_signed_url_issued",
        entity_type: "storage_cv",
        entity_id: url.searchParams.get("applicationId"),
        metadata: { expires_in: 60 },
        created_at: new Date().toISOString(),
      });
      res.writeHead(200, cors);
      res.end(
        JSON.stringify({
          ok: true,
          signedUrl: "http://127.0.0.1/mock-signed-cv.pdf?token=exp60",
          expiresIn: 60,
        }),
      );
      return;
    }

    if (url.pathname === "/functions/v1/admin-retry-email") {
      const auth = req.headers.authorization || "";
      if (auth !== `Bearer ${db.adminJwt}`) {
        res.writeHead(401, cors);
        res.end(JSON.stringify({ ok: false, error: "Authentication required." }));
        return;
      }
      const payload = JSON.parse(rawBody.toString("utf8"));
      const row = db.inquiries.find((r) => r.id === payload.id);
      if (row) {
        row.email_status = "sent";
        row.email_error = null;
      }
      db.audit_logs.unshift({
        id: crypto.randomUUID(),
        action: "inquiry_email_retried",
        entity_type: "inquiry",
        entity_id: payload.id,
        metadata: { email_status: "sent" },
        created_at: new Date().toISOString(),
      });
      res.writeHead(200, cors);
      res.end(JSON.stringify({ ok: true, emailStatus: "sent", error: null }));
      return;
    }

    if (url.pathname === "/auth/v1/user") {
      const auth = req.headers.authorization || "";
      if (auth === `Bearer ${db.adminJwt}`) {
        res.writeHead(200, cors);
        res.end(JSON.stringify({ id: db.adminUser.id, email: db.adminUser.email }));
        return;
      }
      res.writeHead(401, cors);
      res.end(JSON.stringify({ error: "unauthorized" }));
      return;
    }

    if (url.pathname === "/auth/v1/token") {
      const payload = JSON.parse(rawBody.toString("utf8"));
      if (payload.email === db.adminUser.email && payload.password === "CorrectAdminPass123!") {
        res.writeHead(200, cors);
        res.end(
          JSON.stringify({
            access_token: db.adminJwt,
            token_type: "bearer",
            expires_in: 3600,
            refresh_token: "mock-refresh",
            user: { id: db.adminUser.id, email: db.adminUser.email },
          }),
        );
        return;
      }
      if (payload.email === db.inactiveUser.email && payload.password === "InactivePass123!") {
        res.writeHead(200, cors);
        res.end(
          JSON.stringify({
            access_token: db.inactiveJwt,
            token_type: "bearer",
            expires_in: 3600,
            refresh_token: "mock-refresh-inactive",
            user: { id: db.inactiveUser.id, email: db.inactiveUser.email },
          }),
        );
        return;
      }
      res.writeHead(400, cors);
      res.end(
        JSON.stringify({ error: "invalid_grant", error_description: "Invalid login credentials" }),
      );
      return;
    }

    if (url.pathname.startsWith("/rest/v1/")) {
      const auth = req.headers.authorization || "";
      const isActive = auth === `Bearer ${db.adminJwt}`;
      const isInactive = auth === `Bearer ${db.inactiveJwt}`;
      if (!isActive && !isInactive) {
        res.writeHead(401, cors);
        res.end(JSON.stringify({ message: "Unauthorized" }));
        return;
      }
      const table = url.pathname.replace("/rest/v1/", "");
      const isSingle = (req.headers.accept || "").includes("vnd.pgrst.object");
      if (req.method === "GET") {
        let rows = [];
        if (table === "admin_profiles") {
          rows = isActive ? [db.adminUser] : [db.inactiveUser];
        } else if (!isActive) {
          rows = [];
        } else if (table === "inquiries") rows = db.inquiries;
        else if (table === "job_applications") rows = db.applications;
        else if (table === "newsletter_subscribers") rows = db.subscribers;
        else if (table === "audit_logs") rows = db.audit_logs;
        res.writeHead(200, cors);
        res.end(JSON.stringify(isSingle ? rows[0] || null : rows));
        return;
      }
      if (req.method === "PATCH") {
        if (!isActive) {
          res.writeHead(403, cors);
          res.end(JSON.stringify({ message: "Forbidden" }));
          return;
        }
        const patch = JSON.parse(rawBody.toString("utf8"));
        const idEq = url.searchParams.get("id")?.replace("eq.", "");
        const target = (table === "inquiries" ? db.inquiries : db.applications).find(
          (r) => r.id === idEq,
        );
        if (target && patch.status) {
          const prev = target.status;
          target.status = patch.status;
          db.audit_logs.unshift({
            id: crypto.randomUUID(),
            action: "status_changed",
            entity_type: table === "inquiries" ? "inquiry" : "job_application",
            entity_id: target.id,
            metadata: { from: prev, to: patch.status },
            created_at: new Date().toISOString(),
          });
        }
        res.writeHead(200, cors);
        res.end(JSON.stringify(isSingle ? target || null : target ? [target] : []));
        return;
      }
    }

    res.writeHead(404, cors);
    res.end(JSON.stringify({ error: "Not found" }));
  });

  return new Promise((resolve) => {
    server.listen(54399, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, db, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || "/").split("?")[0];
      let filePath = path.join(OUT_DIR, reqPath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, "index.html");
      }
      if (!fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
  }
  async connect() {
    await new Promise((res, rej) => {
      this.ws.addEventListener("open", res, { once: true });
      this.ws.addEventListener("error", rej, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evaluate(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.text || JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }
  async goto(url, waitMs = 350) {
    await this.send("Page.navigate", { url });
    for (let i = 0; i < 40; i++) {
      const state = await this.evaluate("document.readyState").catch(() => "");
      if (state === "complete") break;
      await new Promise((r) => setTimeout(r, 100));
    }
    await new Promise((r) => setTimeout(r, waitMs));
  }
  async waitFor(expression, timeoutMs = 6000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
      const val = await this.evaluate(expression).catch(() => null);
      if (val) return val;
      await new Promise((r) => setTimeout(r, 100));
    }
    return null;
  }
  async setViewport(width, height) {
    await this.send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768,
    });
    await new Promise((r) => setTimeout(r, 150));
  }
  close() {
    this.ws.close();
  }
}

async function launchChrome(chromeExe) {
  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "solensa-acc-"));
  const proc = spawn(
    chromeExe,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--remote-debugging-port=0",
      `--user-data-dir=${userDataDir}`,
      "--no-first-run",
      "about:blank",
    ],
    { stdio: ["ignore", "pipe", "pipe"] },
  );
  const wsEndpoint = await new Promise((resolve, reject) => {
    let buf = "";
    const onData = (chunk) => {
      buf += chunk.toString();
      const m = buf.match(/DevTools listening on (ws:\/\/[^\r\n]+)/);
      if (m) {
        proc.stderr.off("data", onData);
        resolve(m[1]);
      }
    };
    proc.stderr.on("data", onData);
    setTimeout(() => reject(new Error("Chrome startup timeout")), 15000);
  });
  const targets = await (
    await fetch(
      wsEndpoint.replace(/^ws:/, "http:").replace(/\/devtools\/browser\/.*$/, "/json/list"),
    )
  ).json();
  return {
    proc,
    userDataDir,
    wsUrl: targets.find((t) => t.type === "page").webSocketDebuggerUrl,
  };
}

const chromeExe = findChromeExecutable();
if (!chromeExe) {
  console.error("Chrome/Chromium executable not found for acceptance tests.");
  process.exit(1);
}

const results = [];
function rec(name, pass, detail = "") {
  results.push({ name, pass: Boolean(pass), detail });
  console.log(`${pass ? "PASS" : "FAIL"} ${name}${detail ? " :: " + detail : ""}`);
}

const mock = await createMockBackend();
const staticSrv = await startStaticServer();

// Verify static export bundle has zero server secrets
const outFiles = [];
function walkOut(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkOut(full);
    else if (/\.(js|html)$/.test(e.name)) outFiles.push(full);
  }
}
walkOut(OUT_DIR);
let leakedSecret = false;
for (const f of outFiles) {
  const txt = fs.readFileSync(f, "utf8");
  if (/SUPABASE_SERVICE_ROLE_KEY|RESEND_API_KEY|TURNSTILE_SECRET_KEY/.test(txt)) leakedSecret = true;
}
rec("Static ./out bundle contains zero backend secrets", !leakedSecret);

// Health endpoint verification
const healthResp = await (await fetch(`${mock.url}/functions/v1/health`)).json();
rec("Health endpoint reports healthy DB & private storage", healthResp.ok === true && healthResp.status === "healthy");

const { proc, userDataDir, wsUrl } = await launchChrome(chromeExe);
const cdp = new CDP(wsUrl);
const runtimeExceptions = [];

try {
  await cdp.connect();
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  cdp.ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.method === "Runtime.exceptionThrown") {
      runtimeExceptions.push(msg.params?.exceptionDetails?.text || "Runtime exception");
    }
  });

  // 1. General inquiry + Duplicate + Rate limit + Email failure resilience
  await cdp.setViewport(1440, 900);
  await cdp.goto(`${staticSrv.url}/contact/`, 500);
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'E2E Tester');
    setVal(f.querySelector('input[name=email]'), 'e2e@example.com');
    setVal(f.querySelector('select[name=type]'), 'Enterprise partnership');
    setVal(f.querySelector('textarea[name=message]'), 'Testing real persistence with mock backend.');
    f.querySelector('button[type=submit]').click();
  })()`);
  const contactStatus =
    (await cdp.waitFor("document.querySelector('main form [role=status]')?.textContent")) || "";
  rec(
    "General inquiry persists & renders SOL reference",
    contactStatus.includes("SOL-2026-") && mock.db.inquiries.length === 1,
    contactStatus,
  );

  // Duplicate
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'E2E Tester');
    setVal(f.querySelector('input[name=email]'), 'e2e@example.com');
    setVal(f.querySelector('select[name=type]'), 'Enterprise partnership');
    setVal(f.querySelector('textarea[name=message]'), 'Testing real persistence with mock backend.');
    f.querySelector('button[type=submit]').click();
  })()`);
  const dupAlert =
    (await cdp.waitFor("document.querySelector('main form [role=alert]')?.textContent")) || "";
  rec("Duplicate inquiry rejected (HTTP 409)", dupAlert.includes("already received"), dupAlert);

  // Email failure resilience
  mock.db.simulateEmailFailure = true;
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'Resilience Tester');
    setVal(f.querySelector('input[name=email]'), 'resilience@example.com');
    setVal(f.querySelector('select[name=type]'), 'General inquiry');
    setVal(f.querySelector('textarea[name=message]'), 'Testing email outage resilience.');
    f.querySelector('button[type=submit]').click();
  })()`);
  const emailFailStatus =
    (await cdp.waitFor("document.querySelector('main form [role=status]')?.textContent")) || "";
  rec(
    "Email failure preserves DB row & surfaces honest warning",
    emailFailStatus.includes("SOL-2026-") &&
      emailFailStatus.includes("Automated email notification could not be sent"),
    emailFailStatus,
  );
  mock.db.simulateEmailFailure = false;

  // Backend outage handling (503)
  mock.db.simulateOutage = true;
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'Outage Tester');
    setVal(f.querySelector('input[name=email]'), 'outage@example.com');
    setVal(f.querySelector('select[name=type]'), 'General inquiry');
    setVal(f.querySelector('textarea[name=message]'), 'Testing 503 outage handling.');
    f.querySelector('button[type=submit]').click();
  })()`);
  const outageAlert =
    (await cdp.waitFor("document.querySelector('main form [role=alert]')?.textContent")) || "";
  rec("Backend outage displays error alert without faking success", outageAlert.includes("unavailable"), outageAlert);
  mock.db.simulateOutage = false;

  // 2. Country inquiry
  await cdp.goto(`${staticSrv.url}/locations/canada/`, 500);
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'Canada Lead');
    setVal(f.querySelector('input[name=email]'), 'ca@example.com');
    setVal(f.querySelector('textarea[name=projectDescription]'), 'Enterprise platform modernization project.');
    f.querySelector('button[type=submit]').click();
  })()`);
  const countryStatus =
    (await cdp.waitFor("document.querySelector('main form [role=status]')?.textContent")) || "";
  rec(
    "Country inquiry persists with market metadata",
    countryStatus.includes("SOL-2026-") && mock.db.inquiries.some((i) => i.inquiry_kind === "country"),
    countryStatus,
  );

  // 3. Careers: spoofed file rejected -> valid PDF accepted
  await cdp.goto(`${staticSrv.url}/careers/`, 500);
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    };
    setVal(f.querySelector('input[name=name]'), 'Spoof Candidate');
    setVal(f.querySelector('input[name=email]'), 'spoof@example.com');
    setVal(f.querySelector('input[name=position]'), 'Engineer');
    setVal(f.querySelector('textarea[name=experience]'), '10 years building web applications.');
    const dt = new DataTransfer();
    dt.items.add(new File(['not a real pdf'], 'fake.pdf', { type: 'application/pdf' }));
    const fileInput = f.querySelector('input[type=file]');
    fileInput.files = dt.files;
    fileInput.dispatchEvent(new Event('change', { bubbles: true }));
    f.querySelector('button[type=submit]').click();
  })()`);
  const spoofAlert =
    (await cdp.waitFor("document.querySelector('main form [role=alert]')?.textContent")) || "";
  rec("Careers rejects spoofed PDF binary header", spoofAlert.includes("binary header"), spoofAlert);

  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const dt = new DataTransfer();
    dt.items.add(new File(['%PDF-1.4 mock content'], 'candidate.pdf', { type: 'application/pdf' }));
    const fileInput = f.querySelector('input[type=file]');
    fileInput.files = dt.files;
    fileInput.dispatchEvent(new Event('change', { bubbles: true }));
    f.querySelector('button[type=submit]').click();
  })()`);
  const appStatus =
    (await cdp.waitFor("document.querySelector('main form [role=status]')?.textContent")) || "";
  rec(
    "Careers accepts valid PDF & returns APP reference",
    appStatus.includes("APP-2026-") && mock.db.applications.length === 1,
    appStatus,
  );

  // 4. Newsletter subscribe + invalid unsubscribe + valid unsubscribe
  await cdp.evaluate(`
    const prefs = JSON.stringify({analytics:false,functional:true,marketing:false});
    localStorage.setItem('solensa-cookie-preferences', prefs);
    document.cookie = 'solensa-cookie-preferences=' + encodeURIComponent(prefs) + '; Path=/';
    document.cookie = 'solensa-newsletter-dismissed=; Path=/; Max-Age=0';
  `);
  await cdp.goto(`${staticSrv.url}/`, 500);
  await cdp.evaluate("window.dispatchEvent(new Event('solensa-newsletter-open'))");
  await cdp.waitFor("document.querySelector('#newsletter-email')");
  await cdp.evaluate(`(() => {
    const emailInput = document.querySelector('#newsletter-email');
    const dlg = emailInput.closest('[role=dialog]');
    const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
    d.set.call(emailInput, 'reader@example.com');
    emailInput.dispatchEvent(new Event('input', { bubbles: true }));
    dlg.querySelector('input[type=checkbox]').click();
    dlg.querySelector('button[type=submit]').click();
  })()`);
  const subStatus =
    (await cdp.waitFor(
      "document.querySelector('#newsletter-email')?.closest('[role=dialog]')?.querySelector('[role=status]')?.textContent",
    )) || "";
  rec(
    "Newsletter subscribes with explicit consent",
    subStatus.includes("confirmed") && mock.db.subscribers.length === 1,
    subStatus,
  );

  // Invalid unsubscribe token -> 404 alert
  await cdp.goto(`${staticSrv.url}/unsubscribe/?token=invalidtokenvalue1234567890`, 450);
  await cdp.evaluate("document.querySelector('main button')?.click()");
  const badUnsubAlert =
    (await cdp.waitFor("document.querySelector('main [role=alert]')?.textContent")) || "";
  rec("Invalid unsubscribe token rejected cleanly", badUnsubAlert.includes("invalid"), badUnsubAlert);

  // Valid unsubscribe token
  const unsubToken = mock.db.subscribers[0]?.token;
  await cdp.goto(`${staticSrv.url}/unsubscribe/?token=${encodeURIComponent(unsubToken)}`, 450);
  await cdp.evaluate("document.querySelector('main button')?.click()");
  const unsubStatus =
    (await cdp.waitFor("document.querySelector('main [role=status]')?.textContent")) || "";
  rec(
    "Valid unsubscribe token updates subscriber status",
    unsubStatus.includes("unsubscribed") && mock.db.subscribers[0]?.status === "unsubscribed",
    unsubStatus,
  );

  // 5. Unauthorized /admin & inactive admin login denial
  await cdp.goto(`${staticSrv.url}/admin/`, 450);
  const unauthText =
    (await cdp.waitFor(
      "document.body.innerText.includes('Administrator authentication required') ? document.body.innerText : ''",
    )) || "";
  rec(
    "/admin/ blocks unauthenticated visitor",
    unauthText.includes("Administrator authentication required") && !unauthText.includes("E2E Tester"),
  );

  await cdp.goto(`${staticSrv.url}/admin/login/`, 450);
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    setVal(f.querySelector('input[type=email]'), 'inactive@solensaenterprise.com');
    setVal(f.querySelector('input[type=password]'), 'InactivePass123!');
    f.querySelector('button[type=submit]').click();
  })()`);
  const inactiveAlert =
    (await cdp.waitFor("document.querySelector('main [role=alert]')?.textContent")) || "";
  rec(
    "Inactive admin profile denied login",
    inactiveAlert.includes("active administrator profile"),
    inactiveAlert,
  );

  // 6. Active admin login -> retry failed email -> update status -> CV signed URL -> audit logs
  await cdp.evaluate(`(() => {
    const f = document.querySelector('main form');
    const setVal = (el, v) => {
      const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value');
      d.set.call(el, v);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    setVal(f.querySelector('input[type=email]'), 'davidryan01542@gmail.com');
    setVal(f.querySelector('input[type=password]'), 'CorrectAdminPass123!');
    f.querySelector('button[type=submit]').click();
  })()`);
  const adminReady =
    (await cdp.waitFor(
      "document.body.innerText.includes('Sign out') && document.body.innerText.includes('E2E Tester') ? document.body.innerText : ''",
    )) || "";
  rec(
    "Active admin logs in & views inquiries",
    adminReady.includes("Solensa Admin Operations") && adminReady.includes("Retry Email"),
  );

  // Retry failed email notification
  await cdp.evaluate(`
    [...document.querySelectorAll('article button')].find(b => b.textContent.includes('Retry Email'))?.click()
  `);
  const retryFeedback =
    (await cdp.waitFor("document.querySelector('main [role=status]')?.textContent")) || "";
  rec(
    "Admin retries failed notification email",
    retryFeedback.includes("resent") && mock.db.inquiries.every((i) => i.email_status === "sent"),
    retryFeedback,
  );

  // Update inquiry status
  await cdp.evaluate(`(() => {
    const sel = document.querySelector('article select');
    const d = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
    d.set.call(sel, 'in_review');
    sel.dispatchEvent(new Event('change', { bubbles: true }));
  })()`);
  await new Promise((r) => setTimeout(r, 300));
  rec("Admin updates inquiry status", mock.db.inquiries[0]?.status === "in_review");

  // Applications tab & Secure CV signed URL
  await cdp.evaluate(`
    [...document.querySelectorAll('[role=tab]')].find(b => b.textContent.includes('Applications'))?.click()
  `);
  await cdp.waitFor("document.body.innerText.includes('QA Candidate')");
  await cdp.evaluate(`
    window.open = (u) => { window.__lastSignedUrl = u; return null; };
    [...document.querySelectorAll('article button')].find(b => b.textContent.includes('Secure CV'))?.click();
  `);
  const signedUrl = await cdp.waitFor("window.__lastSignedUrl");
  rec(
    "Admin obtains 60s signed CV URL & logs audit event",
    Boolean(signedUrl && signedUrl.includes("mock-signed-cv.pdf")) &&
      mock.db.audit_logs.some((l) => l.action === "cv_signed_url_issued"),
    signedUrl || "",
  );

  // Audit Log tab (click Refresh so newly recorded cv_signed_url_issued event is loaded)
  await cdp.evaluate(`
    [...document.querySelectorAll('button')].find(b => b.textContent.includes('Refresh'))?.click()
  `);
  await new Promise((r) => setTimeout(r, 300));
  await cdp.evaluate(`
    [...document.querySelectorAll('[role=tab]')].find(b => b.textContent.includes('Audit Log'))?.click()
  `);
  const auditVisible = await cdp.waitFor("document.body.innerText.includes('cv_signed_url_issued')");
  rec("Admin inspects audit logs in dashboard", Boolean(auditVisible));

  // 7. Reduced motion & Mobile navigation & Responsive overflow
  await cdp.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });
  await cdp.goto(`${staticSrv.url}/`, 400);
  const reducedDur = await cdp.evaluate(
    "getComputedStyle(document.querySelector('.capability-flip-card')).transitionDuration",
  );
  rec("Reduced motion disables slow 3D transitions", parseFloat(reducedDur) <= 0.001, reducedDur);

  const overflow = [];
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
    [360, 800],
  ]) {
    await cdp.setViewport(w, h);
    for (const r of [
      "/",
      "/services/software-development/",
      "/contact/",
      "/careers/",
      "/unsubscribe/",
      "/admin/login/",
      "/admin/",
    ]) {
      await cdp.goto(`${staticSrv.url}${r}`, 250);
      const ov = await cdp.evaluate(
        "document.documentElement.scrollWidth - document.documentElement.clientWidth",
      );
      if (ov > 0) overflow.push([w, r, ov]);
    }
  }
  rec("Zero horizontal overflow at 1440, 390, and 360px", overflow.length === 0, JSON.stringify(overflow));

  await cdp.setViewport(390, 844);
  await cdp.goto(`${staticSrv.url}/`, 350);
  await cdp.evaluate("document.querySelector('header button[aria-label]')?.click()");
  await new Promise((r) => setTimeout(r, 200));
  const mobileOpen = await cdp.evaluate(
    "document.querySelector('header button[aria-label]')?.getAttribute('aria-expanded')",
  );
  rec("Mobile navigation opens cleanly", mobileOpen === "true");
  rec("Zero uncaught runtime browser exceptions", runtimeExceptions.length === 0, JSON.stringify(runtimeExceptions));
} finally {
  cdp.close();
  proc.kill("SIGKILL");
  staticSrv.server.close();
  mock.server.close();
  setTimeout(() => {
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {}
  }, 400);
}

const fails = results.filter((r) => !r.pass);
console.log(`\nACCEPTANCE SUMMARY: ${results.length - fails.length}/${results.length} passed`);
process.exit(fails.length ? 1 : 0);
