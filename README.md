# Playhead Website

Marketing website for Playhead, a local-first waveform music player.

## Stack

- Astro
- React islands
- Tailwind CSS
- Motion
- Lucide React

## Setup

```sh
bun install
bun run dev
```

The local dev server runs at `http://localhost:4321`.

## Scripts

| Command | Description |
| --- | --- |
| `bun run dev` | Start the Astro dev server |
| `bun run build` | Build the static site into `dist/` |
| `bun run preview` | Preview the production build locally |
| `bun run astro` | Run Astro CLI commands |

## Project Structure

```text
src/
  components/
    landing/      Landing page sections and shared UI
  content/        Page copy, links, feature data, and SEO config
  layouts/        Shared HTML document layout
  lib/            Small utilities
  pages/          Astro routes
  styles/         Global CSS and Tailwind import
```

## SEO

Astro prerenders the homepage and the AI summary at build time. Copy and metadata live in `src/content/site.ts`, with rendering handled by `src/layouts/BaseLayout.astro`. All sections render into the initial HTML.

### Structured data in `src/lib/seo.ts`

- `SoftwareApplication`, `WebSite`, `Organization`, `Person` and `SoftwareSourceCode` JSON-LD describing the app, its platforms, price and downloads
- `FAQPage` JSON-LD generated from the same questions and answers as the page. Keep question IDs stable so shared links still work.

### Crawler files

- `public/robots.txt` allows all crawlers, including AI assistants, and points to the sitemap
- `public/sitemap.xml` lists the page. Update `lastmod` when the content changes
- `src/pages/llms.txt.ts` generates `/llms.txt` from the release link, downloads, FAQ and integrations in `src/content/site.ts`. Check `dist/client/llms.txt` after building.

The canonical site URL is `https://playheadapp.com`.
