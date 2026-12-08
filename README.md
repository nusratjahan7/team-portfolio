# Shordindu development team — portfolio

A single-page team portfolio built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS v4**.
No backend: all team information lives in one typed array.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run typecheck
```

## Adding a member

Open [`data/team.ts`](./data/team.ts) and append one object to the `team` array:

```ts
{
  name: "Full Name",
  position: "Job Title",           // optional
  image: "/team/full-name.png",    // optional — omit for an initials placeholder
  accent: "lavender",              // lime | pink | lavender | orange | blue
  nameColor: "ink",                // optional — name bar text colour, defaults to ink
  portfolioUrl: "https://…",       // opens in a new tab
  socials: [
    { platform: "github", url: "https://github.com/handle" },
    { platform: "linkedin", url: "https://linkedin.com/in/handle" },
    { platform: "email", url: "name@example.com" }, // mailto:, no prefix
  ],
},
```

Then drop the portrait into `public/team/` and reference it as `/team/<file>.png`.

Notes:

- **Order matters.** Members are laid out two per row and alternate orientation
  (image left → image right → …). A trailing unpaired member spans the full row.
- **Accents** are defined in `ACCENTS` at the top of the same file. Give neighbouring
  members different accents; the colour drives the name bar, social hover and portrait backdrop.
- Supported `platform` values: `github`, `linkedin`, `facebook`, `instagram`, `x`,
  `dribbble`, `behance`, `email`, `website`. Unknown platforms are skipped.

## Structure

```
app/
  layout.tsx        fonts, metadata, OG tags
  page.tsx          page shell, doodle backdrop, footer
  globals.css       palette tokens, focus styles, accent hovers
components/
  TitleBadge.tsx    the centered plaque
  TeamSection.tsx   rows, divider, alternating orientation
  MemberCard.tsx    portrait + name/position/portfolio/socials
  SocialLinks.tsx   circular icon buttons
  Reveal.tsx        mount fade/slide (respects prefers-reduced-motion)
data/
  team.ts           ← edit this to add members
public/team/        portraits
public/moon.png     moon mark used in the title badge
public/element/     doodle SVG used as a tinted background mask
app/icon.png        favicon (generated from assets/moon.svg)
app/apple-icon.png  apple touch icon
```

## Accessibility & motion

Semantic landmarks, visible focus rings, alt text on every portrait, and
`prefers-reduced-motion` disables the entrance animation, hover scaling and smooth scroll.
