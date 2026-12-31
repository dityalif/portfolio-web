import { Section, SectionHeading, Reveal } from "../ui/Section";
import { profile, stats } from "../../data/profile";

export default function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading title="Turning requirements into decisions." />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="max-w-[36em] space-y-5 text-[17px] leading-relaxed text-[var(--text)] md:text-lg md:leading-relaxed">
          <p>{profile.intro}</p>
          <p>
            Through my internship at DELOS and research at RT Lab NTUST, I worked hands-on with SQL and
            structured data schemas. Leading AUAV UI taught me to explain technical work clearly to
            non-technical stakeholders. Today I bring that mix to{" "}
            <span className="text-stone-100">{profile.current.org}</span> as an {profile.current.role}.
          </p>
        </Reveal>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 self-start md:gap-x-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="tile flex flex-col-reverse justify-end rounded-[28px] p-5 md:p-7">
              <dt className="mt-2.5 text-[15px] leading-snug text-[var(--text)]">{s.label}</dt>
              <dd className="dot text-5xl !leading-none !text-[#74f0c0] md:text-6xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
