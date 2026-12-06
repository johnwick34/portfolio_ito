# Razaul Ibna Bari (Ifty) — Portfolio

A multi-file static site: plain HTML/CSS/JS, no build step required.

## Structure
```
index.html           → page markup
css/styles.css       → all styling (colour tokens at the top, neon theme at the bottom)
js/data.js           → ALL editable content lives here (skills, projects, socials, resume, theme colours)
js/three-scene.js    → the Three.js 3D hero scene
js/bg-scene.js       → ambient decorative Three.js canvases behind several sections
js/main.js           → rendering + interactions (nav, theme switch, scroll, form, tilt effects)
assets/              → profile.jpeg, resume PDF, gallery/ images
```

## Run it locally
Open `index.html` in a browser. If your browser blocks anything when opened from disk, run
`python3 -m http.server` in this folder and visit `http://localhost:8000`.
Three.js and Google Fonts load from CDNs, so an internet connection is needed for the full visual experience.

## Themes
- **Default** — the original white + orange look.
- **Neon** — dark navy with blue neon accents. Visitors toggle it with the switch in the nav; the choice is remembered (localStorage) and the 3D scenes recolour too.
- To tweak colours: page colours are the CSS variables in `:root` and `:root[data-theme="neon"]` (`css/styles.css`); 3D-scene colours are `THEME_COLORS` in `js/data.js`.

## What's editable (all in js/data.js)
- `RESUME_URL` — path to your resume PDF (e.g. `"assets/resume.pdf"`). While empty, the Download Resume button stays hidden.
- `GALLERY` — one line per photo: `{ src, caption, focus }`. Put images in `assets/gallery/`. A photo only shows once its file loads; the Gallery nav link appears with it.
- `DATA.projects` — `github` / `demo` URLs per project; leave `""` to hide. Projects without a repo link to your GitHub profile. `private: true` shows a "private / internal" note.
- `SOCIALS` — hero/contact icons AND the clickable orbiting icons in the 3D scene. Links typed without `https://` are fixed automatically; entries left at `"#"` are shown but inert.
- `SHOW_RESEARCH` — `false` keeps the Research section (and its nav link) hidden. Set `true` when the papers are public and fill in the two titles in `index.html`.
- `SUBMIT_ENDPOINT` — where contact-form submissions go (e.g. Formspree). While empty, the form opens the visitor's email app with the message pre-filled.

## Still needed
- Add your resume file and set `RESUME_URL`.
- Optionally add more gallery photos and a `SUBMIT_ENDPOINT`.
- Graduation is set to **February 2027**; CGPA is intentionally left out.
