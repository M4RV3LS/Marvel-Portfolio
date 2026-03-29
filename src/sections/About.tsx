import { useInView } from "../hooks/useInView";
import { useCounter } from "../hooks/useCounter";
import { aboutData } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";

function StatCard({ value, label, trigger }: { value: string; label: string; trigger: boolean }) {
  const numMatch = value.match(/(\d+)/);
  const num = numMatch ? parseInt(numMatch[1], 10) : 0;
  const prefix = value.match(/^[^\d]*/)?.[0] || "";
  const suffix = value.replace(/^[^\d]*\d+/, "") || "";
  const animatedNum = useCounter(num, trigger);

  return (
    <div className="card-glow flex flex-col items-center rounded-xl border border-border-light bg-white p-5 md:p-6">
      <span className="font-mono text-2xl font-bold leading-tight tracking-[-0.01em] text-accent md:text-3xl">
        {prefix}
        {animatedNum}
        {suffix}
      </span>
      <span className="mt-1.5 text-center font-body text-sm text-muted">{label}</span>
    </div>
  );
}

export default function About() {
  const [ref, visible] = useInView(0.15);

  return (
    <section id="about" className="w-full bg-light-bg px-6 py-20 sm:px-8 md:py-28 lg:py-32">
      <div ref={ref} className="mx-auto w-full max-w-[1200px]">
        {/* Heading */}
        <div className={`mb-8 fade-in-up ${visible ? "visible" : ""}`}>
          <SectionLabel>About Me</SectionLabel>
          <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-[-0.015em] text-deep-black md:text-4xl">
            {aboutData.heading}
          </h2>
        </div>

        {/* Content grid */}
        <div className="grid w-full grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Bio text — 3 cols */}
          <div className="space-y-5 lg:col-span-3">
            {aboutData.bio.map((p, i) => (
              <p
                key={i}
                className={`max-w-prose font-body text-base leading-[1.7] text-muted fade-in-up ${
                  visible ? "visible" : ""
                }`}
                style={{ transitionDelay: `${(i + 1) * 150}ms` }}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Stats grid — 2 cols */}
          <div className="grid grid-cols-2 gap-4 self-start lg:col-span-2">
            {aboutData.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`fade-in-up ${visible ? "visible" : ""}`}
                style={{ transitionDelay: `${(i + 2) * 150}ms` }}
              >
                <StatCard value={stat.value} label={stat.label} trigger={visible} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
