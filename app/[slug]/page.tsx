import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllPosts, getPostBySlug, formatDate } from '@/lib/posts';
import { NewsletterForm } from '@/components/blog/NewsletterForm';

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  // Dynamic import of the MDX body. @next/mdx compiles the .mdx file to
  // a React component at build time; this import resolves statically.
  const { default: MDXBody } = await import(`@/content/posts/${slug}.mdx`);

  return (
    <>
      {/* ---- Hero ---- */}
      <header className="pt-36 pb-10 px-6 max-w-[820px] mx-auto">
        <div className="mb-5 flex flex-wrap items-center gap-3 text-sm">
          <Link
            href={`/tag/${post.tags[0] ?? post.category.toLowerCase()}`}
            className="px-3 py-1 rounded-full bg-accent-soft text-accent-ink text-xs font-medium"
          >
            {post.category}
          </Link>
          <span className="text-text-muted" style={{ fontFamily: 'var(--sc-font-mono), monospace' }}>
            {formatDate(post.date)} &middot; {post.readTime}
          </span>
        </div>
        <h1
          className="text-4xl md:text-5xl font-medium leading-[1.15] text-ink mb-5"
          style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
        >
          {post.title}
        </h1>
        <p className="text-xl text-text-dim leading-relaxed">{post.description}</p>
        <div className="flex items-center gap-3 mt-8">
          <div className="w-10 h-10 rounded-full bg-gradient-v1 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-ink">{post.author.name}</p>
            <p className="text-xs text-text-muted">{post.author.role}</p>
          </div>
        </div>
      </header>

      {/* ---- Body ---- */}
      <article className="max-w-[760px] mx-auto px-6 pb-20">
        <MDXBody />

        {post.tags.length > 0 && (
          <div className="mt-16 pt-8 border-t border-line flex flex-wrap gap-2">
            <span className="text-sm text-text-muted mr-1">Tags:</span>
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/tag/${tag}`}
                className="px-3 py-1 rounded-full bg-cream-2 text-text-dim text-xs hover:bg-cream-3 hover:text-text-body transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </article>

      {/* ---- Newsletter ---- */}
      <section className="bg-cream-2 py-16 px-6">
        <div className="max-w-[600px] mx-auto text-center">
          <h2
            className="text-2xl md:text-3xl font-medium text-ink mb-4"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            Get the next one in your inbox.
          </h2>
          <p className="text-text-dim leading-relaxed mb-8">
            One email a month with our best agent-engineering writing. No spam.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
