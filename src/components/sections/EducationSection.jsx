import { Section, SectionHeading, Reveal } from "../ui/Section";
import { education, certifications, achievements } from "../../data/profile";

export default function EducationSection() {
  return (
    <Section id="education" className="bg-ink-deep">
      <SectionHeading index="04" eyebrow="Education & Achievements" title="Learning," accent="and what came of it." />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Degree */}
        <Reveal className="rounded-2xl border border-emerald-500/15 bg-ink/60 p-6 sm:p-8 flex flex-col">
          <p className="font-mono text-xs tracking-wider uppercase text-emerald-400/80">{education.period}</p>
          <h3 className="mt-3 text-2xl font-semibold text-stone-100">{education.school}</h3>
          <p className="mt-1 text-stone-400">{education.degree}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 pt-6 border-t border-emerald-900/40">
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-stone-400">GPA</dt>
              <dd className="mt-1 font-serif text-4xl text-emerald-400">{education.gpa}</dd>
            </div>
            <div>
              <dt className="text-xs font-mono uppercase tracking-wider text-stone-400">Focus</dt>
              <dd className="mt-2 text-lg text-stone-200">{education.focus}</dd>
            </div>
          </dl>
        </Reveal>

        {/* Certifications */}
        {certifications.map((c) => (
          <Reveal key={c.title} delay={0.1} className="rounded-2xl border border-emerald-500/15 bg-ink/60 p-6 sm:p-8">
            <p className="font-mono text-xs tracking-wider uppercase text-emerald-400/80">Certification</p>
            <h3 className="mt-3 text-2xl font-semibold text-stone-100">{c.title}</h3>
            <p className="mt-1 text-stone-400">{c.issuer}</p>
            <ul className="mt-6 space-y-3">
              {c.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-stone-400 leading-relaxed">
                  <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-emerald-500/50" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {/* Achievements */}
      <div id="achievements" className="mt-16 scroll-mt-24">
        <Reveal as="h3" className="font-mono text-xs tracking-[0.2em] uppercase text-emerald-400/80 mb-6">
          Highlights
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {achievements.map((a, i) => (
            <Reveal
              key={a.event}
              delay={i * 0.08}
              className="relative overflow-hidden rounded-2xl border border-emerald-500/15 bg-gradient-to-b from-emerald-900/25 to-transparent p-6"
            >
              <p className="font-serif italic text-3xl text-emerald-400">{a.title}</p>
              <p className="mt-2 font-semibold text-stone-100">{a.event}</p>
              <p className="mt-2 text-sm text-stone-400 leading-relaxed">{a.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
