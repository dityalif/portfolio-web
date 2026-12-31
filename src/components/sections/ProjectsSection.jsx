import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { SectionHeading, Tag } from "../ui/Section";
import Icon from "../ui/Icon";
import { projects } from "../../data/profile";
import drone from "../../assets/projects/drone.svg";
import heart from "../../assets/projects/heart.svg";
import gameConsole from "../../assets/projects/console.svg";
import towers from "../../assets/projects/towers.svg";
import monitor from "../../assets/projects/monitor.svg";

const objects = {
  drone: { src: drone, glow: "#a78bfa", alt: "Quadcopter drone in flight" },
  heart: { src: heart, glow: "#ff6b5a", alt: "3D heart with a pulse line" },
  console: { src: gameConsole, glow: "#f5b83d", alt: "Handheld game console showing a masked thief" },
  towers: { src: towers, glow: "#38a3f1", alt: "Radio towers sending signals across a map tile" },
  monitor: { src: monitor, glow: "#34d399", alt: "Retro monitor showing a small website" },
};

const lastIndex = projects.length - 1;

export default function ProjectsSection() {
  const rail = useRef(null);
  const drag = useRef(null);
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();

  const goTo = (index) => {
    const el = rail.current;
    const cards = el.children;
    const target = cards[Math.max(0, Math.min(lastIndex, index))];
    el.scrollTo({
      left: Math.min(target.offsetLeft - cards[0].offsetLeft, el.scrollWidth - el.clientWidth),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const onScroll = () => {
    const el = rail.current;
    const max = el.scrollWidth - el.clientWidth;
    setActive(max > 0 ? Math.round((el.scrollLeft / max) * lastIndex) : 0);
  };

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    goTo(active + step);
  };

  // Touch and trackpads scroll natively; only the mouse needs drag support.
  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest("a")) return;
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, from: active };
    rail.current.setPointerCapture(e.pointerId);
    rail.current.classList.add("dragging");
  };
  const onPointerMove = (e) => {
    if (drag.current) rail.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const onPointerUp = (e) => {
    if (!drag.current) return;
    const { x, from } = drag.current;
    const el = rail.current;
    const dx = e.clientX - x;
    const steps = Math.abs(dx) > 60 ? Math.max(1, Math.round(Math.abs(dx) / el.children[0].offsetWidth)) : 0;
    drag.current = null;
    goTo(from - Math.sign(dx) * steps);
    // Snapping comes back once the glide has finished.
    setTimeout(() => !drag.current && el.classList.remove("dragging"), reducedMotion ? 0 : 550);
  };

  return (
    <section id="projects" className="scroll-mt-16 pt-20 md:pt-28">
      <div className="mx-auto flex max-w-[1248px] items-end justify-between gap-8 px-5 md:px-6">
        <SectionHeading
          title="Leadership and projects"
          description="Work where I led the team, owned the system design, or built the tool myself."
          className="!mb-0"
        />
        <div className="hidden gap-3.5 pb-2 md:flex">
          <button type="button" className="round" aria-label="Previous project" disabled={active === 0} onClick={() => goTo(active - 1)}>
            <Icon name="left" />
          </button>
          <button type="button" className="round" aria-label="Next project" disabled={active === lastIndex} onClick={() => goTo(active + 1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>

      <div
        ref={rail}
        className="rail"
        role="region"
        tabIndex={0}
        aria-label="Projects, scroll sideways"
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {projects.map((project, i) => {
          const object = objects[project.object];
          return (
            <article key={project.title} className="project tile" data-active={i === active}>
              <div className="well">
                <div className="glow" style={{ background: `radial-gradient(closest-side, ${object.glow}, transparent)` }} />
                <img className="object" src={object.src} alt={object.alt} width="400" height="340" draggable={false} />
              </div>
              <div className="flex flex-col items-start px-3.5 pb-5 pt-6 md:justify-center md:py-6 md:pl-10 md:pr-8">
                <h3 className="text-[29px] font-semibold leading-tight tracking-tight text-stone-50 md:text-4xl">{project.title}</h3>
                <p className="mt-1.5 text-[17px] text-[var(--mint)]">{project.subtitle}</p>
                <p className="mt-5 leading-relaxed text-[var(--text)] [text-wrap:pretty]">{project.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </ul>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-6">
                    View code
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex justify-center">
        <div className="inset-pill px-3">
          {projects.map((project, i) => (
            <button key={project.title} type="button" className="tick" aria-label={`Show ${project.title}`} aria-current={i === active} onClick={() => goTo(i)}>
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
