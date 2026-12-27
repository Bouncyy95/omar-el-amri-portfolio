# Omar El Amri — Portfolio

Personal portfolio for mobile engineer Omar El Amri, built with React, TypeScript, Vite, and Tailwind CSS.

One page: an introduction with the current StayOrb project, work history with six apps (full cards for the recent ones, compact cards for the older ones, each screenshot expandable), skills grouped by area with the projects that used them, education and languages, and contact details. Both CVs (English resume and German Lebenslauf) are downloadable.

## Run locally

Use Node.js 22.12 or newer (verified with Node.js 24).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The portfolio does not require an API key.

## Check and build

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Content and assets

- Work history and project content: `src/components/Projects.tsx`
- Introduction and profile data: `src/data/portfolioData.ts`
- Skills: `src/components/Skills.tsx`; education and languages: `src/components/Education.tsx`; contact: `src/components/Sections.tsx`
- Project images: `src/assets/images/`
- CV PDFs: `src/assets/EL_AMRI_OMAR_Resume.pdf` and `src/assets/EL_AMRI_OMAR_Lebenslauf.pdf`, generated from `resume/` (see `resume/README.md`)
- Font: Inter, self-hosted from `src/assets/fonts/` (OFL license)
- Shared styles (theme colors, `.card`, `.btn`): `src/index.css`
- Icons, `robots.txt`, `sitemap.xml`, and the social preview image: `public/`
- Security and caching headers: `vercel.json`. The Content-Security-Policy only allows same-origin scripts, fonts, and requests; Vercel Analytics is same-origin, so it needs no exception. Extend the policy when adding an external service.
