import portrait from "../../assets/images/SelfPortrait.webp";
import { profile, proof } from "../../data/profile";
import { Container, Reveal, StatusPill } from "../ui/Section";

export default function HeroSection() {
  return (
    <section id="home" aria-label="Introduction" className="pt-16">
      <Container className="grid grid-cols-1 gap-x-8 gap-y-8 pb-16 pt-8 md:grid-cols-12 md:pb-24 md:pt-24">
        <Reveal className="md:col-span-8 md:pr-8">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <StatusPill>Now</StatusPill>
            <span>
              {profile.current.role} at <span className="font-medium text-fg">{profile.current.org}</span>
            </span>
          </p>

          <h1 className="mt-6 text-fg md:mt-8">
            <span className="block font-display text-6xl font-extrabold leading-[0.95] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
              {profile.displayName}
            </span>{" "}
            <span className="mt-5 block max-w-2xl text-balance font-display text-2xl font-semibold leading-tight tracking-tight text-muted sm:text-3xl">
              {profile.role} {profile.roleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-prose text-pretty text-lg leading-relaxed text-muted">{profile.tagline}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent/90"
            >
              Download CV
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path d="M10 3a1 1 0 0 1 1 1v7.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L9 11.6V4a1 1 0 0 1 1-1ZM4 15a1 1 0 0 1 1 1h10a1 1 0 1 1 0 2H5a2 2 0 0 1-2-2 1 1 0 0 1 1-1Z" />
              </svg>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-md border border-line bg-surface px-5 py-3 font-semibold text-fg transition-colors duration-150 hover:border-fg"
            >
              Get in touch
            </a>
          </div>
        </Reveal>

        <Reveal delay={80} className="order-first md:order-none md:col-span-4">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width="900"
            height="1200"
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/5] w-28 rounded-md bg-line object-cover sm:w-40 md:w-full"
          />
        </Reveal>
      </Container>

      <Container>
        <Reveal as="dl" delay={120} className="grid grid-cols-1 border-t border-line sm:grid-cols-3">
          {proof.map((p) => (
            <div
              key={p.label}
              className="flex flex-col-reverse gap-2 border-b border-line py-6 last:border-b-0 sm:border-b-0 sm:border-l sm:px-8 sm:py-10 sm:first:border-l-0 sm:first:pl-0"
            >
              <dt className="max-w-[24ch] text-sm leading-snug text-muted">{p.label}</dt>
              <dd className="font-display text-5xl font-bold tabular-nums tracking-tight text-fg">{p.value}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
