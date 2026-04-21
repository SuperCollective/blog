/**
 * Single source of truth for the blog site's URL + cross-site origins.
 * Overridable at build time via NEXT_PUBLIC_BLOG_ORIGIN / NEXT_PUBLIC_MARKETING_ORIGIN.
 */
export const BLOG_ORIGIN =
  process.env.NEXT_PUBLIC_BLOG_ORIGIN ?? 'https://blog.supercollective.ai';

export const MARKETING_ORIGIN =
  process.env.NEXT_PUBLIC_MARKETING_ORIGIN ?? 'https://supercollective.ai';

export const DOCS_ORIGIN =
  process.env.NEXT_PUBLIC_DOCS_ORIGIN ?? 'https://docs.supercollective.ai';

/** Absolute URL for a post (used in RSS + sharing). */
export function postUrl(slug: string): string {
  return `${BLOG_ORIGIN}/${slug}`;
}
