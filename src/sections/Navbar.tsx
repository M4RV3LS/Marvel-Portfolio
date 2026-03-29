import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrollProgress } from "../hooks/useScrollProgress";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { scrolled, progress } = useScrollProgress();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
      />

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-deep-black/95 backdrop-blur-md shadow-[0_1px_0_rgba(45,45,58,0.5)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 md:px-8 h-16 md:h-[72px]">
          {/* Logo */}
          <a
            href="#"
            className="font-heading text-lg font-bold tracking-tight text-white hover:text-accent transition-colors duration-200"
          >
            M4RV3LS
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-mono text-[11px] uppercase tracking-[0.05em] font-medium text-light-muted hover:text-accent px-3 py-2 rounded-md transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="ml-3">
              <a
                href="#contact"
                className="inline-flex items-center h-9 px-5 rounded-lg bg-accent text-deep-black font-body text-sm font-medium hover:bg-accent-hover transition-colors duration-200"
              >
                Let's Talk
              </a>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white p-2 -mr-2"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 bg-deep-black/98 backdrop-blur-md ${
            open ? "max-h-[400px] border-b border-border-dark" : "max-h-0"
          }`}
        >
          <ul className="flex flex-col px-6 pb-6 pt-2 gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-mono text-xs uppercase tracking-[0.05em] font-medium text-light-muted hover:text-accent transition-colors duration-200"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="mt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center w-full h-11 rounded-lg bg-accent text-deep-black font-body text-sm font-medium hover:bg-accent-hover transition-colors duration-200"
              >
                Let's Talk
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
