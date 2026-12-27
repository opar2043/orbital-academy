# Orbital Academy (অরবিটাল একাডেমি)

The website of Orbital Academy in Bandar, Narayanganj, Bangladesh. It is a single page in Bangla,
made mainly for phones, that tells students and guardians what the academy offers and how to
reach it.

**LEARN · LEAD · ACHIEVE**

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [Design](#design)
- [Deployment](#deployment)
- [Before going live](#before-going-live)
- [Contact](#contact)

## Features

- Sections: hero, founder with video, about, courses, admission steps, gallery, FAQ and contact
- Light and dark themes; light is the default and the visitor's choice is remembered
- Call and WhatsApp buttons, with the WhatsApp message already filled in
- Floating WhatsApp button
- Embedded Google Map with the academy's location
- Gallery that stays hidden until photos are added
- Keyboard and screen reader support, and reduced motion for visitors who ask for it
- Bangla metadata, share image, sitemap, `robots.txt` and `EducationalOrganization` structured data

## Tech stack

| Purpose | Tool |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Plain CSS with custom properties |
| Animation | Framer Motion |
| Icons | Lucide, Simple Icons |
| Fonts | Baloo Da 2 (headings), Hind Siliguri (body), through `next/font` |

There is no database or backend, and no API keys are needed.

## Getting started

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Makes the production build |
| `npm start` | Serves the production build |
| `npm run typecheck` | Checks the TypeScript types |

The build downloads the fonts from Google, so it needs an internet connection.

## Project structure

```
src/
├── app/
│   ├── layout.tsx            Fonts, metadata and saved theme
│   ├── page.tsx              Section order and structured data
│   ├── globals.css           Colours, layout and all styles
│   ├── icon.png              Browser tab icon
│   ├── opengraph-image.png   Image shown when the link is shared
│   ├── robots.ts
│   └── sitemap.ts
├── assets/                   Logo, course banners, founder photo and video cover
├── components/               One file per section, plus shared pieces
└── content/
    ├── site.ts               Phone numbers, address and links
    ├── nav.ts                Menu items
    └── photos.ts             Hero photo and gallery
```

## Updating the content

Only publish details that the academy has confirmed.

| To change | Edit |
|---|---|
| Phone, WhatsApp, email, address, map, social links | `src/content/site.ts` |
| Founder's name, role, location and video | `founder` in `src/content/site.ts` |
| Courses | `src/components/Courses.tsx` |
| About text, class days and facilities | `src/components/About.tsx` |
| Admission steps | `src/components/Admission.tsx` |
| Questions and answers | `src/components/Faq.tsx` |
| Headline and introduction | `src/components/Hero.tsx` |
| Menu | `src/content/nav.ts` |

### Phone numbers

The `phones` list in `site.ts` appears in the contact section and in the structured data. The FAQ
shows the first two. The call buttons use `phoneHref` and WhatsApp uses `whatsapp`, so change
those too if the main number changes.

### Course banners

Both files are in `src/assets/`. Replace a file, keeping its name, to change the banner.

- `orbital-img2.jpeg` is shown in the light theme
- `orbital-img.png` is shown in the dark theme

### FAQ poster

The poster beside the questions is `src/assets/activity.jpeg`.

### Founder photo and video

Replace `src/assets/founder.jpeg` to change the photo. For a new video, change `videoId` and
`videoTitle` in `site.ts`, and replace the cover image `src/assets/founder-video.jpg` (16:9).

### Gallery and hero photo

Put the photo in `src/assets/`, then list it in `src/content/photos.ts`:

```ts
import classroom from "@/assets/classroom.jpg";

export const galleryPhotos: Photo[] = [
  { src: classroom, alt: "ক্লাসরুমে শিক্ষার্থীরা" },
];
```

The gallery and its menu link then appear by themselves. Set `heroPhoto` in the same file to show a
photo in the hero instead of the logo. Always describe the photo in Bangla in `alt`.

## Design

The colours are custom properties at the top of `src/app/globals.css`.

| Token | Light | Dark | Used for |
|---|---|---|---|
| `--brand` | `#F07A1A` | `#F07A1A` | Buttons, icons, hero |
| `--brand-strong` | `#A84F07` | `#FFA04D` | Orange text and links |
| `--bg` | `#FFFFFF` | `#17120E` | Page |
| `--surface` | `#FFF6EE` | `#221B15` | Alternate sections |
| `--ink` | `#1F1710` | `#FFF8F2` | Text |
| `--muted` | `#66584C` | `#C9BBAE` | Secondary text |
| `--line` | `#EFE3D8` | `#3A2F26` | Borders |
| `--on-brand` | `#1F1710` | `#1F1710` | Text on orange |

- Use `--on-brand` for text on orange. White is hard to read there at small sizes.
- Do not add letter-spacing to Bangla text.
- The orbit ring is used only in the hero and around the founder's photo.

## Deployment

The site runs on any host that supports Next.js, such as [Vercel](https://vercel.com):

1. Push the project to a Git repository.
2. Import the repository in Vercel. The default settings work.
3. Add the environment variable below, then deploy.

| Variable | Example | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://example.com` | Real address of the site, used by share previews, the sitemap and structured data |

The value is read at build time, so build again after changing it. To set it on your own computer,
put it in a `.env.local` file, which Git ignores.

## Before going live

- [ ] Confirm the domain and set `NEXT_PUBLIC_SITE_URL`
- [ ] Confirm the four admission steps
- [ ] Have the academy read the Bangla text
- [ ] Replace both course banners: they still show older class details and the school's older name
- [ ] Try the call, WhatsApp, map and social links on a phone

## Contact

| | |
|---|---|
| Address | বিএম ইউনিয়ন স্কুল অ্যান্ড কলেজ সংলগ্ন, আমিন আবাসিক এলাকা, বন্দর, নারায়ণগঞ্জ |
| Phone | [+880 1309-299606](tel:+8801309299606), [+880 1718-917224](tel:+8801718917224) |
| WhatsApp | [+880 1309-299606](https://wa.me/8801309299606) |
| Email | orbitalacademybandar@gmail.com |
| Map | [Google Maps](https://www.google.com/maps?cid=12365262253173840138) |
| Facebook | [Page](https://www.facebook.com/OrbitalAcademy), [Profile](https://www.facebook.com/OrbitalAcademyBandar), [Group](https://www.facebook.com/groups/1632151681859004/) |
| YouTube | [@OrbitalAcademyy](https://www.youtube.com/@OrbitalAcademyy) |
| TikTok | [@orbitalacademybandar](https://www.tiktok.com/@orbitalacademybandar) |
| Instagram | [@orbitalbandar](https://www.instagram.com/orbitalbandar) |
