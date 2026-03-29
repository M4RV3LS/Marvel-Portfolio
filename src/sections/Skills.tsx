import { Target, Code, Palette, Wrench, Users } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { skillCategories, toolLogos } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";

const ICON_MAP: Record<string, React.ReactNode> = {
  Target: <Target size={20} />,
  Code: <Code size={20} />,
  Palette: <Palette size={20} />,
  Wrench: <Wrench size={20} />,
  Users: <Users size={20} />,
};

const LEVEL_WIDTH: Record<string, string> = {
  Expert: "100%",
  Proficient: "70%",
  Familiar: "40%",
};

const LEVEL_COLOR: Record<string, string> = {
  Expert: "bg-accent",
  Proficient: "bg-accent-light",
  Familiar: "bg-muted",
};

export default function Skills() {
  const [ref, visible] = useInView(0.06);

  return (
    <section id="skills" className="bg-light-bg px-6 md:px-8 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className={`fade-in-up ${visible ? "visible" : ""} mb-10`}>
          <SectionLabel>Toolkit</SectionLabel>
          <h2 className="font-heading text-[1.75rem] md:text-[2.25rem] font-bold text-deep-black leading-[1.15] tracking-[-0.015em]">
            Skills & Tools
          </h2>
        </div>

        {/* Tool marquee */}
        <div
          className={`mb-12 overflow-hidden rounded-xl border border-border-light bg-white py-4 fade-in-up ${visible ? "visible" : ""}`}
          style={{ transitionDelay: "100ms" }}
        >
          <div className="marquee-track flex gap-8 whitespace-nowrap w-max">
            {[...toolLogos, ...toolLogos].map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="font-mono text-sm text-muted font-medium tracking-wide select-none"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Skill category cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.name}
              className={`rounded-xl border border-border-light bg-white p-5 md:p-6 card-glow fade-in-up ${visible ? "visible" : ""}`}
              style={{ transitionDelay: `${(ci + 2) * 100}ms` }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-9 rounded-lg bg-accent-tint text-accent-dark flex items-center justify-center">
                  {ICON_MAP[cat.icon] || <Target size={20} />}
                </span>
                <h3 className="font-heading text-base font-semibold text-deep-black">
                  {cat.name}
                </h3>
              </div>

              {/* Skills with bars */}
              <div className="space-y-3">
                {cat.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-body text-sm text-deep-black">{skill.name}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.04em] text-muted">
                        {skill.level}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-light-bg overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ease-out ${LEVEL_COLOR[skill.level]}`}
                        style={{
                          width: visible ? LEVEL_WIDTH[skill.level] : "0%",
                          transitionDelay: `${ci * 100 + 300}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
