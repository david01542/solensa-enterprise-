# Validation and regression report — Category 1

## Automated validation

| Check | Result |
|---|---|
| Production build (`npm run build`) | Passed |
| Route count generated | 246 static pages |
| TypeScript compilation | Passed as part of the production build |
| Lint (`npm run lint`) | Passed |
| Automated tests (`npm test`) | 6 passed, 0 failed |
| Browser/device visual checks | Not run in this pass |

## Regression scope reviewed

- The Category 1 division branch runs before legacy category destination handling.
- The Category 1 service detail branch is conditional on both division and an existing Category 1 content entry.
- Fallback service rendering remains the existing `ServiceTemplate` for other services.
- No catalogue generation, market configuration, contact backend, shared navigation or shared template was edited.
- Existing fluid animation and market notice components are reused.
- The seven names and service slugs match the current Category 1 catalogue.
- Build output explicitly lists `/services/digital-transformation` and all seven Category 1 detail routes.

## Limitations

Build success, if confirmed above, only establishes that Next.js can compile and generate the application in this environment. It does not establish cross-browser correctness, actual animation smoothness on lower-end devices, live URL behavior, market-specific visibility, accessibility conformance or publication readiness. Those checks remain required before release.

## Refinement follow-up — 2026-12-23

| Check | Result |
|---|---|
| `npm run lint` | Passed |
| `npm test` | 6 passed, 0 failed |
| `npm run build` | Passed; 246 static pages generated |
| Local browser responsive check | Passed for the category page and all seven detail routes at 1440×900 and 390×844; HTTP 200, exactly one main `h1`, no horizontal overflow and no page errors |
| Metadata sample check | All eight routes have a description and canonical URL; titles are unique and append the Solensa site name once |

The browser check used the locally generated static export with reduced-motion preference enabled. It is not a production or live-site test. It did not validate screen readers, physical devices, browser compatibility, field performance or deployed market behavior. All publication, owner, evidence and permission gates remain open.
