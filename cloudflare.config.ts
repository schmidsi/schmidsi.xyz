import { SITE_URL } from './lib/site.ts';
export default {
  worker: {
    name: 'siemanu',
    compatibilityDate: '2026-12-01',
    domains: [new URL(SITE_URL).hostname],
    workersDev: false,
    assets: { notFoundHandling: '404-page' },
  },
};
