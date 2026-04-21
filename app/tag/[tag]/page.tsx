import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllTags, getPostsByTag } from '@/lib/posts';
import { PostCard } from '@/components/blog/PostCard';

export async function generateStaticParams() {
  return getAllTags().map((tag) => ({ tag }));
}

export async function generateMetadata(props: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const { tag } = await props.params;
  return {
    title: `#${tag}`,
    description: `Posts tagged ${tag} on the SuperCollective blog.`,
  };
}

export default async function TagPage(props: {
  params: Promise<{ tag: string }>;
}) {
  const { tag } = await props.params;
  const posts = getPostsByTag(tag);
  if (posts.length === 0) notFound();

  return (
    <>
      <section className="pt-36 pb-10 px-6 text-center max-w-[800px] mx-auto">
        <Link
          href="/"
          className="inline-block text-sm text-text-muted hover:text-accent mb-5"
          style={{ fontFamily: 'var(--sc-font-mono), monospace' }}
        >
          ← All posts
        </Link>
        <h1
          className="text-4xl md:text-5xl font-medium text-ink mb-4"
          style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
        >
          #{tag}
        </h1>
        <p className="text-lg text-text-dim">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'} tagged{' '}
          <em>{tag}</em>.
        </p>
      </section>

      <section className="max-w-[1100px] mx-auto px-6 py-12 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
