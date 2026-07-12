import { BOOKMARK_TOOLKIT } from './bookmarkToolkit'
import { DEPREM_TAKIBI } from './depremTakibi'

export interface BreadcrumbItem {
  label: string
  /** Omit `to` for the current page (non-link). */
  to?: string
}

/** Longest path first — first exact match wins. */
const TRAILS: { path: string; items: BreadcrumbItem[] }[] = [
  {
    path: BOOKMARK_TOOLKIT.privacyPath,
    items: [
      { label: 'Home', to: '/' },
      { label: 'Tools', to: '/#tools' },
      { label: 'Bookmark Toolkit', to: BOOKMARK_TOOLKIT.path },
      { label: 'Privacy' },
    ],
  },
  {
    path: BOOKMARK_TOOLKIT.path,
    items: [
      { label: 'Home', to: '/' },
      { label: 'Tools', to: '/#tools' },
      { label: 'Bookmark Toolkit' },
    ],
  },
  {
    path: DEPREM_TAKIBI.path,
    items: [
      { label: 'Home', to: '/' },
      { label: 'Tools', to: '/#tools' },
      { label: 'Deprem Takibi' },
    ],
  },
]

export function getBreadcrumbs(pathname: string): BreadcrumbItem[] | null {
  const trail = TRAILS.find((entry) => entry.path === pathname)
  return trail?.items ?? null
}
