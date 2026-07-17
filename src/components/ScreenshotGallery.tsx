import { useEffect, useId, useState } from 'react'
import { useLocale } from '../context/LocaleContext'

export interface ScreenshotItem {
  src: string
  alt: string
  caption?: string
}

interface ScreenshotGalleryProps {
  items: ScreenshotItem[]
  headingId?: string
}

export default function ScreenshotGallery({
  items,
  headingId = 'screenshots-heading',
}: ScreenshotGalleryProps) {
  const { m } = useLocale()
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const labelId = useId()
  const active = activeIndex === null ? null : items[activeIndex]

  useEffect(() => {
    if (activeIndex === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % items.length,
        )
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + items.length) % items.length,
        )
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [activeIndex, items.length])

  if (items.length === 0) return null

  return (
    <>
      <ul
        className={
          items.length === 1
            ? 'mt-12 max-w-3xl'
            : 'mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'
        }
      >
        {items.map((item, index) => (
          <li key={item.src} className="border border-t-border">
            <button
              type="button"
              onClick={() => setActiveIndex(index)}
              className="focus-ring group flex h-full w-full flex-col bg-t-card text-left transition-colors duration-200 hover:bg-t-hover"
              aria-label={`${m.a11y.openScreenshot}: ${item.alt}`}
            >
              <div className="aspect-[16/10] overflow-hidden border-b border-t-border bg-t-bg">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="p-4">
                <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-t-accent-alt">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <p className="mt-2 text-sm text-t-text-secondary">
                  {item.caption ?? item.alt}
                </p>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {active && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelId}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="focus-ring absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center bg-white text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white"
            aria-label={m.a11y.closeLightbox}
            onClick={() => setActiveIndex(null)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                className="focus-ring absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white"
                aria-label={m.a11y.previousScreenshot}
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex((index) =>
                    index === null ? null : (index - 1 + items.length) % items.length,
                  )
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="focus-ring absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-white text-carbon-gray-100 transition-colors duration-200 hover:bg-t-accent-alt hover:text-white md:right-16"
                aria-label={m.a11y.nextScreenshot}
                onClick={(event) => {
                  event.stopPropagation()
                  setActiveIndex((index) =>
                    index === null ? null : (index + 1) % items.length,
                  )
                }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </>
          )}

          <figure
            className="max-h-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={active.src}
              alt={active.alt}
              className="max-h-[80vh] w-auto max-w-full object-contain"
            />
            <figcaption
              id={labelId}
              className="mt-4 text-center font-plex-mono text-xs uppercase tracking-[0.15em] text-white/80"
            >
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
              {active.caption ? ` · ${active.caption}` : ''}
            </figcaption>
          </figure>
        </div>
      )}

      <p className="sr-only" id={headingId}>
        {m.bookmark.screenshotsTitle}
      </p>
    </>
  )
}
