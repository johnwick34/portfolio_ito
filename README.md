# Razaul Ibna Bari (Ifty) — Portfolio

A fast, responsive personal portfolio built with plain HTML, CSS and JavaScript, with an interactive Three.js hero and a one-click neon theme. No framework and no build step.

| Default theme | Neon theme |
| --- | --- |
| ![Desktop, default theme](assets/screenshots/desktop-default.png) | ![Desktop, neon theme](assets/screenshots/desktop-neon.png) |

<p>
  <img src="assets/screenshots/mobile-default.png" alt="Mobile, default theme" width="240">
  <img src="assets/screenshots/mobile-neon.png" alt="Mobile, neon theme" width="240">
</p>

## Features

- **Mobile-first layout** with a slide-down menu, 44px touch targets, safe-area support for notched phones, and 16px form fields (no iOS zoom).
- **Two themes:** the default white and orange look, plus a neon theme (dark navy with blue glow). The switch is in the nav and the choice is remembered between visits.
- **Interactive 3D hero:** a Three.js scene with a lit core, orbit rings and clickable social icons orbiting your photo. It follows the cursor, recolours with the theme, and pauses when off-screen to save battery.
- **Ambient 3D backgrounds** behind the Experience, What I Build and Contact sections.
- **Content in one file:** skills, projects, responsibilities and social links all live in `js/data.js`.
- **Contact form** that works with any form endpoint (such as Formspree), or falls back to opening the visitor's email app.
- **Photo gallery** with a keyboard-accessible lightbox that only appears once a photo is added.
- **Accessible:** visible focus states, labelled controls, and `prefers-reduced-motion` respected.

## Tech stack

- HTML5, CSS3 (custom properties for theming) and vanilla JavaScript
- [Three.js r128](https://threejs.org/) loaded from cdnjs
- Google Fonts: Fraunces and Inter

## Project structure

```
.
├── index.html            Page markup
├── css/
│   └── styles.css        All styling. Colour tokens at the top, neon theme at the bottom
├── js/
│   ├── data.js           Editable content and theme colours
│   ├── three-scene.js    3D hero scene
│   ├── bg-scene.js       Ambient 3D section backgrounds
│   └── main.js           Rendering, nav, theme switch, form, interactions
└── assets/
    ├── profile.jpeg      Your photo
    └── screenshots/      Images used in this README
```

## Getting started

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>

# Option 1: open index.html directly in your browser
# Option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

An internet connection is needed for the Three.js library and Google Fonts. If Three.js fails to load, the rest of the page still works.

## Customising

Everything below is in `js/data.js` unless noted.

| What | Where |
| --- | --- |
| Profile photo | `PROFILE_IMAGE` (default `assets/profile.jpeg`) |
| Resume download | `RESUME_URL`, for example `"assets/resume.pdf"`. The button stays hidden while empty |
| Social links | `SOCIALS`. These also drive the orbiting 3D icons. Links without `https://` are fixed automatically |
| Skills, responsibilities, capabilities | `DATA.skills`, `DATA.contributions`, `DATA.capabilities` |
| Projects | `DATA.projects`. Use `github` and `demo` URLs, or `private: true` for internal work |
| Gallery photos | `GALLERY`. Add images to `assets/gallery/` |
| Research section | `SHOW_RESEARCH`. Set to `true` once papers are public, then fill in the titles in `index.html` |
| Contact form endpoint | `SUBMIT_ENDPOINT` |
| Page colours | CSS variables in `css/styles.css` (`:root` and `:root[data-theme="neon"]`) |
| 3D scene colours | `THEME_COLORS` in `js/data.js` |
| Headline, about text, education | `index.html` |

### Adding another theme

Add a `:root[data-theme="your-name"]` block in `css/styles.css` that redefines the colour variables, and a matching entry in `THEME_COLORS`. The toggle in `js/main.js` switches between the default and `neon` themes, so extend it if you want more than two.

## Deploying to GitHub Pages

1. Push the project to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the `/ (root)` folder, then save.
4. Your site will be live at `https://<your-username>.github.io/<your-repo>/` after a minute or two.

It also works on Netlify, Vercel or Cloudflare Pages by pointing them at the project root, with no build command.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The 3D scenes need WebGL.

## Contact

- Email: razaulbari360@gmail.com
- GitHub: [@johnwick34](https://github.com/johnwick34)
- Location: Cumilla Cantonment, Bangladesh

## License

All rights reserved unless you add a license. To let others reuse the code, add a `LICENSE` file such as MIT.
