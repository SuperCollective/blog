import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

/**
 * Typography map for MDX bodies. `@next/mdx` auto-discovers this file
 * at the repo root. The shell page (app/[slug]/page.tsx) renders the
 * title + meta outside of MDX, so `h1` here is unlikely to be used —
 * styled anyway for completeness.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => <h1 className="sc-h1">{children}</h1>,
    h2: ({ children }) => (
      <h2
        className="font-serif text-2xl md:text-3xl font-medium text-ink mt-12 mb-4 leading-tight"
        style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        className="font-serif text-xl md:text-2xl font-medium text-ink mt-10 mb-3 leading-snug"
        style={{ fontFamily: 'var(--sc-font-serif), Georgia, serif' }}
      >
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-text-body leading-[1.75] my-5">{children}</p>
    ),
    a: ({ href, children, ...rest }: AnchorHTMLAttributes<HTMLAnchorElement> & { children?: ReactNode }) => {
      const isExternal = href?.startsWith('http');
      if (isExternal) {
        return (
          <a
            href={href}
            className="text-accent hover:text-accent-hover underline underline-offset-2"
            target="_blank"
            rel="noopener noreferrer"
            {...rest}
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          href={href ?? '#'}
          className="text-accent hover:text-accent-hover underline underline-offset-2"
        >
          {children}
        </Link>
      );
    },
    ul: ({ children }) => (
      <ul className="list-disc pl-6 my-5 space-y-2 text-text-body leading-[1.75]">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal pl-6 my-5 space-y-2 text-text-body leading-[1.75]">{children}</ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-5 py-1 my-6 italic text-text-dim">
        {children}
      </blockquote>
    ),
    code: ({ children, ...rest }) => (
      <code
        className="text-[0.92em] px-[0.35em] py-[0.15em] rounded-md border border-line bg-cream-2 text-accent"
        style={{ fontFamily: 'var(--sc-font-mono), ui-monospace, monospace' }}
        {...rest}
      >
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre
        className="bg-cream-2 border border-line rounded-xl p-5 my-6 overflow-x-auto text-[0.9em] leading-relaxed"
        style={{ fontFamily: 'var(--sc-font-mono), ui-monospace, monospace' }}
      >
        {children}
      </pre>
    ),
    hr: () => <hr className="my-10 border-0 border-t border-line" />,
    ...components,
  };
}
