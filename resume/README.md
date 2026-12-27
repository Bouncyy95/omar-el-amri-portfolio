# Resume source

`build.mjs` regenerates both CV PDFs in `src/assets/` from the `CONTENT`
objects in `content.mjs` (the files behind the website's download buttons):

- `EL_AMRI_OMAR_Resume.pdf` — English (`CONTENT.en`)
- `EL_AMRI_OMAR_Lebenslauf.pdf` — German (`CONTENT.de`)

## Edit

Open `content.mjs` and change the strings in `CONTENT.en` and `CONTENT.de` —
keep them in sync (same shape: profile, skills, jobs, education, languages).
Shared tech/skill lists live once in `SKILL_P`; shared URLs in `U`. `photo.jpg`
is the CV photo; replace it with another ~470×700 JPEG to swap the picture.

Each language has a `squeeze`: a small CSS override that tightens spacing to keep
it on one page. German prose runs longer, so its override does more. The English
page is nearly full, so adding a line there means adjusting `squeeze` or cutting text.

## Build

```sh
npm i --no-save playwright-core   # once per machine; uses installed Chrome
node resume/build.mjs             # writes both PDFs into src/assets/
```

If Chrome isn't installed, use `npm i --no-save playwright` and
`npx playwright install chromium` instead.

The script prints `OK [en]` / `OK [de]` per language on success and exits
non-zero if either overflows to a second page (`WARNING [..]`) — tighten its
`squeeze` or shorten text. It also prints `[..] overflow [...]` for anything
sticking out horizontally (the photo `<img>` is excluded; it is clipped by
design).

Fonts (Alegreya, OFL license) and Font Awesome icons (CC BY 4.0) are vendored
in `fonts/` and `icons/` so the build is self-contained. After rebuilding,
commit the changed PDFs; the site bundles them from `src/assets/`.

## Tailored CVs

The job assistant in `~/job-assistant` imports `content.mjs` to build a CV tailored
to each job. After changing the CV here, run `node build.mjs` and `./n8n.sh import`
there so tailored CVs use the new content.
