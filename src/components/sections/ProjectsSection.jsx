import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { Section, SectionHeading, Reveal, Tag } from "../ui/Section";
import { projects } from "../../data/profile";

const glyphs = {
  health: (
    <path d="M12 21s-7.5-4.6-9.3-9.4C1.4 8.1 3.6 4.5 7.2 4.5c2 0 3.5 1.1 4.8 2.8 1.3-1.7 2.8-2.8 4.8-2.8 3.6 0 5.8 3.6 4.5 7.1C19.5 16.4 12 21 12 21Z M3 12h4l2-3 3 6 2-3h7" />
  ),
  game: (
    <path d="M6 8h12a4 4 0 0 1 4 4v1a4 4 0 0 1-7.2 2.4L14 14.5h-4l-.8.9A4 4 0 0 1 2 13v-1a4 4 0 0 1 4-4Z M7 10.5v3 M5.5 12h3 M16 11h.01 M18 13h.01" />
  ),
  signal: (
    <path d="M12 12h.01 M8.5 8.5a5 5 0 0 0 0 7 M15.5 8.5a5 5 0 0 1 0 7 M5.6 5.6a9 9 0 0 0 0 12.8 M18.4 5.6a9 9 0 0 1 0 12.8 M12 12v9" />
  ),
  code: <path d="m8 7-5 5 5 5 M16 7l5 5-5 5 M14 4l-4 16" />,
};

function ProjectVisual({ glyph, index }) {
  return (
    <div className="relative w-full h-44 sm:h-52 rounded-xl overflow-hidden border border-emerald-500/10 bg-gradient-to-br from-emerald-900/50 via-ink-raised/60 to-ink">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a3d30_1px,transparent_1px),linear-gradient(to_bottom,#0a3d30_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_70%_40%,#000_40%,transparent_100%)]" />
      <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl" />
      <span className="absolute left-5 bottom-3 font-serif italic text-7xl text-emerald-300/15 leading-none select-none">
        {String(index + 1).padStart(2, "0")}
      </span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="absolute right-8 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 text-emerald-400/70 group-hover/card:text-emerald-300 transition-colors"
        aria-hidden="true"
      >
        {glyphs[glyph]}
      </svg>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <Section id="projects" className="bg-ink overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#052e24_1px,transparent_1px),linear-gradient(to_bottom,#052e24_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <SectionHeading
        index="03"
        eyebrow="Projects"
        title="Selected"
        accent="work."
        description="Projects where I owned the system design, coordinated the team, or built the tool myself."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 0.1} className="h-full">
            <CardContainer className="w-full h-full" containerClassName="py-0 h-full">
              <CardBody className="relative group/card w-full h-full rounded-2xl p-6 sm:p-8 flex flex-col">
                <div className="absolute inset-0 bg-ink-raised/40 border border-emerald-500/15 group-hover/card:border-emerald-500/30 transition-colors rounded-2xl pointer-events-none -z-10" />

                <CardItem translateZ="60" className="w-full">
                  <ProjectVisual glyph={project.glyph} index={i} />
                </CardItem>

                <CardItem translateZ="40" className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400/80">
                  {project.subtitle}
                </CardItem>
                <CardItem as="h3" translateZ="50" className="mt-2 text-2xl font-semibold text-stone-100">
                  {project.title}
                </CardItem>
                <CardItem as="p" translateZ="30" className="mt-3 text-stone-400 leading-relaxed">
                  {project.description}
                </CardItem>

                <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-4">
                  <CardItem translateZ="20" className="flex gap-2 flex-wrap">
                    {project.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </CardItem>
                  {project.link && (
                    <CardItem
                      translateZ="30"
                      as="a"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-stone-200 text-ink text-xs font-bold hover:bg-white transition-colors shadow-lg"
                    >
                      View code
                      <span aria-hidden="true">↗</span>
                    </CardItem>
                  )}
                </div>
              </CardBody>
            </CardContainer>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
