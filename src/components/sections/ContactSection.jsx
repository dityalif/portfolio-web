import { useState } from "react";
import { Reveal } from "../ui/Section";
import Icon from "../ui/Icon";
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
    <div className="field -mt-14 overflow-hidden [--at:50%_40%]">
      <div className="rays" />
      <section id="contact" className="relative scroll-mt-0 px-5 pb-20 pt-40 md:px-6 md:pt-48">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 className="dot">Let's build something useful.</h2>
          <p className="mx-auto mt-6 max-w-[36em] text-[17px] leading-relaxed text-[#d3e2da] [text-wrap:balance] md:text-lg md:leading-relaxed">
            {profile.graduation.status} {profile.graduation.asOf}, open to conversations about business analysis,
            business intelligence, and solutions roles, or just a good project idea.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-5 sm:flex-row sm:gap-4">
            <a href={`mailto:${profile.email}`} className="btn btn-go">
              {profile.email}
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-dark sm:min-w-[160px]" aria-live="polite">
              {copied ? "Email copied" : "Copy email"}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mx-auto mt-16 grid max-w-4xl gap-5 sm:grid-cols-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              {...(l.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
              className="tile link-tile flex items-center justify-between rounded-3xl px-6 py-5 text-[var(--mint)]"
            >
              <span>
                <span className="block font-semibold text-stone-50">{l.label}</span>
                <span className="mt-0.5 block text-[15px] text-[var(--text)]">{l.handle}</span>
              </span>
              <Icon name={l.download ? "download" : "external"} />
            </a>
          ))}
        </Reveal>
      </section>

      <footer className="relative mx-auto flex max-w-[1248px] flex-col items-center justify-between gap-3 px-6 pb-8 pt-4 text-[15px] text-[var(--text)] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#home" className="py-2 hover:text-white">
          Back to top
        </a>
      </footer>
    </div>
  );
}
