import { useEffect, useState } from "react";
import { navLinks, profile } from "../../data/profile";
import logo from "../../assets/logo.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="fixed inset-x-0 top-4 z-50 flex justify-center px-5 md:top-6">
      <nav
        aria-label="Main"
        className="tile relative flex w-full items-center justify-between rounded-3xl py-2 pl-4 pr-2 md:w-auto md:justify-start"
      >
        <a
          href="#home"
          onClick={close}
          className="mr-3 flex items-center gap-2.5"
          aria-label={`${profile.shortName}, back to top`}
        >
          <img src={logo} alt="" width="34" height="42" />
          <span className="dot text-[26px] leading-none max-[379px]:hidden">{profile.shortName}</span>
        </a>

        <ul
          id="nav-links"
          className={
            (open ? "grid" : "hidden") +
            " tile absolute inset-x-0 top-[76px] rounded-3xl p-2.5 md:static md:flex md:rounded-none md:bg-none md:p-0 md:shadow-none"
          }
        >
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={close}
                className="block rounded-2xl px-[15px] py-[11px] text-[15px] font-medium text-[#c9d6d0] transition-colors hover:bg-[#04201a] hover:text-white"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex gap-2.5 md:ml-1">
          <a href="#contact" onClick={close} className="btn btn-dark btn-sm">
            Contact
          </a>
          <button
            type="button"
            className="btn btn-dark btn-sm md:hidden"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>
    </div>
  );
}
