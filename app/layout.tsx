import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Newsreader, Figtree, JetBrains_Mono } from 'next/font/google';
import { ThemeProvider } from '@supercollective/ui';

import '@supercollective/ui/styles.css';
import './globals.css';

import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';

const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  axes: ['opsz'],
});

const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'SuperCollective Blog',
    template: '%s — SuperCollective Blog',
  },
  description:
    'Notes from the agent frontier — engineering, architecture, and product lessons from building the durable runtime for AI agents.',
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${newsreader.variable} ${figtree.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-cream">
        <ThemeProvider defaultTheme="light">
          <SiteNav />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
