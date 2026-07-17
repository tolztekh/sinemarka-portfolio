import { Link } from 'react-router-dom'
import { useLocale } from '../context/LocaleContext'
import type { BreadcrumbItem } from '../data/breadcrumbs'

function Chevron() {
  return (
    <span className="text-t-muted" aria-hidden="true">
      /
    </span>
  )
}

export default function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const { m } = useLocale()
  if (items.length === 0) return null

  return (
    <nav aria-label={m.a11y.breadcrumb} className="border-b border-t-border bg-t-bg">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-4 py-3 font-plex-mono text-[11px] uppercase tracking-[0.15em] md:px-8">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-x-2">
              {index > 0 ? <Chevron /> : null}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="focus-ring text-t-muted transition-colors duration-200 hover:text-t-accent"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  className="text-t-text-secondary"
                  aria-current={isLast ? 'page' : undefined}
                >
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
