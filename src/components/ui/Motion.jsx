import { useEffect, useLayoutEffect, useRef } from "react";
import { cn } from "../../lib/utils";

// Small, dependency-free motion primitives. Each one renders its final text
// for screen readers and as the layout box, and animates an aria-hidden copy,
// so nothing shifts and nothing is announced twice. All of them stay still
// when the visitor prefers reduced motion.

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function onFirstView(el, callback, rootMargin = "0px 0px -15% 0px") {
  if (!("IntersectionObserver" in window)) {
    callback();
    return () => {};
  }
  const io = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        callback();
        io.disconnect();
      }
    },
    { rootMargin }
  );
  io.observe(el);
  return () => io.disconnect();
}

/**
 * Characters rise into place from behind a mask, one after another.
 * Runs on page load through the .split-char keyframes in index.css.
 */
export function SplitReveal({ text, className, delay = 0, step = 32 }) {
  const words = text.split(" ");
  let index = 0;
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wi) => (
          <span key={`${word}-${wi}`}>
            <span className="split-mask">
              {[...word].map((ch, ci) => {
                const d = delay + index++ * step;
                return (
                  <span key={ci} className="split-char" style={{ "--d": `${d}ms` }}>
                    {ch}
                  </span>
                );
              })}
            </span>
            {wi < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </span>
  );
}

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/** Counts a leading integer up from zero the first time it is seen ("100+" keeps its "+"). */
export function CountUp({ value, className, duration = 1400 }) {
  const ref = useRef(null);
  const match = /^(\d+)(.*)$/.exec(value);
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const animate = target !== null && target >= 10;

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !animate || prefersReducedMotion()) return;
    el.textContent = `0${suffix}`;
    let raf = 0;
    const stop = onFirstView(el, () => {
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = `${Math.round(target * easeOutExpo(p))}${suffix}`;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    return () => {
      stop();
      cancelAnimationFrame(raf);
      el.textContent = value;
    };
  }, [animate, duration, suffix, target, value]);

  return (
    <span className={cn("relative inline-block tabular-nums", className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="invisible">
        {value}
      </span>
      <span aria-hidden="true" ref={ref} className="absolute inset-0">
        {value}
      </span>
    </span>
  );
}

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const DIGIT = "0123456789";
const pick = (set) => set[Math.floor(Math.random() * set.length)];
const glyphFor = (ch) => {
  if (ch >= "A" && ch <= "Z") return pick(UPPER);
  if (ch >= "a" && ch <= "z") return pick(LOWER);
  if (ch >= "0" && ch <= "9") return pick(DIGIT);
  return ch;
};

/**
 * Letters shuffle briefly, then settle left to right.
 * on="hover": runs when the nearest link or button is hovered or focused.
 * on="view":  runs once, the first time the text scrolls into view.
 */
export function Scramble({ text, on = "hover", className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let raf = 0;

    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const duration = Math.min(700, Math.max(320, text.length * 40));
      let last = 0;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        if (now - last > 45 || p === 1) {
          last = now;
          const settled = Math.floor(p * text.length);
          el.textContent = [...text].map((ch, i) => (i < settled ? ch : glyphFor(ch))).join("");
        }
        if (p < 1) raf = requestAnimationFrame(tick);
        else el.textContent = text;
      };
      raf = requestAnimationFrame(tick);
    };

    let stop;
    if (on === "view") {
      stop = onFirstView(el, run);
    } else {
      const host = el.closest("a, button") ?? el;
      host.addEventListener("pointerenter", run);
      host.addEventListener("focus", run);
      stop = () => {
        host.removeEventListener("pointerenter", run);
        host.removeEventListener("focus", run);
      };
    }

    return () => {
      stop();
      cancelAnimationFrame(raf);
      el.textContent = text;
    };
  }, [text, on]);

  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="invisible">
        {text}
      </span>
      <span aria-hidden="true" ref={ref} className="absolute inset-0">
        {text}
      </span>
    </span>
  );
}
