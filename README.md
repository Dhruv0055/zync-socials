# Zync Socials — Creative Agency Website

Interactive creative agency website for **Zync Socials** (Surat, India), built with React, TypeScript, Vite, Tailwind CSS, Three.js / React Three Fiber, GSAP ScrollTrigger, and Motion.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Verification

```bash
npm run build
npx playwright test
```

## Deployment (Vercel)
1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. If adding a serverless email endpoint later (e.g., `/api/contact` with Resend/SMTP), configure server-side environment variables in Vercel Project Settings. Currently, the enquiry form validates inputs client-side and dispatches via pre-filled Email (`mailto:zyncsocials@gmail.com`) and WhatsApp (`https://wa.me/919908782847`) without fabricated submission responses.

## Explicit Asset & Scope Notes
- **Verified Original Artwork**: 16 original Zync Socials `.webp` assets from `https://www.cosmos.so/zyncsocials` are stored locally in `public/assets/works/` and cataloged in `docs/asset-manifest.json`.
- **Pending Assets**: Standalone studio portraits for Hasti Rupareliya, Mridul Khandelia, and Parishi Mehta (currently using the approved initials-based presentation) and official SVG files for the 43 creator-collaboration brand marks (currently using clean typographic pill cards).
