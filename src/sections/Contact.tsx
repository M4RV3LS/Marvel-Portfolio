import { useState } from "react";
import { Send, Mail } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "../components/SocialIcons";
import { useInView } from "../hooks/useInView";
import SectionLabel from "../components/SectionLabel";

export default function Contact() {
  const [ref, visible] = useInView(0.1);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to an API
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-deep-black px-6 md:px-8 py-20 md:py-28 lg:py-32 relative overflow-hidden">
      {/* Wavy decorative background */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M21.184 20c.357-.13.72-.264 1.088-.402l1.768-.661C33.64 15.347 39.647 14 50 14c10.271 0 15.362 1.222 24.629 4.928.955.383 1.869.74 2.75 1.072h6.225c-2.51-.73-5.139-1.691-8.233-2.928C65.888 13.278 60.562 12 50 12c-10.626 0-16.855 1.397-26.66 5.063l-1.767.662c-2.475.923-4.66 1.674-6.724 2.275h6.335zm0-20C13.258 2.892 8.077 4 0 4V2c5.744 0 9.951-.574 14.85-2h6.334zM77.38 0C85.239 2.966 90.502 4 100 4V2c-6.842 0-11.386-.542-16.396-2h-6.225zM0 14c8.44 0 13.718-1.21 22.272-4.402l1.768-.661C33.64 5.347 39.647 4 50 4c10.271 0 15.362 1.222 24.629 4.928C84.112 12.722 89.438 14 100 14v-2c-10.271 0-15.362-1.222-24.629-4.928C65.888 3.278 60.562 2 50 2 39.374 2 33.145 3.397 23.34 7.063l-1.767.662C13.223 10.84 8.163 12 0 12v2z' fill='%2300D4AA' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
      }} />

      <div ref={ref} className="relative mx-auto max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left — CTA text */}
          <div className={`fade-in-up ${visible ? "visible" : ""}`}>
            <SectionLabel dark>Get in Touch</SectionLabel>
            <h2 className="font-heading text-[1.75rem] md:text-[2.25rem] font-bold text-light-bg leading-[1.15] tracking-[-0.015em] mb-4">
              Let's Build Something Together
            </h2>
            <p className="font-body text-base text-muted leading-relaxed mb-8 max-w-md">
              Whether you're looking for a PM to join your team, collaborate on a project, or just want to chat about product — I'd love to hear from you.
            </p>

            {/* Availability badge */}
            <div className="pulse-badge inline-flex items-center gap-2 h-9 px-4 rounded-full border border-border-dark bg-surface mb-8">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-success-text font-medium">
                Open to Opportunities
              </span>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: <Mail size={18} />, href: "mailto:marvel@example.com", label: "Email" },
                { icon: <LinkedinIcon size={18} />, href: "https://linkedin.com/in/marvel-subekti", label: "LinkedIn" },
                { icon: <GithubIcon size={18} />, href: "https://github.com/m4rv3ls", label: "GitHub" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex items-center justify-center w-11 h-11 rounded-xl border border-border-dark text-light-muted hover:text-accent hover:border-accent hover:shadow-[0_0_12px_rgba(0,212,170,0.2)] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact form */}
          <div className={`fade-in-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "200ms" }}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-body text-sm text-muted mb-1.5 block">Name</label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full h-11 px-4 rounded-lg bg-surface border border-border-dark text-light-bg font-body text-sm placeholder:text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-body text-sm text-muted mb-1.5 block">Email</label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full h-11 px-4 rounded-lg bg-surface border border-border-dark text-light-bg font-body text-sm placeholder:text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="font-body text-sm text-muted mb-1.5 block">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-surface border border-border-dark text-light-bg font-body text-sm placeholder:text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 resize-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              <button
                type="submit"
                className="shimmer-btn inline-flex items-center justify-center gap-2 h-11 w-full sm:w-auto px-8 rounded-lg bg-accent text-deep-black font-body text-sm font-medium hover:bg-accent-hover hover:scale-[1.02] transition-all duration-200"
              >
                <Send size={16} />
                {submitted ? "Sent!" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
