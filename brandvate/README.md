# Jack -- 3D Creator

React + TypeScript + Tailwind + Framer Motion + React Router, light/dark theme, liquid-glass tab navigation.

## Run

```bash
npm install
npm run dev
```

## Deploy on Vercel

Import the repo (framework: Vite). `vercel.json` rewrites every route to `index.html`, so `/services`, `/blog` etc. work on refresh.

## Structure

```
public/        favicon, robots.txt, sitemap.xml (replace your-domain.com)
src/
  assets/      images and media (add future files here)
  components/  layout (Navbar, FlowNav, Footer, Layout, ThemeToggle), common, motion, portfolio, blog
  context/     ThemeContext (light/dark)
  css/         FlowNav.module.css
  data/        site, services, projects, blog, marquee content
  js/          helpers (usePageTitle, projectImage)
  pages/       one file per page
  sections/    the home-page sections (also reused by the pages)
  types/       shared types
  App.tsx  index.css  main.tsx  vite-env.d.ts
```

Edit text and links in `src/data/` (name, email and navigation are in `site.ts`).
