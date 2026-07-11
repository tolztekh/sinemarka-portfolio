import { CONTACT } from '../data/content'
import ContactForm from './ContactForm'

function ArrowUpRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  )
}

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-b border-t-border"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(to_right,var(--t-grid)_1px,transparent_1px),linear-gradient(to_bottom,var(--t-grid)_1px,transparent_1px)] [background-size:56px_56px]"
        aria-hidden="true"
      />
      <div
        className="section-texture pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-24">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:gap-16">
          <div>
            <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
              / 03 — Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
            >
              Get in Touch
            </h2>
            <p className="mt-6 max-w-xs text-t-text-secondary">
              Working on something interesting, or just want to say hello? Send a
              message or reach out directly.
            </p>

            <div className="mt-8 grid gap-px border border-t-border bg-t-border">
              <a
                href={`mailto:${CONTACT.email}`}
                className="focus-ring group flex items-center gap-4 bg-t-surface p-4 text-t-accent transition-colors duration-200 hover:bg-t-hover hover:text-white"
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
                  className="shrink-0"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                <span className="text-sm font-medium">{CONTACT.email}</span>
                <ArrowUpRightIcon />
              </a>

              <div className="flex items-center gap-4 bg-t-surface p-4">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-t-accent"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="text-sm font-medium">{CONTACT.location}</span>
              </div>

              <a
                href={CONTACT.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="focus-ring group flex items-center justify-between gap-4 bg-t-surface p-4 transition-colors duration-200 hover:bg-t-hover"
              >
                <span className="flex items-center gap-2 text-sm font-medium">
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
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                  GitHub
                </span>
                <ArrowUpRightIcon />
              </a>

              <a
                href={CONTACT.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter profile"
                className="focus-ring group flex items-center justify-between gap-4 bg-t-surface p-4 transition-colors duration-200 hover:bg-t-hover"
              >
                <span className="flex items-center gap-2 text-sm font-medium">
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
                    <path d="M4 4l16 16" />
                    <path d="M20 4L4 20" />
                  </svg>
                  Twitter / X
                </span>
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
