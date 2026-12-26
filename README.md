# Orbital Academy website

Single-page Bangla site built with Next.js, TypeScript and Framer Motion.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run typecheck
```

## Where to change things

- `src/content/site.ts`: phone, address, links and the WhatsApp greeting
- `src/content/photos.ts`: hero photo and gallery (instructions inside)
- `src/components/Courses.tsx`: course list
- `src/components/`: one file per section
- `src/app/globals.css`: colours and layout

## Before going live

- Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`) at build time. Share previews,
  the sitemap and structured data all use it.
- Confirm the four admission steps in `src/components/Admission.tsx` with the owner.
