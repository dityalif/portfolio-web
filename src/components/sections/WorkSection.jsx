import { Section, Reveal, MetaList } from "../ui/Section";
import { projects } from "../../data/profile";

function CaseField({ label, children }) {
  return (
    <div>
      <dt className="text-sm font-medium text-subtle">{label}</dt>
      <dd className="mt-1 leading-relaxed text-muted">{children}</dd>
    </div>
  );
}

export default function WorkSection() {
  return (
    <Section
      id="work"
      label="Selected work"
      lead="Projects where I owned the system design, coordinated the team, or built the tool myself."
    >
      <ol className="border-t border-line">
        {projects.map((project, i) => (
          <Reveal
            as="li"
            key={project.title}
            className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-line py-10 md:grid-cols-9 md:py-12"
          >
            <div className="md:col-span-3">
              <p className="font-display text-sm font-semibold tabular-nums text-subtle">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-fg">{project.title}</h3>
              <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
            </div>

            <div className="md:col-span-6">
              {project.problem || project.outcome ? (
                <dl className="space-y-4">
                  {project.problem && <CaseField label="Problem">{project.problem}</CaseField>}
                  {project.role && <CaseField label="My role">{project.role}</CaseField>}
                  {project.outcome && <CaseField label="Outcome">{project.outcome}</CaseField>}
                </dl>
              ) : (
                <p className="max-w-prose leading-relaxed text-muted">{project.description}</p>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
                <MetaList items={project.tags} label="Tags" />
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link inline-flex items-center gap-1 text-sm font-semibold"
                  >
                    View code
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
