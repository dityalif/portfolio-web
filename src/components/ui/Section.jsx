import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

export function Reveal({ children, className, delay = 0, as = "div" }) {
  const Comp = motion[as];
  return (
    <Comp
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Comp>
  );
}

export function SectionHeading({ title, description, className }) {
  return (
    <Reveal className={cn("mb-10 md:mb-14 max-w-4xl", className)}>
      <h2 className="dot">{title}</h2>
      {description && <p className="mt-4 max-w-[34em] text-[17px] leading-relaxed text-[var(--text-dim)]">{description}</p>}
    </Reveal>
  );
}

export function Section({ id, className, children }) {
  return (
    <section id={id} className={cn("relative w-full scroll-mt-16 pt-20 md:pt-28", className)}>
      <div className="mx-auto max-w-[1248px] px-5 md:px-6">{children}</div>
    </section>
  );
}

export function Tag({ children }) {
  return <li className="inset-pill px-3.5 py-1.5 text-sm text-[#cfe0d8]">{children}</li>;
}
