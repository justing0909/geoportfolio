# GeoPortfolio

Research portfolio for Justin Guthrie — GIS, GeoAI, earth observation, and
infrastructure resilience. Live at [jg-geoportfolio.vercel.app](https://jg-geoportfolio.vercel.app).

Work is organized by research question rather than by employer, with each entry
carrying its own locator coordinates, status, and links to code, preprints, and
published artifacts.

## Stack

Next.js (App Router, JavaScript) on React 19, deployed to Vercel. No CSS
framework — styles are a scoped `<style>` block plus inline styles, with fonts
loaded through `next/font`.

## Layout

```
app/
  layout.js                  root layout, fonts, page metadata
  page.js                    renders <GeoPortfolio />
  components/
    GeoPortfolio.jsx         all rendering: hero, sections, cards, SVG artwork
  content/
    work.js                  work entries, grouped by research theme
    instruments.js           tools and pipelines
    trajectory.js            forward-looking items
    profile.js               nav items, hero link row, contact block
public/                      CV PDF, images, icons
```

## Editing content

Content lives in `app/content/`, not in the component. Adding a project, fixing
a title, or swapping a link is an edit to a plain data file — no JSX involved.
Each module documents its object shape at the top.

Two behaviours worth knowing before editing `work.js`:

- **The status badge is derived from the `status` string.** A status containing
  "active" or "ongoing" renders an `Active` badge; one containing "paper" or
  "preparation" renders `In Progress`; anything else renders `Completed`. Write
  the status prose with the badge you want in mind.
- **`links` must be an array** of `{ label, href }`, even for a single link.
  A bare object silently renders nothing.

## Development

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```
