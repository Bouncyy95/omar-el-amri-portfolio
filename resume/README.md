# Resume source

`build.mjs` regenerates `src/assets/EL_AMRI_OMAR_Resume.pdf` (the file behind the
website's "Download Resume" buttons) from the HTML template inside the script.

## Edit

Open `build.mjs` and change the text in the `html` template (profile, jobs,
bullets, languages). `photo.jpg` is the CV photo; replace it with another
~470×700 JPEG to swap the picture.

## Build

```sh
npm i --no-save playwright-core   # once per machine; uses installed Chrome
node resume/build.mjs             # writes src/assets/EL_AMRI_OMAR_Resume.pdf
```

If Chrome isn't installed, use `npm i --no-save playwright` and
`npx playwright install chromium` instead.

The script prints `OK: 1 page` on success; a WARNING means the content
overflowed to a second page — tighten spacing or shorten text. It also prints
`overflow [...]` — anything listed there besides the photo `<img>` (which is
clipped by design) sticks out of the page horizontally.

Fonts (Alegreya, OFL license) and Font Awesome icons (CC BY 4.0) are vendored
in `fonts/` and `icons/` so the build is self-contained. After rebuilding,
commit the changed PDF; the site bundles it from `src/assets/`.
