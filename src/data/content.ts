export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#tools', label: 'Tools' },
  { href: '#contact', label: 'Contact' },
] as const

export interface Project {
  id: string
  title: string
  tag: string
  description: string
  href: string
  favicon: string
}

export interface ToolItem {
  id: string
  title: string
  tag: string
  description: string
  href: string
  logo: string
  kind?: 'extension' | 'plugin' | 'webapp'
  productUrl?: string
  /** Optional hover peek image on the tools card */
  banner?: string
  firefoxUrl?: string
  chromeUrl?: string
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Sinemarka.com',
    tag: 'Brand',
    description:
      'The Sinemarka home on the web — studio identity, services, and the central hub for Bilal Gümüş’s development work.',
    href: 'https://sinemarka.com',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://sinemarka.com',
  },
  {
    id: '02',
    title: 'Websitesi.Pro',
    tag: 'Platform',
    description:
      'A professional web presence platform helping businesses launch fast, polished sites with modern tooling.',
    href: 'https://websitesi.pro',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://websitesi.pro',
  },
  {
    id: '03',
    title: 'DailyArt.News',
    tag: 'Editorial',
    description:
      'A daily art and culture publication surfacing curated stories, visuals, and creative work from around the world.',
    href: 'https://dailyart.news',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://dailyart.news',
  },
  {
    id: '04',
    title: 'Sinema.App',
    tag: 'Media',
    description:
      'A cinema-focused application for discovering films, showtimes, and curated movie experiences.',
    href: 'https://sinema.app',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://sinema.app',
  },
  {
    id: '05',
    title: 'Oyyn.App',
    tag: 'Gaming',
    description:
      'An interactive gaming platform built for discovery, play, and community around digital games.',
    href: 'https://oyyn.app',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://oyyn.app',
  },
  {
    id: '06',
    title: 'İslamiyet.App',
    tag: 'Education',
    description:
      'A thoughtful Islamic knowledge app offering structured content, resources, and daily learning paths.',
    href: 'https://islamiyet.app',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://islamiyet.app',
  },
  {
    id: '07',
    title: 'gosterimde.com',
    tag: 'Cinema',
    description:
      'A movie-focused web platform built around what is currently showing, helping visitors discover films and screenings quickly.',
    href: 'https://gosterimde.com',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://gosterimde.com',
  },
  {
    id: '08',
    title: 'who-is.pro',
    tag: 'Utility',
    description:
      'A simple web utility for checking domain and identity-related lookup details with a clean, direct interface.',
    href: 'https://who-is.pro',
    favicon: 'https://www.google.com/s2/favicons?sz=64&domain_url=https://who-is.pro',
  },
]

export const TOOLS: ToolItem[] = [
  {
    id: 'T01',
    title: 'Deprem Takibi',
    tag: 'Web App · PWA',
    description:
      'Real-time earthquake monitoring for Turkey — Kandilli, AFAD, and USGS feeds on an interactive map, with filters, safety guide, and SOS dialers.',
    href: 'https://deprem.sinemarka.com/',
    logo: '/deprem-takibi.png',
    kind: 'webapp',
    productUrl: '/tools/deprem-takibi',
    banner: '/tools/deprem-takibi/deprem-takibi-banner.webp',
  },
  {
    id: 'T02',
    title: 'Google Photos Empty Album Cleaner',
    tag: 'Chrome / Firefox Extension',
    description:
      'Find and bulk-delete empty Google Photos albums — safely, in batches, from your own browser session.',
    href: 'https://github.com/tolztekh/Google-Photos-Empty-Album-Cleaner',
    logo: '/google-photos-empty-album-cleaner.png',
    kind: 'extension',
  },
  {
    id: 'T03',
    title: 'Sinemarka Bookmark Toolkit',
    tag: 'Chrome / Firefox Extension',
    description:
      'Cross-browser (Chrome & Firefox) extension to scan, fix, archive, and reorganize your bookmarks and open tabs — local-first, no cloud, no accounts.',
    href: 'https://github.com/tolztekh/sinemarka-bookmark-toolkit',
    logo: '/bookmark-cleaner.png',
    kind: 'extension',
    productUrl: '/tools/sinemarka-bookmark-toolkit',
    banner: '/tools/sinemarka-bookmark-toolkit/bookmark-toolkit-banner.webp',
    firefoxUrl: 'https://addons.mozilla.org/en-US/firefox/addon/sinemarka-bookmark-toolkit/',
    chromeUrl:
      'https://chromewebstore.google.com/detail/sinemarka-bookmark-toolki/aakpojompkkpfgckmaaoaehaghepanck',
  },
  {
    id: 'T04',
    title: 'Simple External Link Favicon',
    tag: 'WordPress Plugin',
    description:
      'Simple External Link Favicon is a lightweight WordPress plugin that prepends favicons to outbound links in post content. It uses a browser-side lazy loader with provider fallbacks, which keeps the plugin simpler, safer, and faster than a server-driven lookup flow.',
    href: 'https://github.com/tolztekh/Simple-External-Link-Favicon',
    logo: 'https://s.w.org/favicon.ico',
    kind: 'plugin',
  },
]

export const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'WordPress',
  'Hosting / Server Management',
  'Self Hosting',
  'Design Systems',
  'Accessibility',
  'Performance',
] as const

export const CONTACT = {
  email: 'dev@sinemarka.com',
  location: 'Istanbul, Turkey',
  github: 'https://github.com/tolztekh/',
  twitter: 'https://x.com/noctiluca',
} as const
