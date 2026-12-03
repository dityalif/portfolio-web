import portrait from "../../assets/images/SelfPortrait.webp";
import { profile, proof } from "../../data/profile";
import { Container, StatusPill } from "../ui/Section";
import { SplitReveal, CountUp } from "../ui/Motion";

// Load sequence: status line, name (per character), then role, copy, photo.
const fade = (ms) => ({ className: "hero-fade", style: { "--d": `${ms}ms` } });

export default function HeroSection() {
  return (
    <section id="home" aria-label="Introduction" className="pt-16">
      <Container className="pb-14 pt-10 md:pb-20 md:pt-16">
        <p {...fade(0)} className="hero-fade flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          <StatusPill>Now</StatusPill>
          <span>
            {profile.current.role} at <span className="font-medium text-fg">{profile.current.org}</span>
          </span>
        </p>

        <h1 className="mt-6 text-fg md:mt-8">
          <SplitReveal
            text={profile.displayName}
            delay={120}
            className="block font-display text-[clamp(3.25rem,14.5vw,11.5rem)] font-extrabold leading-[0.88] tracking-[-0.045em]"
          />{" "}
          <span
            {...fade(620)}
            className="hero-fade mt-5 block max-w-3xl text-balance font-display text-2xl font-semibold leading-tight tracking-tight text-muted sm:text-3xl md:text-4xl"
          >
            {profile.role} {profile.roleAccent}
          </span>
        </h1>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:mt-14 md:grid-cols-12 md:items-end">
          <div {...fade(760)} className="hero-fade md:col-span-7">
            <p className="max-w-md text-pretty text-xl leading-relaxed text-muted">{profile.tagline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={profile.cv}
                download
                className="group inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent/90"
              >
                Download CV
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="h-4 w-4 transition-transform duration-200 motion-safe:group-hover:translate-y-0.5"
                >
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
          </div>

          <div {...fade(880)} className="hero-fade md:col-span-4 md:col-start-9">
            <img
              src={portrait}
              alt={`Portrait of ${profile.name}`}
              width="900"
              height="1200"
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/5] w-40 rounded-md bg-line object-cover sm:w-52 md:ml-auto md:w-full md:max-w-[240px]"
            />
          </div>
        </div>
      </Container>

      {/* Accent band: the three numbers that matter most */}
      <div className="bg-accent text-accent-fg">
        <Container>
          <dl className="grid grid-cols-1 sm:grid-cols-3">
            {proof.map((p) => (
              <div
                key={p.label}
                className="flex flex-col-reverse gap-1 border-b border-accent-fg/20 py-7 last:border-b-0 sm:border-b-0 sm:border-l sm:px-8 sm:py-12 sm:first:border-l-0 sm:first:pl-0"
              >
                <dt className="text-sm font-medium text-accent-fg/85">{p.label}</dt>
                <dd>
                  <CountUp
                    value={p.value}
                    className="font-display text-6xl font-extrabold tracking-tight md:text-7xl"
                  />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
