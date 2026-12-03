import { Section, SectionHeading, Reveal, Tag } from "../ui/Section";
import { experiences } from "../../data/profile";

export default function ExperienceSection() {
  return (
    <Section id="experience" className="bg-ink-deep">
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title="Where I've"
        accent="been working."
        description="Industry, research, teaching, and leadership: each role sharpened how I connect people, process, and technology."
      />

      <ol className="relative border-l border-emerald-900/50 ml-2 md:ml-0">
        {experiences.map((exp, i) => (
          <Reveal as="li" key={`${exp.org}-${exp.role}`} delay={i * 0.05} className="relative pl-8 md:pl-0 pb-12 last:pb-0">
            {/* Timeline dot */}
            <span
              className={
                "absolute -left-[7px] top-1.5 md:top-2 h-3.5 w-3.5 rounded-full border-2 " +
                (exp.current
                  ? "bg-emerald-400 border-emerald-300 shadow-[0_0_0_4px_rgba(16,185,129,0.15)]"
                  : "bg-ink-deep border-emerald-700")
              }
              aria-hidden="true"
            />
            <div className="md:grid md:grid-cols-12 md:gap-8 md:pl-10">
              <div className="md:col-span-3 mb-2 md:mb-0">
                <p className="font-mono text-xs tracking-wider uppercase text-emerald-400/80 md:pt-1.5">{exp.period}</p>
                <p className="font-serif italic text-xl text-stone-400 mt-1">{exp.org}</p>
              </div>
              <div className="md:col-span-9 rounded-2xl border border-emerald-500/10 bg-ink/60 hover:border-emerald-500/25 transition-colors p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-xl font-semibold text-stone-100">{exp.role}</h3>
                  {exp.current && (
                    <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-2 py-0.5">
                      Current
                    </span>
                  )}
                </div>
                <ul className="mt-4 space-y-2.5">
                  {exp.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-stone-400 leading-relaxed">
                      <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-emerald-500/50" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
