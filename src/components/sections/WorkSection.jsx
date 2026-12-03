import { Section, Reveal, MetaList } from "../ui/Section";
import { projects } from "../../data/profile";
import { cn } from "../../lib/utils";
import { ArrowUpRight } from "../ui/Icons";

export default function WorkSection() {
  return (
    <Section id="work" label="Selected work">
      <ol className="border-t border-line">
        {projects.map((project, i) => {
          const linked = Boolean(project.link);
          // Linked rows flip to an inverted fill on hover; the others only
          // get the scroll-drawn underline, so nothing looks clickable that isn't.
          const flip = linked ? "transition-colors duration-300 group-hover:text-bg" : "";
          return (
            <Reveal
              as="li"
              key={project.title}
              className={cn("line-draw relative -mx-4 border-b border-line px-4", linked && "group")}
            >
              {linked && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-fg transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 motion-reduce:transition-none"
                />
              )}

              <div className="relative grid grid-cols-1 gap-x-8 gap-y-4 py-9 md:grid-cols-12 md:py-11">
                <p
                  aria-hidden="true"
                  className={cn(
                    "font-display text-5xl font-extrabold leading-none tracking-tight text-subtle/40 tabular-nums md:col-span-2 md:text-6xl",
                    linked && "transition-colors duration-300 group-hover:text-bg/50"
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </p>

                <div className="md:col-span-5">
                  <h3 className={cn("text-3xl font-bold tracking-tight text-fg", flip)}>
                    {linked ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="outline-none focus-visible:ring-0 after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-accent-text"
                      >
                        {project.title}
                        <span className="sr-only"> (view code, opens in a new tab)</span>
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <p className={cn("mt-2 text-lg text-muted", linked && "transition-colors duration-300 group-hover:text-bg/80")}>
                    {project.summary}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <dl className="space-y-2 text-sm">
                    {project.facts.map((f) => (
                      <div key={f.label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                        <dt className={cn("text-subtle", linked && "transition-colors duration-300 group-hover:text-bg/70")}>
                          {f.label}
                        </dt>
                        <dd className={cn("text-fg", flip)}>{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center justify-between gap-4">
                    <MetaList
                      items={project.tags}
                      label="Stack"
                      className={cn(linked && "transition-colors duration-300 group-hover:text-bg/70")}
                    />
                    {linked && (
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-sm font-semibold text-accent-text transition-[color,transform] duration-300 group-hover:text-bg motion-safe:group-hover:translate-x-1"
                      >
                        <span className="inline-flex items-center gap-1">
                          Code <ArrowUpRight />
                        </span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}
