import { Quote } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { testimonials } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";

export default function Testimonials() {
  const [ref, visible] = useInView(0.1);

  // Double the array for seamless infinite scroll
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="bg-deep-black px-6 md:px-8 py-20 md:py-28 lg:py-32 overflow-hidden">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className={`fade-in-up ${visible ? "visible" : ""} mb-10`}>
          <SectionLabel dark>What People Say</SectionLabel>
          <h2 className="font-heading text-[1.75rem] md:text-[2.25rem] font-bold text-light-bg leading-[1.15] tracking-[-0.015em]">
            Testimonials
          </h2>
        </div>
      </div>

      {/* Infinite scrolling row */}
      <div className={`fade-in-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "200ms" }}>
        <div className="marquee-track flex gap-5 w-max">
          {doubled.map((t, i) => (
            <div
              key={`${t.id}-${i}`}
              className="w-[340px] md:w-[400px] flex-shrink-0 rounded-xl border border-border-dark bg-surface p-6"
            >
              <Quote size={24} className="text-accent opacity-40 mb-4" />
              <p className="font-body text-sm text-light-muted leading-relaxed mb-5 line-clamp-5">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-3">
                {/* Avatar initials */}
                <span className="w-9 h-9 rounded-full bg-elevated text-accent font-mono text-xs font-bold flex items-center justify-center">
                  {t.avatar}
                </span>
                <div>
                  <p className="font-body text-sm font-medium text-light-bg leading-tight">
                    {t.name}
                  </p>
                  <p className="font-body text-xs text-muted">
                    {t.role}, {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
