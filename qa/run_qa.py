#!/usr/bin/env python3
"""
End-to-end QA suite for the static export in ./out (run `npm run build` first).
Requires: pip install playwright && playwright install chromium
Optional: AXE_PATH=/path/to/axe.min.js enables the accessibility scan.
Usage:    python3 qa/run_qa.py            -> prints PASS/FAIL lines, writes qa/results.json
"""
import http.server, json, os, socketserver, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "out"))
HOST = "127.0.0.1"
VIEWPORTS = [320, 375, 430, 768, 1024, 1440, 1920]
BROWSER_NAVIGATION_LIMIT = 10
RESULTS = []

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=ROOT, **k)
    def log_message(self, *a): pass
    def handle(self):
        try: super().handle()
        except Exception: pass

def rec(group, name, ok, detail=""):
    RESULTS.append({"group": group, "name": name, "pass": bool(ok), "detail": detail})
    print(("PASS" if ok else "FAIL"), f"[{group}]", name, detail)

def routes():
    out = []
    for root, _, files in os.walk(ROOT):
        if "index.html" in files and "_next" not in root:
            rel = os.path.relpath(root, ROOT)
            out.append("/" if rel == "." else f"/{rel}/")
    return sorted(out)

def dismiss_banners(pg):
    for label in ("Reject Non-Essential", "Not now"):
        pg.wait_for_timeout(250)
        b = pg.get_by_role("button", name=label)
        if b.count() and b.first.is_visible(): b.first.click()

def main():
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.ThreadingTCPServer((HOST, 0), Handler)
    base_url = f"http://{HOST}:{srv.server_address[1]}"
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    R = routes()
    known = set(R)
    static_ok = {"/sitemap.xml", "/robots.txt", "/favicon.ico", "/icon.svg"}
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
        errs, hrefs, bad_status, no_h1, ext_fail = [], set(), [], [], []

        def watch(page):
            page.on("console", lambda m: errs.append((page.url, m.text[:160])) if m.type == "error" and "ERR_NAME_NOT_RESOLVED" not in m.text else None)
            page.on("pageerror", lambda e: errs.append((page.url, str(e)[:160])))
            page.on("response", lambda r: errs.append((page.url, f"HTTP {r.status} {r.url}")) if r.status >= 400 and r.url.startswith(base_url) and not r.url.endswith("/404/") else None)

        watch(pg)
        navigations = 0

        def goto_main(url, **kwargs):
            nonlocal b, ctx, pg, navigations
            if navigations and navigations % BROWSER_NAVIGATION_LIMIT == 0:
                ctx.close()
                b.close()
                b = p.chromium.launch()
                ctx = b.new_context(viewport={"width": 1440, "height": 900})
                pg = ctx.new_page()
                watch(pg)
            response = pg.goto(url, **kwargs)
            navigations += 1
            return response

        for r in R:
            resp = goto_main(base_url + r, wait_until="load"); pg.wait_for_timeout(120)
            if resp.status != 200: bad_status.append((r, resp.status))
            if pg.locator("h1").count() != 1: no_h1.append(r)
            hrefs.update(pg.evaluate("[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href'))"))
        rec("routes", f"all {len(R)} exported routes return HTTP 200", not bad_status, str(bad_status[:5]))
        rec("routes", "every route has exactly one <h1>", not no_h1, str(no_h1[:5]))
        rec("console", "no console/page errors or failed same-origin requests (external image DNS excluded)", not errs, str(errs[:3]))
        broken = []
        for h in sorted(hrefs):
            if h.startswith(("http", "mailto:", "tel:", "#")): continue
            path = h.split("#")[0].split("?")[0]
            if not path.endswith("/"): path += "/"
            if path not in known and h.split("#")[0] not in static_ok: broken.append(h)
        rec("links", f"all {len(hrefs)} unique internal hrefs resolve to a route", not broken, str(broken[:8]))
        rec("links", "no placeholder href=\"#\" links", "#" not in hrefs)
        # canonical sanity
        canon_bad = []
        for r in ["/", "/landing/", "/locations/canada/", "/businesses/", "/sitemap/"]:
            goto_main(base_url + r, wait_until="load")
            c = pg.evaluate("document.querySelector('link[rel=canonical]')?.href||''")
            if "/en/" in c: canon_bad.append((r, c))
        rec("seo", "canonical URLs point at existing paths (no /en/ prefix)", not canon_bad, str(canon_bad))

        # responsive
        sample = ["/", "/about/", "/blog/", "/businesses/", "/businesses/software-development/", "/careers/", "/contact/",
                  "/landing/", "/leadership/", "/leadership/ali-hamza/", "/locations/", "/locations/canada/", "/technology/",
                  "/technology/ai-applications/", "/sitemap/", "/faq/", "/404/"] + [r for r in R if r.startswith("/services/") and r.count("/") == 4][:2]
        over = []
        for r in sample:
            for w in VIEWPORTS:
                goto_main(base_url + r, wait_until="load"); pg.set_viewport_size({"width": w, "height": 800}); pg.wait_for_timeout(100)
                o = pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
                if o > 0: over.append((r, w, o))
        rec("responsive", f"no horizontal overflow on {len(sample)} routes x {len(VIEWPORTS)} viewports ({len(sample)*len(VIEWPORTS)} checks)", not over, str(over[:6]))
        ctx.close()

        # consent + newsletter dialogs
        ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
        pg.goto(base_url + "/", wait_until="load"); pg.wait_for_timeout(500)
        dlg = pg.get_by_role("dialog")
        rec("dialogs", "cookie dialog shown on first visit", dlg.count() == 1 and dlg.first.is_visible())
        rec("dialogs", "focus moves into the cookie dialog on open", pg.evaluate("!!document.activeElement.closest('[role=dialog]')"))
        for _ in range(12): pg.keyboard.press("Tab")
        rec("dialogs", "Tab focus stays trapped inside the dialog", pg.evaluate("!!document.activeElement.closest('[role=dialog]')"))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        rec("dialogs", "Escape closes the cookie dialog", pg.get_by_role("dialog").count() == 0)
        pg.reload(wait_until="load"); pg.wait_for_timeout(500)
        pg.get_by_role("button", name="Reject Non-Essential").click(); pg.wait_for_timeout(300)
        rec("dialogs", "Reject saves the preference cookie", "solensa-cookie-preferences" in pg.evaluate("document.cookie"))
        rec("dialogs", "newsletter dialog opens after consent", pg.get_by_role("dialog").count() == 1)
        rec("dialogs", "focus moves into the newsletter dialog", pg.evaluate("!!document.activeElement.closest('[role=dialog]')"))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        rec("dialogs", "Escape closes the newsletter dialog", pg.get_by_role("dialog").count() == 0)
        pg.reload(wait_until="domcontentloaded")
        rec("dialogs", "returning visitor: no dialog in DOM at first paint", not pg.evaluate("!!document.querySelector('[role=dialog]')"))
        pg.wait_for_timeout(500)
        rec("dialogs", "returning visitor: dialog stays closed after hydration", pg.get_by_role("dialog").count() == 0)

        # forms
        pg.goto(base_url + "/contact/", wait_until="load"); dismiss_banners(pg)
        form = pg.locator("main form").first
        posts = []; pg.on("request", lambda r: posts.append(r.url) if r.method == "POST" else None)
        form.get_by_role("button", name="Submit inquiry").click()
        rec("forms", "empty submit is blocked by required-field validation", form.get_by_role("alert").count() == 0 and form.get_by_role("status").count() == 0)
        form.locator("input[name=name]").fill("QA Tester"); form.locator("input[name=email]").fill("not-an-email")
        form.locator("select[name=type]").select_option(index=1); form.locator("textarea[name=message]").fill("Hello")
        form.get_by_role("button", name="Submit inquiry").click()
        rec("forms", "invalid email is rejected", form.get_by_role("alert").count() == 0 and form.get_by_role("status").count() == 0)
        form.locator("input[name=email]").fill("qa@example.com")
        form.get_by_role("button", name="Submit inquiry").click(); pg.wait_for_timeout(400)
        txt = (form.get_by_role("alert").first.inner_text() if form.get_by_role("alert").count() else "")
        rec("forms", "no endpoint configured: form reports submission unavailable (does not claim success)", "not available" in txt and pg.get_by_text("Thank you").count() == 0, txt)
        pg.route("**/mock-endpoint", lambda route: route.fulfill(status=200, body="{}", headers={"content-type": "application/json"}))
        # endpoint-configured path is verified in a dedicated build; see TEST_RESULTS.md
        # mobile navigation
        m = b.new_context(viewport={"width": 375, "height": 800}); mp = m.new_page()
        mp.goto(base_url + "/", wait_until="load"); dismiss_banners(mp)
        mp.get_by_role("button", name="Open menu").click(); mp.wait_for_timeout(300)
        rec("nav", "mobile menu opens (aria-expanded=true)", mp.get_by_role("button", name="Open menu").count() == 0 or mp.evaluate("[...document.querySelectorAll('header button')].some(b=>b.getAttribute('aria-expanded')==='true')"))
        mp.goto(base_url + "/this-route-does-not-exist/", wait_until="load")
        rec("nav", "unknown URL renders the custom 404 page", mp.locator("h1").count() == 1 and "404" in mp.content() or "not found" in mp.content().lower())
        # services filter
               # services filter
        sp = b.new_page(viewport={"width": 1440, "height": 900})
        sp.goto(base_url + "/businesses/", wait_until="load")
        dismiss_banners(sp)

        before = sp.locator("main a").count()
        btns = sp.locator("[role=group] button")

        if btns.count() > 1:
            btns.nth(1).click()
            sp.wait_for_timeout(300)

            after = sp.locator("main a").count()

            rec(
                "interaction",
                "service filter changes the visible list",
                after != before,
                f"links before={before} after={after}"
            )
        else:
            rec(
                "interaction",
                "service filter changes the visible list",
                False,
                "Filter buttons not found"
            )
        # accessibility (axe)
        axe = os.environ.get("AXE_PATH")
        if axe and os.path.exists(axe):
            ap = b.new_page(viewport={"width": 1440, "height": 900})
            summary = {}
            axe_pages = ["/", "/about/", "/contact/", "/businesses/", "/careers/", "/blog/", "/locations/canada/", "/sitemap/", "/faq/", "/leadership/ali-hamza/",
                         "/blog/applied-ai-in-business/", "/insights/", "/insights/applied-ai-in-business/", "/businesses/software-development/", "/technology/",
                         "/technology/ai-applications/", "/leadership/", "/locations/", "/landing/", "/legal/privacy-policy/", "/research/", "/our-vision/", "/404/", "/privacy/"]
            axe_pages += [r for r in R if r.startswith("/services/") and r.count("/") == 4][:2]
            for r in axe_pages:
                ap.goto(base_url + r, wait_until="load"); dismiss_banners(ap); ap.add_script_tag(path=axe)
                res = ap.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>({id:v.id,impact:v.impact,n:v.nodes.length})))")
                summary[r] = res
            ser = {k: v for k, v in summary.items() if any(x["impact"] in ("serious", "critical") for x in v)}
            json.dump(summary, open(os.path.join(os.path.dirname(__file__), "axe.json"), "w"), indent=1)
            rec("a11y", "axe-core: no serious/critical WCAG 2.2 A/AA violations on 26 pages (images unreachable offline excluded)", not ser, json.dumps({k: [x for x in v if x['impact'] in ('serious','critical')] for k, v in ser.items()})[:400])
        b.close()
    json.dump(RESULTS, open(os.path.join(os.path.dirname(__file__), "results.json"), "w"), indent=1)
    fails = [r for r in RESULTS if not r["pass"]]
    print(f"\n{len(RESULTS)-len(fails)}/{len(RESULTS)} passed"); sys.exit(1 if fails else 0)

if __name__ == "__main__": main()
