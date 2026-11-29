# Verification results

Tested 29 November 2026 against the Next.js development server and local static production export.

| Check | Result |
| --- | --- |
| Production build, TypeScript and ESLint | Passed. The export includes the homepage and all six case-study routes. |
| Responsive layout | Opened all seven routes at 320, 390, 820, 1440 and 1920 CSS pixels. No horizontal document overflow, missing page headings or broken loaded images in the 35-page matrix. |
| Desktop and mobile navigation | Work anchor and active marker updated. Mobile Contact navigation closed the menu and landed on its anchor. Footer link returned to the top. |
| Command palette | Ctrl+K opened the dialog. Search, arrow navigation and Enter opened PR Mentor. Tab reached the close button, and Escape dismissed the dialog and restored trigger focus. |
| Theme and architecture | Theme persisted across reload. Keyboard activation selected the AEGIS policy node and updated its explanation. |
| Console and media | No console errors in the browser smoke checks. The ScreenSaathi case study rendered its preview images, and all five WebP files are present in the export. |
| External links | All 39 distinct website, GitHub and release links emitted in portfolio HTML returned HTTP 200 after following redirects. This includes the six authorized repositories and both ScreenSaathi upstream links. |
| SEO and export | Verified seven canonical URLs, seven 1200 × 630 PNG sharing assets, structured data, seven sitemap entries, and robots metadata. An unknown path returned 404. |

## Lighthouse lab measurements

Lighthouse 12.8.2, Chrome mobile simulation, local production export with compression and public indexing enabled. Private hosting uses the same app with indexing disabled.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Homepage | 91 | 100 | 100 | 100 | 1.9 s | 0.000 |
| AEGIS case study | 99 | 100 | 100 | 100 | 1.8 s | 0.001 |

The homepage missed the 95 performance target in this run. Total blocking time was 350 ms. Scores are local lab results and can vary by machine and connection. Screen-reader and physical-device testing remain outside this verification.

## Screenshots

- [Desktop homepage](screenshots/portfolio-desktop.jpg)
- [Mobile homepage](screenshots/portfolio-mobile.jpg)
- [Selected work](screenshots/portfolio-selected-work.jpg)
- [AEGIS case study](screenshots/portfolio-aegis.jpg)
- [ScreenSaathi mobile case study](screenshots/portfolio-screensaathi-mobile.jpg)
- [Dark theme](screenshots/portfolio-dark.jpg)

The reference captures are under the same folder with a `reference-` prefix. The reference uses a full-bleed visual hero and a dark reading surface. The finished site keeps the architecture-first case-study structure and uses its own light-first editorial layout, illustrations, attribution and interactive diagrams.
