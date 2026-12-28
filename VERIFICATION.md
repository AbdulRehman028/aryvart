# Standalone extraction verification

Verified locally on 28 December 2026.

## Extraction checks

Aryvart was extracted into this independent repository from `WebREdesign/apps/aryvart` and the shared source it used. The editorial European visual design, 3D delivery-network animation, bilingual English and review-gated French routes, document-navigation locale switcher, independent product directory and all 10 English + 10 French content URLs were preserved. ViryCloud and CloudNausor page implementations, offshore staffing offers and workspace imports were removed. Footer ecosystem links remain external references.

| Check                                    | Result                                                                            |
| ---------------------------------------- | --------------------------------------------------------------------------------- |
| Self-contained install and lockfile      | Passed (`pnpm@10.33.4`, Node.js `24.x`)                                           |
| Source/configuration boundary audit      | Passed: 48 files, no parent imports or workspace dependencies                     |
| Installed runtime dependency locations   | All resolve inside this repository                                                |
| ESLint                                   | Passed without warnings                                                           |
| TypeScript and generated route types     | Passed                                                                            |
| Unit/component/security/transport tests  | 25 passed (including `ARYVART_FRENCH_APPROVED` indexing and sitemap gating)       |
| Independent production build             | Passed (26 static/dynamic routes compiled cleanly across `/en` and `/fr`)         |
| Browser tests: Chromium, Firefox, WebKit | 15 passed; none failed, skipped or flaky                                          |
| Content routes                           | All 10 English routes verified (HTTP 200); `/en/staffing` and `/es` return 404    |
| French review edition                    | EN -> FR switch, `<html lang="fr">`, `noindex` robots meta and `/fr/contact` pass |
| Accessibility                            | No axe violations in the tested homepage and contact journeys                     |
| Responsive layouts                       | No horizontal overflow at tested 320, 390, 768 and 1440px widths                  |
| Git exclusions                           | Dependencies, build output, environment files and test results ignored            |

The browser suite uses this repository's production server on port 3500 and stops it afterwards. The original preview on port 3000 was preserved. Browser screenshots and the machine-readable report are generated in ignored `test-results/`.

This is local verification, not a production deployment. Configure the contact webhook, review legal/privacy details, approve French translations (`ARYVART_FRENCH_APPROVED=true` only after business review) and set the public canonical origin before public release. No external Git remote was created or pushed.
