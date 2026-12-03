import { Section, Reveal, MetaList, StatusPill } from "../ui/Section";
import { experiences } from "../../data/profile";
import { cn } from "../../lib/utils";

export default function ExperienceSection() {
  return (
    <Section id="experience" label="Experience">
      {/* The dark line grows with scroll (named view timeline, see .timeline-progress). */}
      <ol className="timeline relative">
        <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line" />
        <span aria-hidden="true" className="timeline-progress absolute bottom-0 left-0 top-0 w-px origin-top bg-fg" />

        {experiences.map((exp) => (
          <Reveal
            as="li"
            key={`${exp.org}-${exp.role}`}
            className="relative grid grid-cols-1 gap-x-8 gap-y-2 pb-10 pl-8 last:pb-0 md:grid-cols-9"
          >
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[4px] top-1.5 h-[9px] w-[9px] border",
                exp.current ? "border-accent-text bg-accent-text" : "border-fg bg-bg"
              )}
            />
            <p className="text-sm tabular-nums text-subtle md:col-span-2 md:pt-1">{exp.period}</p>

            <div className="md:col-span-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-xl font-bold tracking-tight text-fg">{exp.role}</h3>
                {exp.current && <StatusPill>Current</StatusPill>}
              </div>
              <p className="mt-0.5 font-medium text-muted">{exp.org}</p>
              <p className="mt-3 max-w-prose leading-relaxed text-fg">{exp.point}</p>
              <MetaList items={exp.tags} label="Skills used" className="mt-3" />
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
