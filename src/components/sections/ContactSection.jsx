import { useState } from "react";
import { Container, Reveal } from "../ui/Section";
import { Scramble } from "../ui/Motion";
import { ArrowDown, ArrowUpRight } from "../ui/Icons";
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

  // Inverted block: the page's foreground color becomes the background.
  return (
    <section id="contact" aria-labelledby="contact-heading" className="inverted-block scroll-mt-16 bg-fg text-bg">
      <Container className="grid grid-cols-1 gap-x-8 gap-y-8 py-20 md:grid-cols-12 md:py-28">
        <div className="md:col-span-3">
          <h2 id="contact-heading" className="font-sans text-sm font-semibold uppercase tracking-[0.08em]">
            <Scramble text="Contact" on="view" />
          </h2>
        </div>

        <Reveal className="md:col-span-9">
          <p className="max-w-3xl text-balance font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.03em] md:text-7xl">
            Let’s build something useful.
          </p>
          <p className="mt-5 text-bg/75">Open to BA, BI, and solutions roles.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="break-all font-display text-2xl font-semibold underline decoration-bg/40 underline-offset-[6px] transition-[text-decoration-color] duration-150 hover:decoration-bg md:text-3xl"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="self-start rounded-md border border-bg/30 px-4 py-2.5 text-sm font-semibold transition-colors duration-150 hover:bg-bg/10 sm:self-auto"
            >
              {copied ? "Copied" : "Copy email"}
            </button>
            <span className="sr-only" role="status" aria-live="polite">
              {copied ? "Email address copied to clipboard" : ""}
            </span>
          </div>

          <ul className="mt-14 grid grid-cols-1 border-t border-bg/20 sm:grid-cols-3">
            {links.map((l) => (
              <li key={l.label} className="border-b border-bg/20 sm:border-b-0 sm:border-l sm:first:border-l-0 sm:[&:first-child>a]:pl-0">
                <a
                  href={l.href}
                  {...(l.download ? { download: true } : { target: "_blank", rel: "noopener noreferrer" })}
                  className="group flex items-center justify-between gap-4 py-5 sm:px-6"
                >
                  <span>
                    <span className="block text-sm text-bg/70">{l.label}</span>
                    <span className="mt-0.5 block font-semibold">{l.handle}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-bg/60 transition-[color,transform] duration-150 group-hover:text-bg motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  >
                    {l.download ? <ArrowDown className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
                  </span>
                  {!l.download && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
