# moonrover.it

Static site for Moonrover IT. Astro, Tailwind CSS v4, React only for interactive islands.
Deployed to GitHub Pages by GitHub Actions; DNS and edge through Cloudflare.

## Develop

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run check    # astro check (types + content schemas)
npm run lint
npm run format
```

Node 22 (see `.nvmrc`).

## Where to edit what

| To change                                  | Edit                                            |
| ------------------------------------------ | ----------------------------------------------- |
| Phone, email, service area, hours, pricing | `src/config/site.ts`                            |
| Header or footer links                     | `nav` / `footerNav` in `site.ts`                |
| Home, About, Contact, Privacy copy         | `src/content/pages/*.md(x)`                     |
| A service's text, icon, or order           | `src/content/services/*.md`                     |
| Colors and fonts                           | `@theme` in `src/styles/global.css`             |
| Starfield look                             | `drawStarfield()` in `src/scripts/starfield.ts` |
| Logo                                       | `src/components/ui/Logo.astro`                  |

Frontmatter is validated by the schemas in `src/content.config.ts`; a missing or misspelled
field fails the build with the file and field name. `draft: true` hides a page or service.

### How-tos

- **Add a service:** copy a file in `src/content/services/`, edit it. It appears on `/services`
  and the home page, sorted by `order`.
- **Add a page:** create `src/content/pages/<name>.md`; it is served at `/<name>`. Add it to
  `nav` in `site.ts` to show it in the menu. Use `.mdx` only when the page embeds a component.

## Structure

```
src/
  config/site.ts        site-wide values
  content.config.ts     content schemas (zod)
  content/pages/        page copy
  content/services/     one file per service
  components/ui/        Button, Card, Section, Icon, Accordion, FeatureList, PullQuote, Logo, ProfileCard
  components/site/      SEO, Header, Footer, Hero, Starfield, CtaBand, ServiceCard, ServiceDetail, ContactDetails
  components/islands/   ContactForm.tsx (React, client:visible)
  layouts/              BaseLayout, PageLayout, ProseLayout
  pages/                index, services, [slug], 404
  scripts/              starfield, typewriter, nav (small vanilla scripts)
  lib/                  content helpers, JSON-LD
```

## Deploy

Push to `main` runs `.github/workflows/deploy.yml`: `astro check`, lint, format check, build,
then deploy to GitHub Pages. PRs run the checks only. In repo settings, set **Pages > Source**
to **GitHub Actions** and the custom domain to `moonrover.it`.
