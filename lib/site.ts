// The same static export is also available through IPFS gateways.
export const SITE_URL = 'https://siemanu.com';

// Next merges metadata per top-level key, so a page that sets `alternates`
// drops the layout's RSS link unless it repeats it
export function alternates(path: string) {
  return {
    canonical: path,
    types: { 'application/rss+xml': '/rss.xml' },
  };
}
