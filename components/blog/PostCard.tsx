import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { formatDate } from '@/lib/posts';

/**
 * Small post card used in the 3-column grid. Mirrors marketing's visual
 * treatment (gradient + glyph hero, title, description, meta line).
 */
export function PostCard({ post }: { post: Post }) {
  return (
    <Link href={`/${post.slug}`} className="block group">
      <article className="rounded-2xl border border-line overflow-hidden bg-paper shadow-sm hover:shadow-md transition-shadow cursor-pointer h-full">
        <div
          className={`bg-gradient-${post.gradient} h-44 flex items-center justify-center`}
        >
          <span
            className="text-white/25 text-6xl select-none group-hover:scale-110 transition-transform"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            {post.glyph}
          </span>
        </div>
        <div className="p-6">
          <h3
            className="text-lg font-medium text-ink mb-2 leading-snug"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            {post.title}
          </h3>
          <p className="text-sm text-text-dim leading-relaxed mb-4">
            {post.description}
          </p>
          <p className="text-xs text-text-muted" style={{ fontFamily: 'var(--sc-font-mono), monospace' }}>
            {post.category} &middot; {formatDate(post.date)}
          </p>
        </div>
      </article>
    </Link>
  );
}
