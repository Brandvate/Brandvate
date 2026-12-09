# Brandvate Website

Static site (HTML, CSS, JS). No build step.

## Run locally
Sections are loaded with `fetch`, so open it through a local server
(VS Code "Live Server" or `npx serve`), not by double-clicking index.html.

## Deploy on Vercel

### Option 1: GitHub + Vercel dashboard (recommended)
1. Push this folder to a new GitHub repo (index.html must be at the repo root):
   git init
   git add .
   git commit -m "Initial Brandvate site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/brandvate-website.git
   git push -u origin main
2. vercel.com -> Add New -> Project -> import the repo.
3. Framework Preset: Other. Leave Build Command and Output Directory empty.
4. Click Deploy.

### Option 2: Vercel CLI
   npm i -g vercel
   vercel login
   vercel
   vercel --prod

## Custom domain
Project -> Settings -> Domains -> add your domain and set the DNS records Vercel shows.

## Updating
Edit files, then: git add . && git commit -m "update" && git push
Vercel redeploys automatically.

## Structure
- sections/*.html  one file per section
- css/*.css        one stylesheet per section, shared styles in base.css
- js/data.js       services list (used by Services and Package sections)
- js/main.js       loads each section and its stylesheet
