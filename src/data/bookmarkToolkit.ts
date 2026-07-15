export const BOOKMARK_TOOLKIT = {
  name: 'Sinemarka Bookmark Toolkit',
  version: '1.0.1',
  path: '/tools/sinemarka-bookmark-toolkit',
  privacyPath: '/tools/sinemarka-bookmark-toolkit/privacy',
  logo: '/bookmark-toolkit.png',
  banner: '/tools/sinemarka-bookmark-toolkit/bookmark-toolkit-banner.webp',
  github: 'https://github.com/tolztekh/sinemarka-bookmark-toolkit',
  firefoxUrl: 'https://addons.mozilla.org/en-US/firefox/addon/sinemarka-bookmark-toolkit/',
  chromeUrl: 'https://chromewebstore.google.com/detail/sinemarka-bookmark-toolki/aakpojompkkpfgckmaaoaehaghepanck',
  privacyUpdated: 'July 11, 2026',
} as const

export const BOOKMARK_FEATURES = [
  {
    title: 'Health scan',
    description:
      'Check bookmarks and open tabs in batches. Resume long scans, scan a single URL, or scan an entire folder.',
  },
  {
    title: 'Smart statuses',
    description:
      'Working, broken, redirected, protected (Cloudflare), and skipped — with HTTP codes and plain-language notes.',
  },
  {
    title: 'Archive, don’t panic-delete',
    description:
      'Move broken links to an archive folder and open Wayback Machine copies when you need them.',
  },
  {
    title: 'Organize & dedupe',
    description:
      'Group by domain, find duplicates, drag bookmarks between folders, rename and reorganize your tree.',
  },
  {
    title: 'Exports that impress',
    description:
      'Branded HTML, JSON, and Markdown reports with favicons, filters, and your active theme — plus a browser-importable file.',
  },
  {
    title: 'Themes & languages',
    description:
      'Light, dark, and Rosé themes, adjustable fonts, and a multilingual UI (English, Türkçe, Español).',
  },
] as const

export const BOOKMARK_STEPS = [
  'Install the extension for Chrome or Firefox.',
  'Scan all bookmarks, a folder, or individual links — progress saves automatically.',
  'Filter by status or folder, select items, then archive, fix redirects, or export.',
  'Undo if you change your mind — snapshots keep your tree safe.',
] as const

export const BOOKMARK_SCREENSHOTS: { src: string; alt: string; caption: string }[] = [
  {
    src: '/tools/sinemarka-bookmark-toolkit/01-bookmarks-overview-light-optimized.webp',
    alt: 'Bookmarks overview in light theme',
    caption: 'Bookmarks overview',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/02-broken-links-light-optimized.webp',
    alt: 'Broken links filter in light theme',
    caption: 'Broken links',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/03-scanning-in-progress-dark-optimized.webp',
    alt: 'Scan in progress in dark theme',
    caption: 'Scanning in progress',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/05-organize-by-domain-rose-optimized.webp',
    alt: 'Organize by domain in rose theme',
    caption: 'Organize by domain',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/06-find-duplicates-rose-optimized.webp',
    alt: 'Find duplicates in rose theme',
    caption: 'Find duplicates',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/07-exported-html-report-light-optimized.webp',
    alt: 'Exported HTML report in light theme',
    caption: 'Exported HTML report',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/08-settings-themes-light-optimized.webp',
    alt: 'Settings and themes in light theme',
    caption: 'Settings & themes',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/09-folders-view-dark-optimized.webp',
    alt: 'Folders view in dark theme',
    caption: 'Folders view',
  },
  {
    src: '/tools/sinemarka-bookmark-toolkit/10-tabs-view-dark-optimized.webp',
    alt: 'Tabs view in dark theme',
    caption: 'Tabs view',
  },
]
