import { useState } from "react";
import { Section, Reveal } from "../ui/Section";
import { profile } from "../../data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin, handle: "in/radityalif" },
  { label: "GitHub", href: profile.github, handle: "@dityalif" },
  { label: "CV", href: profile.cv, handle: "Download PDF", download: true },
];

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <Section id="contact" className="bg-ink-deep overflow-hidden">
        <div aria-hidden="true" className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-[900px] h-[500px] rounded-full bg-emerald-500/[0.08] blur-3xl pointer-events-none" />

        <Reveal className="relative text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6 font-mono text-xs tracking-[0.2em] uppercase text-emerald-400/80">
            <span>06</span>
            <span className="h-px w-8 bg-emerald-500/40" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tight text-stone-100 leading-[1.05] text-balance">
            Let’s build something{" "}
            <span className="font-serif italic font-normal text-emerald-400">useful.</span>
          </h2>
          <p className="mt-6 text-stone-400 text-lg leading-relaxed">
            Open to conversations about business analysis, business intelligence, and solutions roles,
            or just a good project idea. My inbox is always open.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-7 rounded-lg bg-stone-200 text-ink font-semibold hover:bg-white transition-colors shadow-lg shadow-emerald-900/30 w-full sm:w-auto"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center py-3.5 px-6 rounded-lg border border-emerald-800/50 text-stone-300 font-medium hover:bg-emerald-900/20 hover:text-stone-100 transition-colors w-full sm:w-auto"
            >
              {copied ? "Copied" : "Copy email"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
              className="group flex items-center justify-between gap-4 rounded-2xl border border-emerald-500/15 bg-ink/60 hover:border-emerald-400/40 hover:bg-emerald-900/20 transition-colors px-5 py-4"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-emerald-400/80">{l.label}</p>
                <p className="mt-1 text-stone-200">{l.handle}</p>
              </div>
              <span className="text-stone-400 group-hover:text-emerald-400 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 transition-[color,transform]" aria-hidden="true">
                {l.download ? "↓" : "↗"}
              </span>
              {!l.download && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          ))}
        </Reveal>
      </Section>

      <footer className="bg-ink-deep border-t border-emerald-900/20">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-stone-400">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <a href="#home" className="hover:text-emerald-400 transition-colors">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
