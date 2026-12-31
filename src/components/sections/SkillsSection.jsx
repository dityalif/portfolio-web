import { Section, SectionHeading, Reveal } from "../ui/Section";
import { skills } from "../../data/profile";

export default function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeading title="The toolkit." />

      <div className="space-y-9 md:space-y-8">
        {skills.map((s) => (
          <Reveal key={s.group} className="grid gap-4 md:grid-cols-[260px_minmax(0,1fr)] md:gap-10">
            <h3 className="text-xl font-semibold tracking-tight text-stone-100 md:pt-1.5">{s.group}</h3>
            <ul className="chips">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
