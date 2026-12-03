import { useEffect, useRef } from "react";
import { cn } from "../../lib/utils";

/**
 * Fades content in (opacity + 10px rise) the first time it enters the viewport.
 * Pure CSS transition toggled by IntersectionObserver; see .reveal in index.css.
 */
export function Reveal({ as: Comp = "div", delay = 0, className, style, children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -48px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Comp
      ref={ref}
      className={cn("reveal", className)}
      style={delay ? { ...style, "--reveal-delay": `${delay}ms` } : style}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Page-width container on the 12-column grid. */
export function Container({ className, children }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-6", className)}>{children}</div>;
}

/**
 * Swiss-style section: a label column (sticky on md+) and a content column,
 * separated from the previous section by a hairline.
 */
export function Section({ id, label, lead, className, children }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("scroll-mt-16 border-t border-line", className)}>
      <Container className="grid grid-cols-1 gap-x-8 gap-y-8 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-3">
          <SectionLabel id={headingId} className="md:sticky md:top-24">
            {label}
          </SectionLabel>
        </div>
        <div className="min-w-0 md:col-span-9">
          {lead && (
            <Reveal
              as="p"
              className="mb-12 max-w-3xl text-balance font-display text-3xl font-semibold leading-[1.15] tracking-tight text-fg md:mb-16 md:text-4xl"
            >
              {lead}
            </Reveal>
          )}
          {children}
        </div>
      </Container>
    </section>
  );
}

/**
 * Section heading in the label column: a short rule draws in, then the
 * uppercase label settles (see .label-rule in index.css).
 */
export function SectionLabel({ id, className, children }) {
  return (
    <Reveal
      as="h2"
      id={id}
      className={cn(
        "flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.08em] text-fg",
        className
      )}
    >
      <span aria-hidden="true" className="label-rule h-px w-8 bg-current" />
      {children}
    </Reveal>
  );
}

/** Small square "current" tag. */
export function StatusPill({ children, className }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 border border-line px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-fg",
        className
      )}
    >
      <span className="h-1.5 w-1.5 bg-accent-text" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Inline list of short labels, separated by middots. */
export function MetaList({ items, className, label }) {
  return (
    <ul className={cn("flex flex-wrap gap-y-1 text-sm text-subtle", className)} aria-label={label}>
      {items.map((item, i) => (
        <li key={item} className="flex items-center">
          {i > 0 && (
            <span className="mx-2 text-subtle/50" aria-hidden="true">
              /
            </span>
          )}
          {item}
        </li>
      ))}
    </ul>
  );
}
