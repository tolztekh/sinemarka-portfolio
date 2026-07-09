export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#projects', label: 'Projects' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
] as const

export interface Project {
  id: string
  title: string
  tag: string
  description: string
  href: string
}

export const PROJECTS: Project[] = [
  {
    id: '01',
    title: 'Sinemarka.com',
    tag: 'Brand',
    description:
      'The Sinemarka home on the web — studio identity, services, and the central hub for Bilal Gümüş’s development work.',
    href: 'https://sinemarka.com',
  },
  {
    id: '02',
    title: 'Websitesi.Pro',
    tag: 'Platform',
    description:
      'A professional web presence platform helping businesses launch fast, polished sites with modern tooling.',
    href: 'https://websitesi.pro',
  },
  {
    id: '03',
    title: 'DailyArt.News',
    tag: 'Editorial',
    description:
      'A daily art and culture publication surfacing curated stories, visuals, and creative work from around the world.',
    href: 'https://dailyart.news',
  },
  {
    id: '04',
    title: 'Sinema.App',
    tag: 'Media',
    description:
      'A cinema-focused application for discovering films, showtimes, and curated movie experiences.',
    href: 'https://sinema.app',
  },
  {
    id: '05',
    title: 'Oyyn.App',
    tag: 'Gaming',
    description:
      'An interactive gaming platform built for discovery, play, and community around digital games.',
    href: 'https://oyyn.app',
  },
  {
    id: '06',
    title: 'İslamiyet.App',
    tag: 'Education',
    description:
      'A thoughtful Islamic knowledge app offering structured content, resources, and daily learning paths.',
    href: 'https://islamiyet.app',
  },
]

export const SKILLS = [
  'React',
  'TypeScript',
  'Node.js',
  'Design Systems',
  'Accessibility',
  'Performance',
] as const

export const CONTACT = {
  email: 'dev@sinemarka.com',
  location: 'Istanbul, Turkey',
  github: 'https://github.com/tolztekh/',
  linkedin: '#',
} as const
