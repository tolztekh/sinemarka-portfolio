import { useLocale } from '../context/LocaleContext'

export default function About() {
  const { m } = useLocale()

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-t-border bg-t-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            {m.about.eyebrow}
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            {m.about.title}
          </h2>
        </div>

        <div className="max-w-prose text-base leading-relaxed text-t-text-secondary md:text-lg">
          <p>{m.about.p1}</p>
          <p className="mt-6">{m.about.p2}</p>
          <p className="mt-6">{m.about.p3}</p>

          <ul
            className="mt-8 grid grid-cols-2 gap-px border border-t-border bg-t-border sm:grid-cols-3"
            aria-label={m.a11y.skills}
          >
            {m.about.skills.map((skill) => (
              <li
                key={skill}
                className="bg-t-bg px-4 py-3 font-plex-mono text-xs uppercase tracking-[0.15em] text-t-text"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
