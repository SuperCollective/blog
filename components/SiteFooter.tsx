import Link from 'next/link';
import { Footer } from '@supercollective/ui';
import { MARKETING_ORIGIN, DOCS_ORIGIN } from '@/lib/site';

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'Platform', href: `${MARKETING_ORIGIN}/platform`, external: true },
      { label: 'Pricing', href: `${MARKETING_ORIGIN}/pricing`, external: true },
      { label: 'Documentation', href: DOCS_ORIGIN, external: true },
      { label: 'Changelog', href: `${MARKETING_ORIGIN}/changelog`, external: true },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: `${MARKETING_ORIGIN}/about`, external: true },
      { label: 'Customers', href: `${MARKETING_ORIGIN}/customers`, external: true },
      { label: 'Blog', href: '/' },
      { label: 'Careers', href: `${MARKETING_ORIGIN}/careers`, external: true },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'Contact', href: `${MARKETING_ORIGIN}/contact`, external: true },
      { label: 'Talk to sales', href: `${MARKETING_ORIGIN}/contact`, external: true },
      {
        label: 'Community',
        href: 'https://discord.gg/supercollective',
        external: true,
      },
      {
        label: 'GitHub',
        href: 'https://github.com/supercollective',
        external: true,
      },
      { label: 'RSS', href: '/rss.xml' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: `${MARKETING_ORIGIN}/privacy`, external: true },
      { label: 'Terms', href: `${MARKETING_ORIGIN}/terms`, external: true },
      { label: 'Security', href: `${MARKETING_ORIGIN}/security`, external: true },
      { label: 'SOC 2', href: `${MARKETING_ORIGIN}/security`, external: true },
    ],
  },
];

const socials = [
  { href: 'https://github.com/supercollective', label: 'GitHub' as const },
  { href: 'https://x.com/supercollective', label: 'X' as const },
  { href: 'https://linkedin.com/company/supercollective', label: 'LinkedIn' as const },
];

export function SiteFooter() {
  return (
    <Footer
      LinkComponent={Link}
      brand="SuperCollective"
      tagline="The durable runtime for AI agents in production."
      columns={columns}
      socials={socials}
      copyright={`© ${new Date().getFullYear()} SuperCollective, Inc. · San Jose, CA`}
    />
  );
}
