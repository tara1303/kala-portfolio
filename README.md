# Kala Portfolio (React + Vite)

A single-page React site scaffolded with a royal purple theme and pastel accents. Built for portfolio/business + passion projects.

Features
- Vite + React
- Single-page scrolling layout (Home / About / Projects / Contact)
- Classy fonts: Playfair Display (headings) & Inter (body)
- Royal purple foundation color + pastel accents
- Social links and email contact placeholders
- Responsive and minimal

Quick start
1. Install
   npm install

2. Run dev server
   npm run dev
   Open http://localhost:5173

3. Build
   npm run build
   npm run preview

Replace placeholders
- Edit src/components/* to replace text, links, and images.
- Update email in src/components/Contact.jsx.

Deploy
- Vercel: connect the repo, framework is detected as Vite. Point to root.
- Netlify: create a new site from repo, build command `npm run build`, publish directory `dist`.
- GitHub Pages: for Vite, configure `base` in vite.config.js or use a simple static deploy on page root — I recommend Vercel/Netlify for easiest CI/CD.