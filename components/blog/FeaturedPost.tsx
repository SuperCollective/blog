import Link from 'next/link';
import type { Post } from '@/lib/posts';
import { formatDate } from '@/lib/posts';

/**
 * Featured post — full-width 2-column slab at the top of the index.
 * Text on the right, gradient+glyph art on the left.
 */
export function FeaturedPost({ post }: { post: Post }) {
  return (
    <Link href={`/${post.slug}`} className="block group">
      <article className="rounded-2xl border border-line overflow-hidden bg-paper shadow-md grid md:grid-cols-2 hover:shadow-lg transition-shadow">
        <div
          className={`bg-gradient-${post.gradient} flex items-center justify-center min-h-[280px] md:min-h-0`}
        >
          <span
            className="text-white/30 text-[120px] select-none"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            {post.glyph}
          </span>
        </div>
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <p className="text-sm text-text-muted mb-3" style={{ fontFamily: 'var(--sc-font-mono), monospace' }}>
            {post.category} &middot; {formatDate(post.date)} &middot; {post.readTime}
          </p>
          <h2
            className="text-2xl md:text-3xl font-medium text-ink mb-4 leading-tight group-hover:text-accent transition-colors"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            {post.title}
          </h2>
          <p className="text-text-dim leading-relaxed mb-6">{post.description}</p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-gradient-v1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-ink">{post.author.name}</p>
              <p className="text-xs text-text-muted">{post.author.role}</p>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
