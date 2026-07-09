import { SKILLS } from '../data/content'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-t-border bg-t-surface"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-t-muted">
            / 01 — About
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-t-text md:text-4xl"
          >
            About Me
          </h2>
        </div>

        <div className="max-w-prose text-base leading-relaxed text-t-text-secondary md:text-lg">
          <p>
            I&apos;m Bilal Gümüş, a web developer based in Istanbul working under
            the Sinemarka brand. I build interfaces that feel calm, considered and
            fast — the kind of software that gets out of the way and lets people do
            their work.
          </p>
          <p className="mt-6">
            My practice sits at the intersection of engineering and design: type
            systems, accessibility, motion, and a strong opinion on grids. I work
            across React, TypeScript, WordPress, hosting and server management,
            and I care as much about the empty states as the happy paths.
          </p>
          <p className="mt-6">
            I&apos;m also a self-hosting enthusiast, and I enjoy building reliable
            setups that give products and teams more control over their
            infrastructure, workflows, and performance.
          </p>

          <ul
            className="mt-8 grid grid-cols-2 gap-px border border-t-border bg-t-border sm:grid-cols-3"
            aria-label="Skills"
          >
            {SKILLS.map((skill) => (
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
