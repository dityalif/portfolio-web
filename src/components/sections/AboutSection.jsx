import { Section, SectionHeading, Reveal } from "../ui/Section";
import { profile, stats } from "../../data/profile";

export default function AboutSection() {
  return (
    <Section id="about" className="bg-ink">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading index="01" eyebrow="About" title="Turning requirements" accent="into decisions." className="mb-8 md:mb-10" />
          <Reveal className="space-y-5 text-stone-400 text-lg leading-relaxed">
            <p>{profile.intro}</p>
            <p>
              Through my internship at DELOS and research at RT Lab NTUST, I worked hands-on with SQL and
              structured data schemas. Leading AUAV UI taught me to explain technical work clearly to
              non-technical stakeholders. Today I bring that mix to{" "}
              <span className="text-stone-200">{profile.current.org}</span> as an {profile.current.role}.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 gap-4 self-end">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 0.08}
              className="rounded-2xl border border-emerald-500/15 bg-ink-raised/40 p-5 md:p-6"
            >
              <div className="font-serif text-5xl md:text-6xl text-emerald-400 leading-none">{s.value}</div>
              <p className="mt-3 text-sm text-stone-400 leading-snug">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
