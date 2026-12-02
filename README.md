# Blair Yousry - Portfolio

Personal portfolio site. React + TypeScript + Vite. Dark and light themes, pull-cord theme switch, swinging ID card, fully responsive.

## Run it

You need Node.js LTS installed (https://nodejs.org).

```bash
npm install
npm run dev
```

Vite prints a local address (usually http://localhost:5173). Open it in your browser.

Build for production:

```bash
npm run build
```

The finished site lands in `dist/`. Preview it with `npm run preview`.

## Project structure

```
index.html              page shell (title, meta)
src/
  main.tsx              app entry, loads all styles
  App.tsx               page layout + theme (dark/light) state
  config.ts             YOUR LINKS: email, WhatsApp, LinkedIn, GitHub, CV, contact form
  data/content.ts       ALL TEXT: about paragraphs, skills, education, certificates, projects
  components/           one file per section: Nav, Hero, About, Skills, Education,
                        Certificates, Projects, Contact, Footer, IdCard, Cord,
                        Marquee, SideLinks, Icons
  hooks/                useReveal (scroll-in animation), useActiveSection (nav highlight)
  styles/               one CSS file per area: base, fonts, nav, hero, cord, sections,
                        about, skills-edu, contact, footer
  assets/               images, skill logos, education logos, your CV PDF
  fonts/                local font files (loaded by styles/fonts.css)
```

## Editing common things

- **Any text on the site** (about, skills, education, certificates, projects):
  edit `src/data/content.ts`. No component changes needed.
- **Email, WhatsApp number, LinkedIn, GitHub links:** edit `src/config.ts`.
- **Your CV:** replace `src/assets/blair-yousry-cv.pdf` with a new PDF
  (keep the same file name, or update the import at the top of `src/config.ts`).
- **Your cartoon photo:** replace `src/assets/blair-3d.png` (transparent background PNG works best).
- **Colors:** the theme variables are at the top of `src/styles/base.css`
  (`--ac` is the orange accent, one set for dark, one for `.light`).
- **Fonts:** files live in `src/fonts`, declared in `src/styles/fonts.css`.

## Contact form

By default the form opens WhatsApp with the visitor's message filled in
(number set in `src/config.ts`). To receive emails instead, create a free
Web3Forms (https://web3forms.com) or Formspree endpoint and paste the values
into `formEndpoint` / `formAccessKey` in `src/config.ts`.

## Publishing on GitHub

```bash
git init
git add .
git commit -m "My portfolio"
git remote add origin https://github.com/Blairyousry/portfolio.git
git push -u origin main
```

`node_modules` and `dist` are already in `.gitignore`.

## Deploying (when you are ready)

- **Vercel / Netlify:** import the GitHub repo. Build command `npm run build`,
  output directory `dist`. No extra config.
- **GitHub Pages:** `npm run build`, then publish the `dist` folder
  (the repo is already built with a relative base path, so it works under
  `username.github.io/repo-name/`).
