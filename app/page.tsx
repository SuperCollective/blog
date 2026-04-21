import { getAllPosts } from '@/lib/posts';
import { CategoryFilter } from '@/components/blog/CategoryFilter';
import { NewsletterForm } from '@/components/blog/NewsletterForm';
import { FeaturedPost } from '@/components/blog/FeaturedPost';
import { PostCard } from '@/components/blog/PostCard';

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== featured?.slug);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="pt-40 pb-12 px-6 text-center max-w-[800px] mx-auto">
        <p
          className="text-sm tracking-wide text-text-muted uppercase mb-6"
          style={{ fontFamily: 'var(--sc-font-mono), monospace' }}
        >
          <span className="pulse-dot" />
          Blog
        </p>
        <h1
          className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.15] text-ink mb-6"
          style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
        >
          Notes from the <em>agent frontier</em>.
        </h1>
        <p className="text-lg text-text-dim leading-relaxed max-w-[600px] mx-auto">
          Engineering deep-dives, architecture patterns, and lessons learned
          building the production runtime for AI agents.
        </p>
        <CategoryFilter />
      </section>

      {/* ---- Featured Post ---- */}
      {featured && (
        <section className="max-w-[1100px] mx-auto px-6 py-16">
          <FeaturedPost post={featured} />
        </section>
      )}

      {/* ---- Post Grid ---- */}
      <section className="max-w-[1100px] mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>

      {/* ---- Newsletter ---- */}
      <section className="bg-cream-2 py-20 px-6">
        <div className="max-w-[600px] mx-auto text-center">
          <h2
            className="text-3xl md:text-4xl font-medium text-ink mb-4"
            style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
          >
            Get the best <em>agent engineering</em> content, monthly.
          </h2>
          <p className="text-text-dim leading-relaxed mb-8">
            A curated newsletter with our latest posts, open-source updates, and
            things we&apos;re reading across the agent ecosystem. No spam, ever.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
