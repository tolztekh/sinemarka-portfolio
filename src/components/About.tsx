import { SKILLS } from '../data/content'

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-carbon-gray-20 dark:border-carbon-gray-100-2"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:grid-cols-[1fr_2fr] md:gap-16 md:px-8 md:py-24">
        <div>
          <p className="font-plex-mono text-xs uppercase tracking-[0.2em] text-carbon-gray-70 dark:text-carbon-gray-80">
            / 01 — About
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-carbon-gray-100 dark:text-carbon-gray-10 md:text-4xl"
          >
            About Me
          </h2>
        </div>

        <div className="max-w-prose text-base leading-relaxed text-carbon-gray-90 dark:text-carbon-gray-30 md:text-lg">
          <p>
            I&apos;m Bilal Gümüş, a web developer based in Istanbul working under
            the Sinemarka brand. I build interfaces that feel calm, considered and
            fast — the kind of software that gets out of the way and lets people do
            their work.
          </p>
          <p className="mt-6">
            My practice sits at the intersection of engineering and design: type
            systems, accessibility, motion, and a strong opinion on grids. I work
            primarily with React, TypeScript and modern CSS, and I care as much
            about the empty states as the happy paths.
          </p>

          <ul
            className="mt-8 grid grid-cols-2 gap-px border border-carbon-gray-20 bg-carbon-gray-20 sm:grid-cols-3 dark:border-carbon-gray-100-2 dark:bg-carbon-gray-100-2"
            aria-label="Skills"
          >
            {SKILLS.map((skill) => (
              <li
                key={skill}
                className="bg-carbon-gray-10 px-4 py-3 font-plex-mono text-xs uppercase tracking-[0.15em] text-carbon-gray-100 dark:bg-carbon-gray-100 dark:text-carbon-gray-10"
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
