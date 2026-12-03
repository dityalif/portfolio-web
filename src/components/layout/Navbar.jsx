import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";
import { navLinks } from "../../data/profile";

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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const toggleRef = useRef(null);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const main = document.getElementById("main");
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    // Keep keyboard and screen-reader focus inside the open menu.
    if (main) main.inert = isMobileMenuOpen;

    if (!isMobileMenuOpen) return;
    firstLinkRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  // Close the menu if the viewport grows past the mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setIsMobileMenuOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <div className="fixed top-4 md:top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          aria-label="Main"
          className={cn(
            "flex items-center gap-1 pl-4 pr-2 py-2 rounded-full border transition-[background-color,border-color,box-shadow] duration-300",
            isScrolled || isMobileMenuOpen
              ? "bg-ink/70 backdrop-blur-lg border-emerald-800/30 shadow-2xl shadow-black/40"
              : "bg-ink/30 backdrop-blur-sm border-emerald-900/20"
          )}
        >
          <a
            href="#home"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-serif italic text-xl text-emerald-400 hover:text-emerald-300 transition-colors px-1 py-2 mr-1 md:mr-2 leading-none"
            aria-label="Back to top"
          >
            ra.
          </a>

          <div className="h-4 w-px bg-emerald-900/50 mx-1 hidden md:block" aria-hidden="true" />

          <div className="hidden md:flex items-center">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative px-4 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-stone-100" : "text-stone-400 hover:text-stone-100"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-emerald-500/10"
                      transition={{ type: "spring", stiffness: 400, damping: 35 }}
                    />
                  )}
                  <span className="relative">{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="h-4 w-px bg-emerald-900/50 mx-1 hidden md:block" aria-hidden="true" />

          <a
            href="#contact"
            onClick={() => setIsMobileMenuOpen(false)}
            className="px-4 md:px-5 py-2 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-300 text-sm font-semibold transition-colors border border-emerald-500/20"
          >
            Contact
          </a>

          <button
            type="button"
            ref={toggleRef}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full text-stone-200 hover:bg-emerald-500/10 transition-colors"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
          >
            <div className="w-5 h-4 flex flex-col justify-between" aria-hidden="true">
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-current block origin-center"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-current block"
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-current block origin-center"
              />
            </div>
          </button>
        </motion.nav>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-7" aria-label="Mobile">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * index }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-1 text-4xl font-serif italic text-stone-300 hover:text-emerald-400 transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
