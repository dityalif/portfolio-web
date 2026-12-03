import { Section, SectionHeading, Reveal } from "../ui/Section";
import { skills } from "../../data/profile";

export default function SkillsSection() {
  return (
    <Section id="skills" className="bg-ink">
      <SectionHeading index="05" eyebrow="Skills" title="The" accent="toolkit." />

      <div className="divide-y divide-emerald-900/40 border-y border-emerald-900/40">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.05} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-6">
            <h3 className="md:col-span-4 font-serif italic text-2xl text-stone-300">{s.group}</h3>
            <ul className="md:col-span-8 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li
                  key={item}
                  className="px-3.5 py-1.5 rounded-full border border-emerald-500/15 bg-emerald-900/20 text-stone-300 text-sm hover:border-emerald-400/40 hover:text-stone-100 transition-colors"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
