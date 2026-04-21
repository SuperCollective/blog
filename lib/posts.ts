import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import readingTime from 'reading-time';

export interface Author {
  name: string;
  role: string;
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO YYYY-MM-DD
  category: string;
  tags: string[];
  author: Author;
  /** Visual gradient key into app/page.tsx's gradients map. */
  gradient: 'v1' | 'v2' | 'v3' | 'v4' | 'v5' | 'v6';
  /** Glyph rendered on the card. */
  glyph: string;
  /** Whether this post is rendered as the featured slab. */
  featured: boolean;
  /** Human-readable read time ("8 min read"). */
  readTime: string;
}

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts');

/**
 * Read every .mdx under content/posts/, parse frontmatter, compute
 * slug + readTime. Sorted newest-first by `date`.
 *
 * Runs at build time in server components; no client bundle impact.
 */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith('.mdx'));

  const posts: Post[] = files.map((file) => {
    const slug = file.replace(/\.mdx$/, '');
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf-8');
    const { data, content } = matter(raw);
    const rt = readingTime(content);

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ''),
      date: String(data.date ?? ''),
      category: String(data.category ?? 'Engineering'),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      author: {
        name: String(data.author?.name ?? 'SuperCollective'),
        role: String(data.author?.role ?? ''),
      },
      gradient: (data.gradient ?? 'v1') as Post['gradient'],
      glyph: String(data.glyph ?? '·'),
      featured: Boolean(data.featured),
      readTime: rt.text,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter((p) =>
    p.tags.map((t) => t.toLowerCase()).includes(tag.toLowerCase()),
  );
}

export function getAllTags(): string[] {
  const s = new Set<string>();
  for (const p of getAllPosts()) for (const t of p.tags) s.add(t);
  return [...s].sort();
}

/**
 * Format an ISO date like "April 10, 2026".
 */
export function formatDate(iso: string): string {
  const d = new Date(iso + 'T00:00:00Z');
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
