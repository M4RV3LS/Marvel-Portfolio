import { ArrowUp, Mail, Heart } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "../components/SocialIcons";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="bg-deep-black border-t border-border-dark px-6 md:px-8 py-12">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-8">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="font-heading text-lg font-bold text-light-bg hover:text-accent transition-colors duration-200"
            >
              M4RV3LS
            </a>
            <p className="font-body text-sm text-muted mt-1.5 max-w-xs">
              Product Manager · Building 0→1 products across Southeast Asia
            </p>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.05em] font-medium text-muted hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Divider */}
        <div className="border-t border-border-dark mb-6" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted flex items-center gap-1">
            © {new Date().getFullYear()} M4RV3LS. Crafted with
            <Heart size={12} className="text-accent" fill="currentColor" />
            in Jakarta
          </p>

          <div className="flex items-center gap-3">
            {[
              { icon: <LinkedinIcon size={16} />, href: "https://linkedin.com/in/marvel-subekti", label: "LinkedIn" },
              { icon: <GithubIcon size={16} />, href: "https://github.com/m4rv3ls", label: "GitHub" },
              { icon: <Mail size={16} />, href: "mailto:marvel@example.com", label: "Email" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="text-muted hover:text-accent transition-colors duration-200"
              >
                {s.icon}
              </a>
            ))}

            {/* Back to top */}
            <a
              href="#"
              className="ml-2 flex items-center justify-center w-8 h-8 rounded-lg border border-border-dark text-muted hover:text-accent hover:border-accent transition-all duration-200"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
