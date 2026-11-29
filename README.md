# Aswin R — Developer portfolio

A static Next.js portfolio with a homepage and six technical case studies. Each project has a repository-backed narrative, an explorable architecture and a documented evidence trail.

## Local setup

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
```

Open the Local URL printed by Next.js. To check the static production export:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The preview server serves `out/` on `http://127.0.0.1:3000`. Set `PORT` to use another port. No API credentials or project backends are needed.

## Content editing

- Edit `src/content/profile.ts` for the biography, contact information, portrait, education, availability, journey, certifications and current interests.
- Place an approved portrait or résumé in `public/` and reference it by a root-relative path, such as `/media/portrait.webp`. Keep the optional fields empty until the information is ready to publish.
- Edit `src/content/projects.ts` for the six project entries. The registry drives the homepage, case-study routes, command search, next-project links, sitemap and sharing cards.
- Set `order` to a unique number and `featured` to control the larger work entries. The default flagship pair is AEGIS and REDFIRST.
- Set `repository`, `commit` and `sources` to the reviewed GitHub snapshot. Set `verified` to the date of the source review. Keep statuses, features, evidence, limitations and attribution consistent with that snapshot.
- Use `architecture` for ordered steps and optional `planned` or `unverified` integration markers. For parallel or optional branches, describe the relationship in `architectureNote`.
- Store cleared local screenshots in `public/media/`. Include dimensions, descriptive alt text, captions and attribution. Use `demo` and `release` only when their destinations have been checked.
- Update the matching editorial visual in `src/components/visuals.tsx` when the architecture changes. The diagram’s visible caption identifies it as an illustration.

## Deployment

For Netlify, use the checked-in `netlify.toml` and a project base directory pointing here. For Vercel, set this folder as the project root and use the checked-in `vercel.json`. Both build with `npm run build` and publish `out/`.

Hosting references are available in the [Netlify framework guide](https://docs.netlify.com/build/frameworks/overview/#nextjs) and [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json).

The production HTTPS origin supplies canonical URLs, absolute social metadata and the sitemap. Vercel can supply that origin and the production environment automatically. Set `SITE_URL` to override the origin. On other hosts, set `SITE_INDEXABLE=true` for a site intended for public indexing. Use `SITE_INDEXABLE=false` to disable indexing explicitly. `.env.example` documents the settings. The build generates seven local 1200 × 630 sharing images from the project registry.

## Design and verification

- [Design system](docs/design-system.md)
- [Reference audit](docs/reference-audit.md)
- [Repository research](docs/repository-research.md)
- [QA results](docs/qa.md)
- [Personal information checklist](docs/missing-information.md)

The portfolio’s ScreenSaathi captures are sourced from the project repository and attributed under the accompanying [MIT license](public/media/screensaathi/LICENSE.txt).
