import { Feed } from 'feed';
import { getAllPosts } from '@/lib/posts';
import { BLOG_ORIGIN, postUrl } from '@/lib/site';

export async function GET() {
  const posts = getAllPosts();

  const feed = new Feed({
    title: 'SuperCollective Blog',
    description:
      'Notes from the agent frontier — engineering, architecture, and product lessons from building the durable runtime for AI agents.',
    id: BLOG_ORIGIN,
    link: BLOG_ORIGIN,
    language: 'en',
    copyright: `© ${new Date().getFullYear()} SuperCollective, Inc.`,
    feedLinks: {
      rss2: `${BLOG_ORIGIN}/rss.xml`,
    },
    author: {
      name: 'SuperCollective',
      link: BLOG_ORIGIN,
    },
  });

  for (const post of posts) {
    feed.addItem({
      title: post.title,
      id: postUrl(post.slug),
      link: postUrl(post.slug),
      description: post.description,
      date: new Date(post.date + 'T00:00:00Z'),
      author: [
        {
          name: post.author.name,
        },
      ],
      category: post.tags.map((tag) => ({ name: tag })),
    });
  }

  return new Response(feed.rss2(), {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
