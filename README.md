# sudhamshu.com — Portfolio

Code-first rebuild of [sudhamshu.com](https://www.sudhamshu.com), built with Next.js App Router, React 19, Motion, Base UI, Sonner, and pure CSS design tokens harmonized with [Artifact-canvas](https://github.com/sudhamshuds-ui/Artifact-canvas).

## Local Development

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`.

## Setup Checklist

### 1. Fonts (`Test Signifier` & `Test Söhne`)
Drop your `.woff2` files into `public/fonts/` (see `public/fonts/README.md`) and uncomment the `@font-face` rules in `app/fonts.css`. Until then, the site renders cleanly with local `Newsreader Variable` + `Geist Sans` + `Geist Mono`.

### 2. Server-Side NDA Passwords (`Sense` & `Google × Apparent`)
Set these in `.env.local` locally and in **Vercel → Project Settings → Environment Variables** (never commit passwords into Git):

```env
SENSE_PASSWORD=...
GOOGLE_PASSWORD=...
NDA_SESSION_SECRET=... # any long random string
```

While locked, private case study sections and media URLs are never sent to the browser.

### 3. Connecting `Artifact-canvas` at `sudhamshu.com/artifacts`
`next.config.ts` rewrites `/artifacts` and `/artifacts/:path*` to `ARTIFACTS_ORIGIN` (default: `https://artifact-canvas-gamma.vercel.app`).

For full Multi-Zone static-asset isolation on `sudhamshu.com/artifacts`:
1. In `Artifact-canvas/next.config.ts`, set `basePath: "/artifacts"`.
2. In this repo's Vercel env vars, set `ARTIFACTS_USE_BASEPATH="true"`.
3. Optionally add a compact `← sudhamshu.com` return pill in `Artifact-canvas/components/canvas/Chrome.tsx`.

### 4. Hosting Videos & Resume
- Export your reels (`AvniOS`, `Sense`, `Google`, `Nike India`) off Framer CDN into **Cloudflare R2** or **Vercel Blob** (dual H.264 MP4 + VP9 WebM + poster image) and plug the URLs into `content/projects.ts` and `content/site.ts`.
- Drop your latest resume PDF at `public/resume.pdf` and update `SITE.email` in `content/site.ts`.
