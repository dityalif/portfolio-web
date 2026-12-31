import { Section, SectionHeading, Reveal } from "../ui/Section";
import { profile, stats } from "../../data/profile";

export default function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading title="Turning requirements into decisions." />
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="max-w-[36em] space-y-5 text-[17px] leading-relaxed text-[var(--text)] md:text-lg md:leading-relaxed">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Reveal>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-6 self-start md:gap-x-5">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="tile flex flex-col-reverse justify-end rounded-[28px] p-5 md:p-7">
              <dt className="mt-2.5 text-[15px] leading-snug text-[var(--text)]">{s.label}</dt>
              <dd className="dot whitespace-nowrap text-[24px] min-[380px]:text-[27px] !leading-none !text-[#74f0c0] sm:text-5xl">{s.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
