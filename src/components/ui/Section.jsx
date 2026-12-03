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

export function SectionHeading({ index, eyebrow, title, accent, description, className }) {
  return (
    <Reveal className={cn("mb-12 md:mb-16 max-w-3xl", className)}>
      <div className="flex items-center gap-3 mb-5 font-mono text-xs tracking-[0.2em] uppercase text-emerald-400/80">
        <span>{index}</span>
        <span className="h-px w-8 bg-emerald-500/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-stone-100 leading-[1.1] text-balance">
        {title}{" "}
        {accent && <span className="font-serif italic font-normal text-stone-400">{accent}</span>}
      </h2>
      {description && (
        <p className="mt-5 text-stone-400 text-lg leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}

export function Section({ id, className, children }) {
  return (
    <section
      id={id}
      className={cn("relative w-full scroll-mt-24 py-24 md:py-32 border-t border-emerald-900/20", className)}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6">{children}</div>
    </section>
  );
}

export function Tag({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-900/30 border border-emerald-500/15 text-emerald-300/90 text-xs font-medium tracking-wide",
        className
      )}
    >
      {children}
    </span>
  );
}
