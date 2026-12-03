import { Section, Reveal } from "../ui/Section";
import { skills } from "../../data/profile";

export default function SkillsSection() {
  return (
    <Section id="skills" label="Skills">
      <div className="grid grid-cols-1 gap-x-8 gap-y-10 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 40}>
            <h3 className="text-base font-bold tracking-tight text-fg">{s.group}</h3>
            <ul className="mt-3 space-y-1.5 text-muted">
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
