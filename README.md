# shrivas.dev

Personal portfolio built with Vite + TypeScript (no framework). Design: "06 · Split sticky sidebar".

## Edit your content

Everything on the page comes from **`src/data.ts`**: profile, about, experience, projects and skills.
Replace every `[placeholder]`. Links that still contain `[` are hidden automatically (live demo, video, image).

- Project screenshots: `public/projects/` → `image: '/projects/my-app.png'` (PNG/JPG/WebP, keep under ~500 KB).
- Demo videos: best on YouTube (unlisted) or Loom → `video: 'https://youtu.be/...'` (shows a "Demo video" button).
  Short clips under ~10 MB can go in `public/videos/` → `video: '/videos/my-app.mp4'` (plays on the page; `image` becomes its poster).
- Résumé: `public/Shrivas_Shripad_Nadiger_Resume.pdf` (linked from `profile.resume`). Replace the file with the same name to update it.
- Anything in `public/` is served from the site root: `public/x.pdf` → `https://shrivas.dev/x.pdf`.

## Run locally

```powershell
npm install
npm run dev
```

## Deploy to Vercel

```powershell
npx vercel login
npx vercel --prod
```

Vercel detects Vite automatically (build: `npm run build`, output: `dist`).

## Custom domain (shrivas.dev)

1. Buy `shrivas.dev` (Vercel → Domains, or any registrar).
2. Vercel project → Settings → Domains → add `shrivas.dev` and `www.shrivas.dev`.
3. If bought elsewhere, set the DNS records Vercel shows (A record `76.76.21.21` for the apex, CNAME `cname.vercel-dns.com` for `www`), or switch nameservers to Vercel.
4. `.dev` domains are HTTPS-only; Vercel issues the certificate automatically.
