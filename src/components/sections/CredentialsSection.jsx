import { Section, Reveal } from "../ui/Section";
import { education, certifications, achievements } from "../../data/profile";

function Column({ title, children, delay }) {
  return (
    <Reveal delay={delay} className="border-t border-line pt-6">
      <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-subtle">{title}</h3>
      <div className="mt-4">{children}</div>
    </Reveal>
  );
}

export default function CredentialsSection() {
  return (
    <Section id="credentials" label="Credentials">
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 lg:grid-cols-3">
        <Column title="Education">
          <p className="font-display text-lg font-bold tracking-tight text-fg">{education.school}</p>
          <p className="mt-1 text-muted">{education.degree}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-subtle">Period</dt>
              <dd className="mt-1 tabular-nums text-fg">{education.period}</dd>
            </div>
            <div>
              <dt className="text-subtle">GPA</dt>
              <dd className="mt-1 tabular-nums text-fg">{education.gpa}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-subtle">Focus</dt>
              <dd className="mt-1 text-fg">{education.focus}</dd>
            </div>
          </dl>
        </Column>

        <Column title="Certification" delay={60}>
          {certifications.map((c) => (
            <div key={c.title}>
              <p className="font-display text-lg font-bold tracking-tight text-fg">{c.title}</p>
              <p className="mt-1 text-muted">{c.issuer}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {c.points.map((pt) => (
                  <li key={pt} className="relative pl-5 leading-relaxed">
                    <span className="absolute left-0 top-[0.7em] h-px w-2.5 bg-subtle" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Column>

        <Column title="Awards" delay={120}>
          <ul className="space-y-5">
            {achievements.map((a) => (
              <li key={a.event}>
                <p className="font-display text-lg font-bold tracking-tight text-fg">{a.title}</p>
                <p className="mt-0.5 font-medium text-muted">{a.event}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        </Column>
      </div>
    </Section>
  );
}
