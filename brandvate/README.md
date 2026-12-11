# BrandVate -- Marketing Agency Website

React + TypeScript + Tailwind + Framer Motion + React Router, light/dark theme, liquid-glass tab navigation.

## Run

```bash
npm install
npm run dev
```

## Deploy on Vercel

Import the repo (framework: Vite). `vercel.json` rewrites every route to `index.html`, so `/services`, `/blog` etc. work on refresh.

Before going live: replace `your-domain.com` in `public/sitemap.xml` and `public/robots.txt`, and the email in `src/data/site.ts`.

## Structure

```
public/        favicon, robots.txt, sitemap.xml
src/
  components/  layout (Navbar, FlowNav, Footer, Layout, ThemeToggle), common, motion, projects, blog
  context/     ThemeContext (light/dark)
  css/         FlowNav.module.css
  data/        site (name, email, navigation), about, services, packages, projects, blog, marquee
  hooks/       usePageTitle
  pages/       one file per route
  sections/    page sections, reused on Home and on their own pages
  types/       shared types
  App.tsx  index.css  main.tsx  vite-env.d.ts
```

Pages: Home `/`, About `/about`, Services `/services` (services and packages), Projects `/projects`, Blog `/blog` and `/blog/:slug`, Contact `/contact`.

All text, prices and links are edited in `src/data/`. The navigation order is set in `navLinks` in `site.ts`.
