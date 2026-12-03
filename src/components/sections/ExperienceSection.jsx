import { Section, Reveal, MetaList, StatusPill } from "../ui/Section";
import { experiences } from "../../data/profile";

export default function ExperienceSection() {
  return (
    <Section
      id="experience"
      label="Experience"
      lead="Industry, research, teaching, and leadership: each role sharpened how I connect people, process, and technology."
    >
      <ol className="border-t border-line">
        {experiences.map((exp) => (
          <Reveal
            as="li"
            key={`${exp.org}-${exp.role}`}
            className="grid grid-cols-1 gap-x-8 gap-y-3 border-b border-line py-8 md:grid-cols-9"
          >
            <p className="text-sm tabular-nums text-subtle md:col-span-2 md:pt-1">{exp.period}</p>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-xl font-bold tracking-tight text-fg">{exp.role}</h3>
                {exp.current && <StatusPill>Current</StatusPill>}
              </div>
              <p className="mt-1 font-medium text-muted">{exp.org}</p>

              <ul className="mt-4 max-w-prose space-y-2 text-muted">
                {exp.points.map((pt) => (
                  <li key={pt} className="relative pl-5 leading-relaxed">
                    <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>

              <MetaList items={exp.tags} label="Skills used" className="mt-4" />
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
