import { SITE_URL } from '@/lib/site';
import type { Metadata } from 'next';
import { Figtree, Roboto_Mono } from 'next/font/google';
import Link from 'next/link';
import { DevAnnotations } from '@/components/DevAnnotations';
import { DevTypeSidebar } from '@/components/DevTypeSidebar';
import { ogImage } from '@/lib/pictures';
import './globals.css';

const figtree = Figtree({
  subsets: ['latin'],
  variable: '--font-figtree',
});

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  variable: '--font-roboto-mono',
});

// The picture for shared links, for every page that does not bring its own
const image = ogImage('home');

export const metadata: Metadata = {
  // Social cards need absolute image URLs, relative ones resolve against this
  metadataBase: new URL(SITE_URL),
  title: 'Simon Emanuel',
  description: 'Personal website and blog - Blogosphere 2.0',
  robots: 'follow, index',
  openGraph: {
    siteName: 'Simon Emanuel',
    title: 'Simon Emanuel',
    description: 'Personal website and blog - Blogosphere 2.0',
    images: image,
  },
  twitter: {
    card: image ? 'summary_large_image' : 'summary',
    site: '@schmidsi',
  },
  alternates: {
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // Browser extensions add attributes to <html> before React hydrates (seen:
    // data-ube-extension). This silences the mismatch for this element only.
    <html
      lang="en"
      className={`${figtree.variable} ${robotoMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans text-ink">
        <div className="max-w-2xl p-8">
          {children}
          <footer className="t-meta mt-16">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            {' · '}
            <Link href="/design/brand/" className="hover:underline">
              Brand manual
            </Link>
            {' · '}
            <a href="/rss.xml" className="hover:underline">
              RSS
            </a>
            {' · '}
            <a
              href="https://app.ens.domains/ses.eth"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              ses.eth
            </a>
          </footer>
        </div>
        <DevAnnotations />
        <DevTypeSidebar />
      </body>
    </html>
  );
}
