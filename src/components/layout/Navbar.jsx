import { useState, useEffect, useRef } from "react";
import { cn } from "../../lib/utils";
import { navLinks } from "../../data/profile";
import { TextRoll } from "../ui/Motion";
import { ArrowRight } from "../ui/Icons";

function useActiveSection(ids) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = ["home", ...navLinks.map((l) => l.href.slice(1)), "contact"];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const main = document.getElementById("main");
    // Keep keyboard and screen-reader focus inside the open menu.
    if (main) main.inert = isMenuOpen;
    if (!isMenuOpen) return;

    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setIsMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const close = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-200",
        isScrolled || isMenuOpen ? "border-line bg-bg/90 backdrop-blur-md" : "border-transparent bg-bg"
      )}
    >
      {/* Reading progress, driven by page scroll (CSS scroll timeline) */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent-text" />
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <a
          href="#home"
          onClick={close}
          className="font-display text-[15px] font-bold tracking-tight text-fg"
        >
          Raditya Alif
          <span className="sr-only">, back to top</span>
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <li key={link.name}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "group relative block px-3 py-2 text-sm font-medium transition-colors duration-150",
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    )}
                  >
                    <TextRoll text={link.name} />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-px h-0.5 bg-fg transition-opacity duration-150",
                        isActive ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={close}
            className="group bg-fg px-4 py-2 text-sm font-semibold text-bg transition-colors duration-150 hover:bg-accent hover:text-accent-fg"
          >
            <TextRoll text="Contact" />
          </a>
          <button
            type="button"
            ref={toggleRef}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((v) => !v)}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-fg transition-colors hover:bg-line/60 md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 -z-10 bg-fg/20 md:hidden" onClick={close} aria-hidden="true" />
      )}
      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-2">
            {navLinks.map((link, index) => (
              <li key={link.name} className="border-b border-line last:border-b-0">
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={close}
                  className="flex items-center justify-between py-4 font-display text-2xl font-semibold tracking-tight text-fg"
                >
                  {link.name}
                  <ArrowRight className="h-5 w-5 text-subtle" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
