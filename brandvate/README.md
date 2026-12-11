# Jack -- 3D Creator

React + TypeScript + Tailwind + Framer Motion + React Router, with a light/dark theme.

## Run

```bash
npm install
npm run dev
```

## Deploy on Vercel

Import the repo in Vercel (framework: Vite). `vercel.json` already rewrites every route to `index.html`, so `/services`, `/blog` etc. work on refresh.

## Edit content

- `src/data/site.ts` — name, email, navigation
- `src/data/services.ts`, `projects.ts`, `blog.ts`, `marquee.ts` — page content
- `public/sitemap.xml`, `public/robots.txt` — replace `your-domain.com` with your domain
