'use client';

import Link from 'next/link';
import { Nav, ThemeToggle } from '@supercollective/ui';
import { MARKETING_ORIGIN, DOCS_ORIGIN } from '@/lib/site';

const navLinks = [
  { href: `${MARKETING_ORIGIN}/platform`, label: 'Platform', external: true },
  { href: `${MARKETING_ORIGIN}/pricing`, label: 'Pricing', external: true },
  { href: `${MARKETING_ORIGIN}/customers`, label: 'Customers', external: true },
  { href: '/', label: 'Blog' },
  { href: DOCS_ORIGIN, label: 'Docs', external: true },
  { href: `${MARKETING_ORIGIN}/about`, label: 'About', external: true },
];

/**
 * Blog site nav — "Blog" links to `/` (this subdomain's root) and
 * cross-links every other tab back to marketing / docs. Active-state
 * on the Blog tab since that's always the section we're in.
 */
export function SiteNav() {
  return (
    <Nav
      LinkComponent={Link}
      currentPath="/"
      brand="SuperCollective"
      logoHref={`${MARKETING_ORIGIN}/`}
      links={navLinks}
      actions={
        <>
          <ThemeToggle />
          <Link
            href={`${MARKETING_ORIGIN}/signup`}
            className="sc-btn-primary-sm"
          >
            Start free <span style={{ marginLeft: 2 }}>→</span>
          </Link>
        </>
      }
      mobileActions={
        <Link
          href={`${MARKETING_ORIGIN}/signup`}
          className="sc-btn-primary-sm"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          Start free <span style={{ marginLeft: 2 }}>→</span>
        </Link>
      }
    />
  );
}
