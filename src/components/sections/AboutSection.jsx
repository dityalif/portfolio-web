import portrait from "../../assets/images/SelfPortrait.webp";
import { Section, Reveal } from "../ui/Section";
import { profile, education } from "../../data/profile";

const facts = [
  { term: "Now", detail: `${profile.current.role}, ${profile.current.org}` },
  { term: "Study", detail: `${education.degree}, ${education.school}` },
  { term: "Focus", detail: "Requirements, process mapping, SQL" },
  { term: "Speaks", detail: "English, Bahasa Indonesia" },
];

// Mobile: statement, photo, facts. lg: photo on the left spanning both rows,
// statement on top and facts anchored to the photo's bottom edge.
export default function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-9">
        <Reveal
          as="p"
          className="text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight text-fg md:text-4xl lg:col-span-6 lg:col-start-4 lg:row-start-1"
        >
          {profile.intro}
        </Reveal>

        <Reveal delay={60} className="lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
            className="photo-wipe aspect-[3/4] w-full max-w-xs bg-line object-cover grayscale transition-[filter] duration-700 hover:grayscale-0 lg:max-w-none"
          />
        </Reveal>

        <Reveal
          as="dl"
          delay={120}
          className="divide-y divide-line self-end border-y border-line lg:col-span-6 lg:col-start-4 lg:row-start-2"
        >
          {facts.map((f) => (
            <div key={f.term} className="grid grid-cols-3 gap-4 py-3.5">
              <dt className="text-sm font-medium text-subtle">{f.term}</dt>
              <dd className="col-span-2 text-sm leading-relaxed text-fg">{f.detail}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
