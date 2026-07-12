export const DEPREM_TAKIBI = {
  name: 'Deprem Takibi',
  path: '/tools/deprem-takibi',
  logo: '/deprem-takibi.png',
  banner: '/tools/deprem-takibi/deprem-takibi-banner.webp',
  screenshot: '/tools/deprem-takibi/deprem-takibi-screenshot.webp',
  liveUrl: 'https://deprem.sinemarka.com/',
  github: 'https://github.com/tolztekh/Deprem-Takibi',
  supportEmail: 'dev@sinemarka.com',
  tagline: 'Canlı sismik izleme · Acil durum rehberi · Harita & liste',
} as const

export const DEPREM_FEATURES = [
  {
    title: 'Live feeds',
    description:
      'Kandilli, AFAD, and USGS earthquake data with automatic refresh about every 60 seconds.',
  },
  {
    title: 'Interactive map',
    description:
      'Leaflet map with markers sized and colored by magnitude so strong events stand out immediately.',
  },
  {
    title: 'Smart filters',
    description:
      'Search by region and filter by magnitude thresholds — all events, 3.0+, or 5.0+.',
  },
  {
    title: 'Safety guide',
    description:
      'Drop–Cover–Hold and preparedness content so the app is useful before, during, and after a quake.',
  },
  {
    title: 'SOS overlay',
    description:
      'One-tap dial to 112 emergency services and 122 AFAD when seconds matter.',
  },
  {
    title: 'Installable PWA',
    description:
      'Add it to your home screen with an offline-capable shell for quicker access on mobile.',
  },
] as const

export const DEPREM_STEPS = [
  'Open deprem.sinemarka.com — no account required.',
  'Watch live events on the map and list as Kandilli, AFAD, and USGS feeds refresh.',
  'Filter by magnitude or search a region when you need focus.',
  'Use the safety guide and SOS dialers when you need official emergency contacts.',
] as const

export const DEPREM_SOURCES = [
  {
    name: 'Kandilli / AFAD',
    href: 'https://api.orhanaydogdu.com.tr',
    note: 'via Orhan Aydoğdu API',
  },
  {
    name: 'USGS Earthquake Catalog',
    href: 'https://earthquake.usgs.gov/',
    note: 'global catalog',
  },
] as const

export const DEPREM_SCREENSHOTS: { src: string; alt: string; caption: string }[] = [
  {
    src: '/tools/deprem-takibi/deprem-takibi-screenshot.webp',
    alt: 'Deprem Takibi live map and earthquake list',
    caption: 'Live map & list',
  },
  {
    src: '/tools/deprem-takibi/deprem-takibi-screenshot-02.webp',
    alt: 'Deprem Takibi earthquake detail and filters',
    caption: 'Detail & filters',
  },
  {
    src: '/tools/deprem-takibi/deprem-takibi-screenshot-03.webp',
    alt: 'Deprem Takibi safety guide and SOS overlay',
    caption: 'Guide & SOS',
  },
]
