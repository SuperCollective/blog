# SuperCollective Blog

Engineering + product blog — deploys to **blog.supercollective.ai**.

Built on Next.js 16 + `@next/mdx` + MDX, and consumes the shared design
system from [`@supercollective/ui`](https://github.com/SuperCollective/ui).

## Structure

```
app/
  layout.tsx                    # fonts + ThemeProvider + SiteNav + SiteFooter
  page.tsx                      # blog index (hero + featured + grid + newsletter)
  [slug]/page.tsx               # individual post (MDX body rendered via @next/mdx)
  tag/[tag]/page.tsx            # posts filtered by tag
  rss.xml/route.ts              # RSS 2.0 feed
  globals.css                   # Tailwind v4 + --sc-* → unprefixed bridge + gradients
components/
  SiteNav.tsx, SiteFooter.tsx   # wrap @supercollective/ui Nav + Footer
  blog/
    FeaturedPost.tsx            # top-of-page slab
    PostCard.tsx                # grid card
    CategoryFilter.tsx          # visual-only filter chips
    NewsletterForm.tsx          # email signup (stub handler)
content/
  posts/
    *.mdx                       # one file per post; slug = filename
lib/
  posts.ts                      # gray-matter frontmatter reader + slug utilities
  site.ts                       # cross-site origins
mdx-components.tsx              # MDX typography map (h2/h3, code, blockquote, a…)
```

## Develop

```bash
npm install
npm run dev                     # localhost:3000 (use `-- -p 3003` to pick another port)
```

## Build

```bash
npm run build                   # type-checks + generates static pages
```

## Adding a post

1. Create `content/posts/<slug>.mdx` with frontmatter:
   ```yaml
   ---
   title: "..."
   description: "..."
   date: "2026-04-20"
   category: "Engineering"
   tags: ["engineering", "..."]
   author: { name: "...", role: "..." }
   gradient: "v1"            # v1..v6 — see app/globals.css
   glyph: "α"                # single serif character
   featured: false
   ---
   ```
2. Write the body in MDX. Nothing else to touch — the index, RSS, and tag
   pages pick it up automatically.

## Design tokens

The blog reads from `@supercollective/ui`'s `--sc-*` tokens; `globals.css`
aliases them to unprefixed names for local CSS and exposes them to
Tailwind v4 via `@theme inline`. Any UI package update flows through on
next `npm install`.

## Cross-site linking

`lib/site.ts` centralizes the three origins:

| Var | Default |
|---|---|
| `BLOG_ORIGIN` | `https://blog.supercollective.ai` |
| `MARKETING_ORIGIN` | `https://supercollective.ai` |
| `DOCS_ORIGIN` | `https://docs.supercollective.ai` |

Override at build time via `NEXT_PUBLIC_BLOG_ORIGIN` etc. for preview deploys.
