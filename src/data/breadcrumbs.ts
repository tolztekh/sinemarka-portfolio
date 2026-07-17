import { BOOKMARK_TOOLKIT } from './bookmarkToolkit'
import { DEPREM_TAKIBI } from './depremTakibi'
import type { Messages } from '../i18n/types'

export interface BreadcrumbItem {
  label: string
  /** Omit `to` for the current page (non-link). */
  to?: string
}

/** Longest path first — first exact match wins. */
export function getBreadcrumbs(
  pathname: string,
  labels: Messages['breadcrumbs'],
): BreadcrumbItem[] | null {
  const trails: { path: string; items: BreadcrumbItem[] }[] = [
    {
      path: BOOKMARK_TOOLKIT.privacyPath,
      items: [
        { label: labels.home, to: '/' },
        { label: labels.tools, to: '/#tools' },
        { label: labels.bookmarkToolkit, to: BOOKMARK_TOOLKIT.path },
        { label: labels.privacy },
      ],
    },
    {
      path: BOOKMARK_TOOLKIT.path,
      items: [
        { label: labels.home, to: '/' },
        { label: labels.tools, to: '/#tools' },
        { label: labels.bookmarkToolkit },
      ],
    },
    {
      path: DEPREM_TAKIBI.path,
      items: [
        { label: labels.home, to: '/' },
        { label: labels.tools, to: '/#tools' },
        { label: labels.depremTakibi },
      ],
    },
  ]

  const trail = trails.find((entry) => entry.path === pathname)
  return trail?.items ?? null
}
