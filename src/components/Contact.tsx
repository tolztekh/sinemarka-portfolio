import { CONTACT } from '../data/content'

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
      className="border-b border-carbon-gray-20 dark:border-carbon-gray-100-2"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-carbon-gray-70 dark:text-carbon-gray-80">
            / 03 — Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-carbon-gray-100 dark:text-carbon-gray-10 md:text-4xl"
          >
            Get in Touch
          </h2>
          <p className="mt-6 max-w-xs text-carbon-gray-90 dark:text-carbon-gray-30">
            Working on something interesting, or just want to say hello? The
            fastest route is email.
          </p>
        </div>

        <div className="grid gap-px border border-carbon-gray-20 bg-carbon-gray-20 sm:grid-cols-2 dark:border-carbon-gray-100-2 dark:bg-carbon-gray-100-2">
          <a
            href={`mailto:${CONTACT.email}`}
            className="focus-ring group flex flex-col justify-between gap-8 bg-white p-6 transition-colors duration-200 hover:bg-carbon-gray-20 dark:bg-carbon-gray-100-2 dark:hover:bg-carbon-gray-90"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-carbon-blue-60 dark:text-carbon-blue-50"
              aria-hidden="true"
            >
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <div>
              <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
                Email
              </p>
              <p className="mt-2 flex items-center gap-2 text-lg font-medium text-carbon-blue-60 dark:text-carbon-blue-50">
                {CONTACT.email}
                <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRightIcon />
                </span>
              </p>
            </div>
          </a>

          <div className="flex flex-col justify-between gap-8 bg-white p-6 dark:bg-carbon-gray-100-2">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-carbon-blue-60 dark:text-carbon-blue-50"
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <div>
              <p className="font-plex-mono text-[11px] uppercase tracking-[0.15em] text-carbon-gray-70 dark:text-carbon-gray-80">
                Based in
              </p>
              <p className="mt-2 text-lg font-medium">{CONTACT.location}</p>
            </div>
          </div>

          <a
            href={CONTACT.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="focus-ring group flex items-center justify-between gap-4 bg-white p-6 transition-colors duration-200 hover:bg-carbon-gray-20 dark:bg-carbon-gray-100-2 dark:hover:bg-carbon-gray-90"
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
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRightIcon />
            </span>
          </a>

          <a
            href={CONTACT.linkedin}
            aria-label="LinkedIn profile"
            className="focus-ring group flex items-center justify-between gap-4 bg-white p-6 transition-colors duration-200 hover:bg-carbon-gray-20 dark:bg-carbon-gray-100-2 dark:hover:bg-carbon-gray-90"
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
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              LinkedIn
            </span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRightIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
