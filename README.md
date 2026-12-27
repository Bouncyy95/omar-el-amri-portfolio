# Omar El Amri — Portfolio

Personal portfolio for mobile engineer Omar El Amri, built with React, TypeScript, Vite, and Tailwind CSS.

One page: an introduction with the current StayOrb project, work history with six apps (each card in the app's own colours, with screens to swipe through and open full size), skills grouped by area with links to the projects that used them, education and languages, and contact details. Both CVs (English resume and German Lebenslauf) are downloadable.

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

- Work history and projects (text, links, colours, screens): `src/data/projects.ts`
- Introduction and profile data: `src/data/portfolioData.ts`
- Skills: `src/components/Skills.tsx`; education and languages: `src/components/Education.tsx`; contact: `src/components/Contact.tsx`
- App screens: `src/assets/screens/`. StayOrb screens also have a 400px-wide copy for small sizes. The original banners most of the other screens were cut from are in `src/assets/images/`; the page does not use them.
- CV PDFs: `src/assets/EL_AMRI_OMAR_Resume.pdf` and `src/assets/EL_AMRI_OMAR_Lebenslauf.pdf`, generated from `resume/` (see `resume/README.md`)
- Font: Inter, self-hosted from `src/assets/fonts/` (OFL license)
- Shared styles (theme colors, `.section`, `.btn`, `.phone`, `.reveal`): `src/index.css`
- Icons, `robots.txt`, `sitemap.xml`, and the social preview image: `public/`
- Security and caching headers: `vercel.json`. The Content-Security-Policy only allows same-origin scripts, fonts, and requests; Vercel Analytics is same-origin, so it needs no exception. Extend the policy when adding an external service.
