import { Section, Reveal } from "../ui/Section";
import { profile, education } from "../../data/profile";

const facts = [
  { term: "Currently", detail: `${profile.current.role}, ${profile.current.org}` },
  { term: "Studying", detail: `${education.degree}, ${education.school}` },
  { term: "Focus", detail: "Requirements, process mapping, SQL & data" },
  { term: "Languages", detail: "English, Bahasa Indonesia" },
];

export default function AboutSection() {
  return (
    <Section id="about" label="About" lead="I turn stakeholder needs into clear requirements, and data into decisions.">
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-9">
        <Reveal className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-5">
          <p>{profile.intro}</p>
          <p>
            Through my internship at DELOS and research at RT Lab NTUST, I worked hands-on with SQL and
            structured data schemas. Leading AUAV UI taught me to explain technical work clearly to
            non-technical stakeholders. Today I bring that mix to{" "}
            <span className="font-medium text-fg">{profile.current.org}</span> as an {profile.current.role}.
          </p>
        </Reveal>

        <Reveal as="dl" delay={80} className="divide-y divide-line border-y border-line lg:col-span-4">
          {facts.map((f) => (
            <div key={f.term} className="grid grid-cols-3 gap-4 py-4">
              <dt className="text-sm font-medium text-subtle">{f.term}</dt>
              <dd className="col-span-2 text-sm leading-relaxed text-fg">{f.detail}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
