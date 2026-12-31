import { Section, SectionHeading, Reveal } from "../ui/Section";
import { education, certifications, achievements } from "../../data/profile";
import trophy from "../../assets/trophy.svg";

export default function EducationSection() {
  return (
    <Section id="education">
      <SectionHeading title="Learning, and what came of it." />

      <div className="grid gap-7 lg:grid-cols-2">
        <Reveal className="tile flex flex-col rounded-[32px] p-6 md:p-9">
          <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{education.school}</h3>
          <p className="mt-1.5 text-[var(--mint)]">{education.degree}</p>
          <p className="mt-1 text-[var(--text-dim)]">{education.period}</p>
          <dl className="mt-8 grid gap-4 sm:mt-auto sm:grid-cols-2 sm:pt-8">
            <div>
              <dt className="text-[15px] text-[var(--text-dim)]">GPA</dt>
              <dd className="dot mt-1 text-4xl !text-[#74f0c0]">{education.gpa}</dd>
            </div>
            <div>
              <dt className="text-[15px] text-[var(--text-dim)]">Focus</dt>
              <dd className="mt-2 text-lg text-stone-100">{education.focus}</dd>
            </div>
          </dl>
        </Reveal>

        {certifications.map((c) => (
          <Reveal key={c.title} delay={0.1} className="tile rounded-[32px] p-6 md:p-9">
            <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{c.title}</h3>
            <p className="mt-1.5 text-[var(--mint)]">Certification by {c.issuer}</p>
            <ul className="mt-5 list-disc space-y-2.5 pl-5 leading-relaxed text-[var(--text)] marker:text-[#34d399]">
              {c.points.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      <Reveal className="tile mt-9 grid rounded-[44px] p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:p-[18px]">
        <div className="well h-[284px] md:h-auto md:min-h-[400px]">
          <div className="glow" style={{ background: "radial-gradient(closest-side, #f5b83d, transparent)" }} />
          <img className="relative h-auto w-[82%]" src={trophy} alt="" width="400" height="340" />
        </div>
        <ul className="flex flex-col justify-center gap-7 px-3.5 pb-6 pt-7 md:px-10 md:py-8">
          {achievements.map((a) => (
            <li key={a.event}>
              <h3 className="text-2xl font-semibold tracking-tight text-stone-50">{a.title}</h3>
              <p className="mt-0.5 text-[var(--mint)]">{a.event}</p>
              <p className="mt-1.5 leading-relaxed text-[var(--text)]">{a.detail}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
