import { REGION, IS_INDIA } from './region';
import { LANG_COUNT } from './data/languages';
// Public site configuration. Meetings and their capabilities are the product.
// Language counts come from src/data/languages.ts.

export const SITE = {
  name: 'Ollasync',
  domain: 'ollasync.com',
  // This build's own host (see region.ts). Drives canonicals/OG/schema.
  url: REGION.url,
  // The company behind the service, as registered. Shown in the footer, terms, contact and refund policy.
  legalName: 'VICTOR CHASEX PRIVATE LIMITED',
  appUrl: REGION.appUrl,
  // Accounts made before the split live on the India dashboard, so the global site asks which one to open.
  loginUrl: IS_INDIA ? REGION.appUrl : '/login/',
  tagline: 'Meet beyond language.',
  description:
    `Browser-based video meetings with live translation in ${LANG_COUNT} languages, captions, screen sharing, recordings and AI meeting notes.`,
  ogImage: '/og-meeting.png', // fallback blog cover
  // Link-preview image for every page (WhatsApp, LinkedIn, Facebook, X, Slack): the official 1200x630 og-link-preview
  // creative from marketing.networkershome.com (features set), laid out to fill the frame, used as published.
  shareImage: { src: '/og-ollasync-preview.jpg?v=1', width: 1200, height: 630, alt: 'Ollasync: multilingual video meetings with translated captions, voice translation, AI meeting notes and local recording' },
  email: 'hello@ollasync.com',
  salesEmail: 'sales@ollasync.com',
};

export type NavItem = { label: string; href: string; desc?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };

export const NAV: NavGroup[] = [
  // Minimal core menu (2026-11-30): four flat links, no dropdowns. Nav.astro still renders `items` as a dropdown
  // if a group ever needs one again.
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Compare', href: '/vs' },
  { label: 'Blog', href: '/blog' },
  { label: 'Download', href: '/download' },
];

export const FOOTER: { title: string; links: NavItem[] }[] = [
  // Minimal core footer (2026-11-30). The Industries & Roles column was dropped with it: those pages stay live and
  // are reached from /use-cases and the sitemap.
  {
    title: 'Product',
    links: [
      { label: 'Live translation', href: '/features/live-translation' },
      { label: 'Live captions', href: '/features/live-captions' },
      { label: 'Video meetings', href: '/features/video-meetings' },
      { label: 'AI meeting notes', href: '/features/ai' },
      { label: 'Recordings', href: '/features/recordings' },
      { label: 'Desktop apps', href: '/download' },
      { label: 'Self-hosted', href: '/self-hosted' },
      { label: 'OllaPen (free)', href: '/ollapen' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'vs Zoom', href: '/vs/zoom' },
      { label: 'vs Microsoft Teams', href: '/vs/microsoft-teams' },
      { label: 'vs Google Meet', href: '/vs/google-meet' },
      { label: 'vs Webex', href: '/vs/webex' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Use cases', href: '/use-cases' },
      { label: 'Blog', href: '/blog' },
      { label: 'Security', href: '/security' },
      { label: 'Docs', href: '/docs' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Refunds', href: '/refund-policy' },
      { label: 'DPA', href: '/dpa' },
      // 'Open-source licenses' (/licenses) is deliberately unlinked. The page still builds and is
      // still reachable at its URL, but it is the ONE page exempted from scripts/mkt_no_leak.sh —
      // it names LiveKit, NATS, PostgreSQL and DeepFilterNet by design, and linking it from every
      // page's footer published the stack the guard hides everywhere else.
      // The attributions are kept in marketing-site/OPEN_SOURCE_NOTICES.md.
      { label: 'security.txt', href: '/.well-known/security.txt' },
    ],
  },
];
