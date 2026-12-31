# Jayden Mouton · Sketchbook portfolio

A hand-drawn, sketchbook-style portfolio built with **React + Vite + React Router**.
It is a faithful build of the final "Sketchbook portfolio" designs: the horizontal
walk with the little walking guy, the drawable polaroid and guest gallery, the sticker
game, the flip-book of little projects, and the case studies with their loaders,
reveals, galleries and "More to explore" strip.

```
npm install      # once
npm run dev      # local dev server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

You need **Node.js 20 or newer** (https://nodejs.org).

---

## Pages

| URL | File | What it is |
| --- | --- | --- |
| `/` | `src/pages/Home.jsx` | The sketchbook walk (hello, work, experience, toolbox, the person, contact) |
| `/work/:slug` | `src/pages/CaseStudy.jsx` | **The one case study template** used by every case study |
| `/little-projects` | `src/pages/LittleProjects.jsx` | The flip-book of smaller projects |
| `/gallery` | `src/pages/Gallery.jsx` | Guest gallery of drawings saved from the home polaroid |

Each page has its own stylesheet in `src/styles/` (added when the page opens, removed
when it closes), exactly like the design files.

## Where the content lives

```
src/content/
  caseStudies/
    index.js        ← list of case studies (order = order on the home page)
    adagin.jsx      ← one file per case study
    inkblot.jsx
    soulo.jsx
    allps-i.jsx
  littleProjects.js ← the projects in the flip-book
public/media/       ← every image and video
```

Home page copy (hero, experience, toolbox, sticker texts, contact) is written directly
in `src/pages/Home.jsx`; search for the sentence you want to change.

---

## Case studies: one flexible template

Every case study is a content file rendered by `src/pages/CaseStudy.jsx`. The template
owns everything that is shared (top nav that hides on scroll, section rail on the left,
loader, scroll reveals, video behaviour, gallery slider, "More to explore", contact
footer). The content file only describes **what is on the page**.

### Adding a new case study

1. Copy `src/content/caseStudies/inkblot.jsx` to `src/content/caseStudies/my-project.jsx`.
2. Change `slug` to `"my-project"` (this becomes `/work/my-project`).
3. Put images/videos in `public/media/` and reference them as `/media/file-name.jpg`.
4. Edit `theme`, `card`, `hero` and `sections` (see below).
5. Add it to `src/content/caseStudies/index.js`:
   ```js
   import myProject from './my-project.jsx';
   export const CASE_STUDIES = [adagin, inkblot, soulo, allpsi, myProject];
   ```
   It now shows on the home page and has its own page.

### The top of a content file

```js
slug: 'my-project',
title: 'My Project · Web-app',          // browser tab title
theme: {
  tint: '#E7F2E2',                     // light colour: chips, nav dots, numbers
  accent: '#C5DFB8',                   // highlighter, active nav, loader bar
  tape: 'rgba(197,223,184,0.85)',      // the tape on screenshots
  paperLine: 'rgba(120,170,100,0.35)', // lines on the quote "paper"
  frame: 'wavy',                       // 'wavy' | 'ornate' | 'scallop' | 'hatch'
},
pin: '2005',                           // optional: lock the study behind a PIN
card: {                                // how it looks on the home page / More to explore
  name: 'My Project', category: 'Web-app', year: '2026', tilt: '1deg',
  blurb: 'One line about it.', chips: ['Figma', 'Claude'],
  image: { src: '/media/cover.jpg', alt: 'Describe the image', bg: '#1E2A33' },
},
options: {                             // all optional
  reveal: 'arm',            // 'arm' (default) or 'simple' reveal animation
  stretchInsights: true,    // insight media stretch to the note's height
  tightBeforeAfter: true,   // smaller gap in before/after columns
  compactHeadings: true,    // slightly smaller sub-headings
},
progress: true,             // reading-progress line under the top nav
readTime: '≈ 5 min read',
hero: {
  logo: { src: '/media/logo.svg', alt: 'My Project', style: { height: '29px' } }, // or { text: 'Logo' }
  year: '2026',
  title: 'Web & Mobile App',
  intro: 'Two or three sentences…',
  meta: {
    fourUp: false,          // true = 4 columns of meta
    groups: [
      { label: 'My role', chips: ['Product Designer'] },
      { label: 'Team', chips: ['2 Designers', '1 PM'], pairs: true }, // pairs = 2 chips per row
    ],
  },
},
more: [{ to: 'inkblot', tilt: '0.8deg' }, { to: 'soulo' }, { to: 'little-projects' }],
```

### Sections

`sections` is a list. The **first** section is the intro (it shows the hero above its
blocks). Every section with a `nav` label appears in the left rail, numbered
automatically.

```js
{
  id: 'cs-mission',                 // used for #links and the rail
  nav: 'Mission',                   // label in the left rail
  label: '02 · The mission',        // small red label above the title
  title: <>They had a system. It was <mark className="sc-mark">too much.</mark></>,
  stack: false,                     // optional: set false when the section is made of 'sub' blocks
  blocks: [ … ],
}
```

Text fields accept plain strings or JSX. Wrap words in
`<mark className="sc-mark">…</mark>` for the hand-drawn highlighter.

### Block types

Every block accepts an optional `style` (React style object) for one-off spacing,
e.g. `style: { marginTop: '16px' }`.

| `type` | Fields | Looks like |
| --- | --- | --- |
| `text` | `text` | A paragraph |
| `heading` | `text` | A sub-heading (h3) |
| `label` | `text` | A small red label, e.g. "Gallery" |
| `shot` | `aspect`, `bg`, `tilt`, `alt`, `fit`, `tape`, `media` | A taped screenshot/video card |
| `frame` | `media`, `bg`, `wide`, `vcard`, `overlay`, `frameStyle` | Media inside the study's drawn frame |
| `two` | `items: [shot or card, shot or card]` | Two side by side |
| `beforeAfter` | `before: { label, tagColor, item }`, `after: { … }` | Before → After with the drawn arrow |
| `insight` | `tag`, `title`, `body`, `media`, `flip`, `noteTilt`, `noteAlt` | Note card next to a screenshot (flip = swap sides) |
| `quote` | `text`, `cite` | Quote on lined paper |
| `learnings` | `items: [{ title, body, tilt, alt }]`, `steps` | Three numbered cards |
| `gallery` | `slides: [{ bg, media }]`, `label` | The slider with arrows and 1 / N |
| `sub` | `blocks: [ … ]` | A sub-section with a dashed divider between subs |
| `custom` | `render: () => <div>…</div>` | Anything else, written as JSX |

Items inside `two`, `beforeAfter` and `insight`:

```js
{ kind: 'shot', aspect: '16 / 10', bg: '#000', tilt: '0.8deg', media: { … } }
{ kind: 'card', kicker: 'Version 01', title: 'Website', subtitle: 'Fast to import.', bullets: ['Core UI'] }
{ kind: 'frame', bg: '#EEE', media: { … } }
```

`media` is an image or a video:

```js
{ type: 'image', src: '/media/shot.jpg', alt: 'What is in the picture' }
{
  type: 'video',
  sources: [{ src: '/media/clip.webm', type: 'video/webm' }, { src: '/media/clip.mp4', type: 'video/mp4' }],
  poster: '/media/clip-poster.jpg',
  label: 'What happens in the video',
  autoPlay: true, loop: true,  // plays on its own and loops
  playInView: true,            // …or restarts each time it reaches the middle of the screen
  once: true,                  // with playInView: play through once, no loop
  keepLooping: true,           // keep looping while it is on screen
}
```

---

## Mobile

Phones get a simplified, responsive version:

- The home page becomes a normal vertical scroll (no sideways walk, no walking guy).
- The sticker game is **tap to place**; the story for each sticker appears in a note above the stage.
- Drawing on the polaroid is desktop and tablet only.
- The little projects book stacks its pages and turns instantly instead of the 3D page turn.
- The case study "More to explore" strip becomes a simple list, and the section rail is hidden.

---

## Putting it online

### 1. Push to GitHub

Create an empty repository on https://github.com/new (for example `jayden-portfolio`,
no README), then in Terminal:

```
cd ~/Desktop/jayden-portfolio
git init
git add .
git commit -m "Sketchbook portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/jayden-portfolio.git
git push -u origin main
```

### 2a. Host on Vercel (recommended)

1. Sign in at https://vercel.com with GitHub.
2. **Add New → Project**, pick the `jayden-portfolio` repo.
3. Vercel detects Vite. Leave the defaults (build `npm run build`, output `dist`) and click **Deploy**.
4. `vercel.json` already makes links like `/work/inkblot` work when opened directly.
5. Add your own domain under **Settings → Domains**.

### 2b. Or host on Cloudflare Pages

1. Sign in at https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
2. Pick the repo. Framework preset **Vite** (or React), build command `npm run build`,
   output directory `dist`.
3. Deploy. Cloudflare serves `index.html` for routes like `/work/inkblot` automatically.

Every push to `main` redeploys the site.

---

## Guest gallery setup (Vercel)

One-time setup so drawings are shared between visitors:

1. In Vercel, open the project → **Storage** → **Create Database** → **Blob**.
   Name it `guest-gallery`, choose **Public** access, and connect it to this project
   (all environments). Vercel adds the `BLOB_READ_WRITE_TOKEN` setting automatically.
2. Project → **Settings → Environment Variables** → add `GALLERY_ADMIN_KEY` with a long
   secret of your choice (a password-like string).
3. **Deployments** → on the latest one, **⋯ → Redeploy**.

To remove a drawing: open `https://your-site/gallery?admin=YOUR_KEY` once in your browser.
Delete buttons then show on every drawing (hover over a drawing to see it), in that browser only.

When running locally with `npm run dev` there is no server function, so drawings stay on
your computer and upload the next time you use the live site. To run the real thing
locally, use `npx vercel dev`.

## Good to know

- **PIN lock (ALLPS-i, PIN 2005)** is a polite gate, not real security: the content
  still ships with the site. Don't put anything truly confidential behind it.
- **Guest gallery** drawings are shared with every visitor. They're stored in Vercel
  Blob by a small server function (`api/gallery.js`). Visitors can delete only their own
  drawings; you can delete any of them (see "Guest gallery setup" below).
- Placeholders still to fill: Inkblot `readTime` ("≈ [6] min read") and the
  "[Team / Users]" label, the "Adagin logo" text in the Adagin hero, and Little project 4 (an empty slot
  for now: swap `{ slot: true }` in `src/content/littleProjects.js` for the real project).
