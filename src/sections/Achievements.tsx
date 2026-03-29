import { useState } from "react";
import { Trophy, Award, GraduationCap, BookOpen } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { achievements } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";

const CAT_ICON: Record<string, React.ReactNode> = {
  Competition: <Trophy size={20} />,
  Award: <Award size={20} />,
  Certification: <GraduationCap size={20} />,
  Publication: <BookOpen size={20} />,
};

const CATEGORIES = ["All", "Competition", "Certification", "Award", "Publication"] as const;

export default function Achievements() {
  const [ref, visible] = useInView(0.1);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? achievements : achievements.filter((a) => a.category === filter);

  return (
    <section id="achievements" className="bg-light-bg px-6 md:px-8 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className={`fade-in-up ${visible ? "visible" : ""} mb-6`}>
          <SectionLabel>Recognition</SectionLabel>
          <h2 className="font-heading text-[1.75rem] md:text-[2.25rem] font-bold text-deep-black leading-[1.15] tracking-[-0.015em] mb-6">
            Achievements & Awards
          </h2>
        </div>

        {/* Category filter */}
        <div className={`flex flex-wrap gap-2 mb-8 fade-in-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "80ms" }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`h-8 px-3.5 rounded-md font-mono text-[11px] uppercase tracking-[0.04em] font-medium transition-all duration-200 ${
                filter === cat
                  ? "bg-accent text-deep-black"
                  : "bg-white text-muted border border-border-light hover:border-accent hover:text-accent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((ach, i) => (
            <div
              key={ach.id}
              className={`rounded-xl border border-border-light bg-white p-5 md:p-6 card-glow fade-in-up ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${(i + 2) * 120}ms` }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="w-10 h-10 rounded-lg bg-accent-tint text-accent-dark flex items-center justify-center flex-shrink-0">
                  {CAT_ICON[ach.category] || <Award size={20} />}
                </span>
                <div>
                  <h3 className="font-heading text-base font-semibold text-deep-black leading-snug">
                    {ach.title}
                  </h3>
                  <p className="font-body text-xs text-muted mt-0.5">
                    {ach.issuer}
                    <span className="mx-1 text-border-light">·</span>
                    {ach.date}
                  </p>
                </div>
              </div>
              <p className="font-body text-sm text-muted leading-relaxed">{ach.description}</p>
              <span className="inline-flex items-center h-[22px] px-2 rounded-[5px] bg-accent-tint text-accent-dark font-mono text-[10px] font-medium uppercase tracking-[0.03em] mt-3">
                {ach.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
