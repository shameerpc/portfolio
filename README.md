# Shamseer PC — Portfolio (Neon Gold Noir)

Recruiter-focused full-stack MERN engineering portfolio plus an optional freelance/studio view for web, SaaS, e-commerce and creative work.

---

## Tech Stack

* **Core**: React 19 + Vite 8
* **Styling**: Tailwind CSS 3 + CSS design tokens ("Neon Gold Noir")
* **Animation**: Framer Motion + Canvas extras
* **Analytics**: GA4 (opt-in), Microsoft Clarity (opt-in), Vercel Analytics
* **Icons**: React Icons
* **Tooling**: Oxlint, Sharp, ffmpeg-static

English is the only shipped UI locale. Cairo font and RTL CSS rules remain for a future full translation; the language toggle is intentionally disabled rather than shipping mixed-language pages.

---

## Getting Started

### 1. Prerequisites

* Node.js 18+ (tested on Node 20/24)
* npm 9+

### 2. Installation

```bash
git clone https://github.com/shameerpc/portfolio.git
cd portfolio
npm install
```

### 3. Environment Variables

Copy `.env.example` to `.env` (or set the equivalent values in Vercel):

```env
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
VITE_GA_ID=
VITE_CLARITY_ID=
VITE_SITE_URL=https://shamseer.dev
```

Analytics is opt-in: GA4 and Clarity scripts load only when a valid ID is configured. With GA4 enabled, exactly one `page_view` is sent per document load (automatic hits are disabled).

**Vercel → Project Settings → Environment Variables:**

| Variable | Purpose |
| --- | --- |
| `GA_ID` | GA4 measurement ID, e.g. `G-ABC123DEF4`. Leave unset to disable GA4. |
| `CLARITY_ID` | Microsoft Clarity project ID. Leave unset to disable Clarity. |
| `SITE_URL` | Canonical origin for canonical/OG tags, `robots.txt` and `sitemap.xml`. Defaults to `https://shamseer.dev`. |

The prefixed equivalents (`VITE_GA_ID`, `VITE_CLARITY_ID`, `VITE_SITE_URL`) also work. Both plain and prefixed names are injected at build time.

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:5173/.

### 5. Portfolio modes

* `/` and `/?mode=engineer` — **Engineering** (default). Hero, employment history, projects, skills and CV.
* `/?mode=freelance` or `/studio` — **Freelance & Studio**. Adds services, engagement process, creative posters and a project-inquiry CTA.

The navbar switcher keeps the URL and `mode_switch` analytics event in sync. There is no intro gate or click-to-enter overlay.

### 6. Quality checks

```bash
npm run lint
npm run build
npm run preview
```

---

## Updating Content

### CV

Replace `public/cv/Shamseer_PC_Resume.pdf`. Navbar, hero, CV section and terminal all link to this single path.

### Profile photo

Replace `public/images/about/shamseer-photo.jpg`, then regenerate responsive WebP variants with `node scripts/optimize-images.mjs`.

### Projects

Edit the `projects` array in `src/components/WebDev.jsx`. Use `filterTags` for the five filters and `architectureBullets` for the expandable architecture drawer:

```javascript
{
  id: 'project-slug',
  title: 'Project Title',
  category: 'Enterprise SaaS · Region',
  filterTags: ['Full-Stack (MERN)', 'Node.js / Backend', 'React / Next.js'],
  live: 'https://example.com',
  repoType: 'enterprise', // 'enterprise' | 'private' | 'github'
  repoLabel: 'Private Repo / NDA',
  problem: 'One-sentence challenge description',
  solution: 'One-sentence technical solution',
  result: 'One-sentence outcome without invented metrics',
  architectureBullets: ['REST API design', 'Redis caching', 'Role-scoped routes'],
  stack: ['React.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
  images: ['/images/webdev/screenshot1.png', '/images/webdev/screenshot2.png'],
}
```

Place screenshots in `public/images/webdev/` and run `node scripts/optimize-images.mjs`.

### Creative posters

Cards in `src/components/CreativeWork.jsx` are mapped to verified poster files in `public/images/creative/posters/`. Do not pair a card with an unrelated poster; if an exact file is unavailable, omit the card.

### Video showreel

Place the source in `public/videos/` and run `node scripts/convert-video.mjs` to generate H.264/WebP outputs and a poster frame.

---

## Deployment

### Vercel

1. Import the repository; framework preset **Vite**.
2. Build command: `npm run build`; output directory: `dist`.
3. Set `GA_ID`, `CLARITY_ID` and `SITE_URL` in environment variables.
4. `vercel.json` supplies SPA rewrites and caching/security headers.

### Netlify

Build command `npm run build`, publish directory `dist`. `netlify.toml` supplies SPA redirects and headers.

---

## License

© Shamseer PC. All rights reserved.
