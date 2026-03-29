import { useState } from "react";
import { MapPin, ChevronDown } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { experienceData } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";
import type { ExperienceEntry } from "../data/portfolio";

/* ── Single experience card ──────────────────────────────────── */
function ExperienceCard({
  entry,
  index,
  visible,
}: {
  entry: ExperienceEntry;
  index: number;
  visible: boolean;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`relative pb-12 pl-10 last:pb-0 md:pl-14 fade-in-up ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 z-10 h-4 w-4 rounded-full border-2 border-accent bg-light-bg" />

      {/* Card */}
      <div className="card-glow w-full rounded-xl border border-border-light bg-white p-5 md:p-6">
        {/* ── Header: stacked on mobile, row on sm+ ──────────── */}
        <div className="mb-3 space-y-2 sm:space-y-0">
          {/* Top row: logo + title + meta */}
          <div className="flex items-start gap-3">
            {/* Logo */}
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-tint text-xl">
              {entry.logo}
            </span>

            {/* Title + company — takes remaining space */}
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-lg font-semibold leading-tight text-deep-black md:text-xl">
                {entry.role}
              </h3>
              <p className="mt-0.5 font-body text-sm text-muted">
                {entry.company}
                <span className="mx-1.5 text-border-light">·</span>
                {entry.type}
              </p>
            </div>

            {/* Date & location — right side on desktop, wraps below on mobile */}
            <div className="hidden shrink-0 flex-col items-end gap-0.5 sm:flex">
              <span className="whitespace-nowrap font-mono text-xs tracking-wide text-muted">
                {entry.startDate} — {entry.endDate}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-light-muted">
                <MapPin size={12} />
                {entry.location}
              </span>
            </div>
          </div>

          {/* Date & location — visible only on mobile, below the title */}
          <div className="flex items-center gap-3 pl-[52px] sm:hidden">
            <span className="font-mono text-xs tracking-wide text-muted">
              {entry.startDate} — {entry.endDate}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-light-muted">
              <MapPin size={12} />
              {entry.location}
            </span>
          </div>
        </div>

        {/* Description — full width, proper line wrapping */}
        <p className="mb-3 max-w-prose font-body text-sm leading-relaxed text-muted">
          {entry.description}
        </p>

        {/* Tags */}
        <div className="mb-3 flex flex-wrap gap-1.5">
          {entry.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex h-[26px] items-center rounded-[6px] bg-accent-tint px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.03em] text-accent-dark"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="inline-flex items-center gap-1 text-sm font-medium text-accent transition-colors duration-200 hover:text-accent-hover"
        >
          {expanded ? "Hide" : "Show"} achievements
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
          />
        </button>

        {/* Expandable achievements */}
        <div
          className={`overflow-hidden transition-all duration-300 ${
            expanded ? "mt-3 max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <ul className="space-y-2 border-t border-border-light pt-3">
            {entry.achievements.map((a, i) => (
              <li
                key={i}
                className="flex gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────── */
export default function Experience() {
  const [ref, visible] = useInView(0.08);

  return (
    <section
      id="experience"
      className="w-full bg-light-bg px-6 py-20 sm:px-8 md:py-28 lg:py-32"
    >
      <div ref={ref} className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <div className={`mb-10 fade-in-up ${visible ? "visible" : ""}`}>
          <SectionLabel>Career</SectionLabel>
          <h2 className="font-heading text-3xl font-bold leading-[1.15] tracking-[-0.015em] text-deep-black md:text-4xl">
            Work Experience
          </h2>
        </div>

        {/* Timeline container */}
        <div className="relative w-full max-w-3xl">
          {/* Vertical line */}
          <div className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-border-light" />
          {/* Animated beam overlay */}
          <div
            className="timeline-beam left-[7px]"
            style={{
              height: visible ? "100%" : "0%",
              transitionDuration: "1.5s",
            }}
          />

          {experienceData.map((entry, i) => (
            <ExperienceCard
              key={entry.id}
              entry={entry}
              index={i}
              visible={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
