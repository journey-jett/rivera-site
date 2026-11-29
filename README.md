# Dr Alex Rivera: one-page site

Static site built with [Astro](https://astro.build). Every section is rendered to plain HTML at build time, so it works with JavaScript turned off (the site ships no client-side JavaScript at all).

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (Vercel)

Push to GitHub, then import the repo at vercel.com/new. Vercel detects Astro automatically (build `npm run build`, output `dist`). After the first deploy, put your real URL in `site` in `astro.config.mjs` and in `public/robots.txt`.

## Contact form

The form is plain HTML that posts to a form service, so it works without JavaScript and needs no server code. To make it deliver mail:

1. Create a free form at formspree.io (or similar) using your email address.
2. Copy its endpoint URL (looks like `https://formspree.io/f/abcd1234`).
3. In Vercel, add an environment variable `PUBLIC_FORM_ENDPOINT` with that URL and redeploy. For local use, copy `.env.example` to `.env`.

It has labelled fields, native validation, autocomplete hints and a hidden spam-trap field.

## Structure

- `src/data/site.ts`: all content, plus the SEO title/description. Edit text here only.
- `src/components/`: one component per section, plus `JsonLd.astro`, which builds the Person and Course structured data from the same content.
- `src/layouts/BaseLayout.astro`: `<head>` (title, description, canonical, Open Graph), skip link.
- `src/styles/global.css`: all styling, with design tokens as CSS variables.
- `public/images/dr-rivera.svg`: placeholder portrait. Replace with a free stock photo (Unsplash or Pexels) and update `photo` in `site.ts`.

## What was checked

- Semantic landmarks: header, nav, main, section (each labelled by its heading), footer
- One h1, then h2 sections, then h3 course titles, with no skipped levels
- Image has alt text and width/height (no layout shift)
- Fully keyboard usable: skip link, visible focus ring, large tap targets, sticky header offset for anchors
- Course links have unique accessible names ("View course: ...")
- Mobile first layout, with the course grid going to three columns from 768px
- Colour contrast meets WCAG AA; reduced-motion respected
- Contact form: every field has a visible label, required fields use native validation, no JavaScript needed
- Title, meta description, canonical, Open Graph, sitemap and robots.txt in place
- JSON-LD (`Person` and three `Course` items) generated from the same data as the visible page; validate it at https://validator.schema.org
