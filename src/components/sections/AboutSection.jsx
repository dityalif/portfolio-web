import { Section, Reveal } from "../ui/Section";
import { profile, education } from "../../data/profile";

const facts = [
  { term: "Now", detail: `${profile.current.role}, ${profile.current.org}` },
  { term: "Study", detail: `${education.degree}, ${education.school}` },
  { term: "Focus", detail: "Requirements, process mapping, SQL" },
  { term: "Speaks", detail: "English, Bahasa Indonesia" },
];

export default function AboutSection() {
  return (
    <Section id="about" label="About">
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-9">
        <Reveal
          as="p"
          className="text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight text-fg md:text-4xl lg:col-span-5"
        >
          {profile.intro}
        </Reveal>

        <Reveal as="dl" delay={80} className="divide-y divide-line border-y border-line lg:col-span-4">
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
