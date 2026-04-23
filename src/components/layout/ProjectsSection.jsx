import React from 'react';
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

const projectsData = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive dashboard for managing online stores with real-time analytics and inventory tracking.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    tags: ["React", "Tailwind", "Recharts"]
  },
  {
    id: 2,
    title: "Finance Tracker App",
    description: "Mobile-first application to track personal expenses and visualize spending habits over time.",
    image: "https://images.unsplash.com/photo-1554224155-9736b5cb7a55?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    tags: ["React Native", "Firebase", "TypeScript"]
  },
  {
    id: 3,
    title: "AI Image Generator",
    description: "Web interface for generating images using Stable Diffusion API with custom parameter tuning.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    tags: ["Next.js", "Python", "FastAPI"]
  },
  {
    id: 4,
    title: "Portfolio v1",
    description: "My previous portfolio site showcasing early work and progression as a developer.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
    link: "#",
    tags: ["HTML/SCSS", "JavaScript", "GSAP"]
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen w-full py-20 bg-[#011611] relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#052e24_1px,transparent_1px),linear-gradient(to_bottom,#052e24_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-stone-100 mb-4">Selected Projects</h2>
          <p className="text-stone-400 max-w-2xl mx-auto text-lg">
            A collection of work that demonstrates my technical capabilities and design sensibility.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-2 gap-y-0 justify-items-center">
          {projectsData.map((project) => (
            <CardContainer key={project.id} className="inter-var w-full" containerClassName="py-4">
              <CardBody className="relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] w-full h-auto rounded-2xl p-8">
                
                {/* 3D Background Layer */}
                <div className="absolute inset-0 w-full h-full bg-[#022c22]/40 border border-emerald-500/20 backdrop-blur-sm rounded-2xl pointer-events-none -z-10" />

                <CardItem
                  translateZ="50"
                  className="text-2xl font-bold text-stone-100"
                >
                  {project.title}
                </CardItem>
                
                <CardItem
                  as="p"
                  translateZ="60"
                  className="text-stone-400 text-base max-w-sm mt-3 leading-relaxed"
                >
                  {project.description}
                </CardItem>
                
                <CardItem translateZ="100" className="w-full mt-6">
                  <div className="w-full h-72 rounded-xl overflow-hidden relative group-hover/card:shadow-xl border border-emerald-500/10">
                     <img
                        src={project.image}
                        className="h-full w-full object-cover group-hover/card:scale-105 transition-transform duration-500"
                        alt={project.title}
                      />
                      <div className="absolute inset-0 bg-[#011611]/20 group-hover/card:bg-transparent transition-colors duration-300" />
                  </div>
                </CardItem>
                
                <div className="flex justify-between items-center mt-10">
                  <div className="flex gap-2 flex-wrap">
                      {project.tags.map((tag, i) => (
                          <CardItem
                            key={i}
                            translateZ={40}
                            className="px-3 py-1 rounded-full bg-emerald-900/30 border border-emerald-500/20 text-emerald-400 text-[11px] uppercase tracking-wider font-bold"
                          >
                            {tag}
                          </CardItem>
                      ))}
                  </div>

                  <CardItem
                    translateZ={20}
                    as="a"
                    href={project.link}
                    target="__blank"
                    className="px-6 py-2.5 rounded-full bg-stone-200 text-[#011611] text-xs font-bold hover:bg-white transition-colors shadow-lg"
                  >
                    View Project
                  </CardItem>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
}
