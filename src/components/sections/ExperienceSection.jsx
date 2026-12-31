import { Section, SectionHeading, Reveal, Tag } from "../ui/Section";
import { experiences } from "../../data/profile";

export default function ExperienceSection() {
  return (
    <Section id="experience">
      <SectionHeading
        title="Where I've been working."
        description="Industry, research, teaching, and leadership: each role sharpened how I connect people, process, and technology."
      />

      <ol className="space-y-7">
        {experiences.map((exp) => (
          <Reveal
            as="li"
            key={`${exp.org}-${exp.role}`}
            className="tile grid gap-5 rounded-[32px] p-6 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10 md:p-9"
          >
            <div>
              <p className="flex items-center gap-3 text-[15px] text-[var(--mint)]">
                <span className={exp.current ? "led" : "led led-off"} aria-hidden="true" />
                {exp.period}
              </p>
              <p className="mt-2 text-[17px] leading-snug text-[var(--text)]">{exp.org}</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{exp.role}</h3>
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-[var(--text)] marker:text-[#34d399]">
                {exp.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {exp.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
