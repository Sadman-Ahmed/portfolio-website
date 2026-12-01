# Sadman Ahmed – Portfolio

Personal portfolio website of Sadman Ahmed, an IT professional and web developer based in Dhaka, Bangladesh.

**Live site:** https://sadmanahmed.me

## Pages

Home, Work, About, Services, Security, Apps, Resume and Contact.

## Features

- Multipage site built with the Next.js App Router
- Page transitions that show the name of the page you're going to
- Custom cursor, magnetic buttons and letters that react to the pointer
- Contact form (via Web3Forms)
- Print-friendly resume page that can be saved as a PDF
- Responsive layout, with reduced-motion support
- Fully static export, deployable to GitHub Pages or any static host

## Tech

- Next.js 16 (App Router) and React 19
- CSS (`app/globals.css`)
- `next/font` with Archivo and JetBrains Mono
- Static export (`output: "export"`) with `trailingSlash: true`

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/`.

Preview the production build locally with any static file server:

```bash
npm run build
npm run preview
```

## Deployment

### GitHub Pages

The repository includes `.github/workflows/deploy.yml`, which builds the site and deploys `out/` whenever `master` is pushed.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

`public/.nojekyll` is included so GitHub Pages serves the `_next/` assets. The old `.html` URLs (`/work.html`, `/about.html`, and so on) redirect to the new `trailingSlash` routes.

### Vercel

Import the repository and deploy. Vercel detects Next.js automatically; the static export configuration also works there.

## Contact form

The form posts to [Web3Forms](https://web3forms.com/). Replace `YOUR_ACCESS_KEY_HERE` in `components/ContactForm.jsx` with your access key. Until a key is added, the form falls back to opening the visitor's email app.

## Project structure

```
app/                 Pages, layout, fonts and global CSS
components/          Client-side interactions and shared UI
public/assets/       Resume PDF and static assets
legacy/              Original static HTML/CSS/JS site (kept for reference)
```
