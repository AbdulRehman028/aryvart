# Verification

Redesign checked locally on 28 December 2026. This is not a production deployment.

| Check                                        | How to repeat it                                                                     |
| -------------------------------------------- | ------------------------------------------------------------------------------------ |
| Repository boundary, lint, types, unit tests | `pnpm check:boundary`, `pnpm lint`, `pnpm typecheck`, `pnpm test`                    |
| Production build                             | `pnpm build`                                                                         |
| Browser journeys                             | `pnpm test:e2e` in Chromium, Firefox and WebKit                                      |
| Accessibility                                | axe on all 10 English and 10 French pages, in the browser tests                      |
| Layout                                       | No sideways scrolling at 320px on all 20 pages; homepage also at 390, 768 and 1440px |
| Still and 3D ring                            | Opening poses differ by under 1% of pixels at 1585px and 390px wide                  |

Run one browser per server with one worker. Heavier parallel runs caused timeouts on the development computer.

Not tested on physical phones.

## Before launch

- Set `CONTACT_WEBHOOK_URL`. Until then the form reports that enquiries cannot be sent.
- Have the Privacy Policy and Terms of Service reviewed, and add the registered company details.
- Approve the redrawn logo, the English copy and the platform logos.
- Review the French edition, then set `ARYVART_FRENCH_APPROVED=true`. It stays hidden from search engines until then.
