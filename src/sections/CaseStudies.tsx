import { useState, useMemo } from "react";
import { ArrowUpRight, X, ExternalLink, CheckCircle, Clock, Lightbulb, Pencil } from "lucide-react";
import { useInView } from "../hooks/useInView";
import { caseStudies } from "../data/portfolio";
import SectionLabel from "../components/SectionLabel";
import type { CaseStudy } from "../data/portfolio";

const STATUS_STYLES: Record<string, string> = {
  Shipped: "bg-success-bg text-success-text",
  "In Progress": "bg-info-bg text-info-text",
  Concept: "bg-warning-bg text-warning-text",
  Draft: "bg-warning-bg text-warning-text",
};

const STATUS_ICON: Record<string, React.ReactNode> = {
  Shipped: <CheckCircle size={12} />,
  "In Progress": <Clock size={12} />,
  Concept: <Lightbulb size={12} />,
  Draft: <Pencil size={12} />,
};

/* ── Thumbnail placeholder ────────────────────────────────── */
function Thumbnail({ title, company }: { title: string; company: string }) {
  return (
    <div className="relative w-full aspect-[16/10] rounded-t-xl bg-gradient-to-br from-surface to-elevated flex items-center justify-center overflow-hidden group-hover:scale-[1.02] transition-transform duration-300">
      <div className="absolute inset-0 opacity-[0.06]" style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(0,212,170,0.4) 1px, transparent 0)",
        backgroundSize: "24px 24px",
      }} />
      <div className="relative text-center px-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.05em] text-accent-light block mb-1">
          {company}
        </span>
        <span className="font-heading text-sm md:text-base font-semibold text-light-bg leading-tight">
          {title}
        </span>
      </div>
    </div>
  );
}

/* ── Card ──────────────────────────────────────────────────── */
function CaseStudyCard({
  study,
  onClick,
  index,
  visible,
}: {
  study: CaseStudy;
  onClick: () => void;
  index: number;
  visible: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`group text-left rounded-xl border bg-white card-glow overflow-hidden w-full fade-in-up ${
        study.featured ? "border-accent border-2" : "border-border-light"
      } ${visible ? "visible" : ""}`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      <Thumbnail title={study.title} company={study.company} />

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading text-base md:text-lg font-semibold text-deep-black leading-snug">
            {study.title}
          </h3>
          <ArrowUpRight
            size={16}
            className="flex-shrink-0 mt-0.5 text-muted group-hover:text-accent transition-colors duration-200"
          />
        </div>

        <p className="font-body text-sm text-muted leading-relaxed line-clamp-2 mb-3">
          {study.summary}
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1 h-[22px] px-2 rounded-[5px] font-mono text-[10px] font-medium uppercase tracking-[0.03em] ${STATUS_STYLES[study.status]}`}
          >
            {STATUS_ICON[study.status]}
            {study.status}
          </span>
          {study.tags.slice(0, 3).map((t) => (
            <span
              key={t}
              className="inline-flex items-center h-[22px] px-2 rounded-[5px] bg-accent-tint text-accent-dark font-mono text-[10px] font-medium uppercase tracking-[0.03em]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

/* ── Detail Modal ─────────────────────────────────────────── */
function DetailModal({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-deep-black/80 backdrop-blur-sm p-4 md:p-8">
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl my-8 animate-[fadeScale_0.3s_ease]"
        style={{ animationFillMode: "both" }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-light-bg flex items-center justify-center text-muted hover:text-deep-black transition-colors"
        >
          <X size={16} />
        </button>

        {/* Header */}
        <div className="rounded-t-2xl bg-gradient-to-br from-surface to-elevated p-6 md:p-8">
          <span className="mono-label text-accent block mb-2">{study.company}</span>
          <h2 className="font-heading text-xl md:text-2xl font-bold text-light-bg leading-tight mb-3">
            {study.title}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm text-light-muted">
            <span>{study.role}</span>
            <span className="text-border-dark">·</span>
            <span>{study.duration}</span>
            <span className="text-border-dark">·</span>
            <span>{study.teamSize}</span>
          </div>
          <div className="flex flex-wrap gap-1.5 mt-4">
            <span
              className={`inline-flex items-center gap-1 h-[24px] px-2.5 rounded-[5px] font-mono text-[11px] font-medium uppercase tracking-[0.03em] ${STATUS_STYLES[study.status]}`}
            >
              {STATUS_ICON[study.status]}
              {study.status}
            </span>
            {study.tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center h-[24px] px-2.5 rounded-[5px] bg-elevated text-light-muted font-mono text-[11px] font-medium uppercase tracking-[0.03em]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Problem */}
          <div>
            <h3 className="font-heading text-base font-semibold text-deep-black mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-error/10 text-error flex items-center justify-center text-xs font-bold">P</span>
              Problem
            </h3>
            <p className="font-body text-sm text-muted leading-relaxed">{study.problem}</p>
          </div>

          {/* Solution */}
          <div>
            <h3 className="font-heading text-base font-semibold text-deep-black mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-accent-tint text-accent-dark flex items-center justify-center text-xs font-bold">S</span>
              Solution & Approach
            </h3>
            <p className="font-body text-sm text-muted leading-relaxed">{study.solution}</p>
          </div>

          {/* Outcomes */}
          <div>
            <h3 className="font-heading text-base font-semibold text-deep-black mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-md bg-success-bg text-success-text flex items-center justify-center text-xs font-bold">O</span>
              Outcomes & Impact
            </h3>
            <ul className="space-y-2">
              {study.outcomes.map((o, i) => (
                <li key={i} className="flex gap-2.5 text-sm text-muted leading-relaxed">
                  <CheckCircle size={16} className="flex-shrink-0 mt-0.5 text-success" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* keyframes injected inline */}
      <style>{`
        @keyframes fadeScale {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </div>
  );
}

/* ── Section ──────────────────────────────────────────────── */
export default function CaseStudies() {
  const [ref, visible] = useInView(0.06);
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    caseStudies.forEach((s) => s.tags.forEach((t) => tags.add(t)));
    return ["All", ...Array.from(tags)];
  }, []);

  const filtered = useMemo(() => {
    if (activeFilter === "All") return caseStudies;
    return caseStudies.filter((s) => s.tags.includes(activeFilter));
  }, [activeFilter]);

  return (
    <section id="case-studies" className="bg-light-bg px-6 md:px-8 py-20 md:py-28 lg:py-32">
      <div ref={ref} className="mx-auto max-w-[1200px]">
        <div className={`fade-in-up ${visible ? "visible" : ""} mb-6`}>
          <SectionLabel>Portfolio</SectionLabel>
          <h2 className="font-heading text-[1.75rem] md:text-[2.25rem] font-bold text-deep-black leading-[1.15] tracking-[-0.015em] mb-6">
            Case Studies
          </h2>
        </div>

        {/* Filters */}
        <div className={`flex flex-wrap gap-2 mb-8 fade-in-up ${visible ? "visible" : ""}`} style={{ transitionDelay: "100ms" }}>
          {allTags.slice(0, 8).map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              className={`h-8 px-3.5 rounded-md font-mono text-[11px] uppercase tracking-[0.04em] font-medium transition-all duration-200 ${
                activeFilter === tag
                  ? "bg-accent text-deep-black"
                  : "bg-white text-muted border border-border-light hover:border-accent hover:text-accent"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((study, i) => (
            <CaseStudyCard
              key={study.id}
              study={study}
              index={i}
              visible={visible}
              onClick={() => setSelectedStudy(study)}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedStudy && (
        <DetailModal study={selectedStudy} onClose={() => setSelectedStudy(null)} />
      )}
    </section>
  );
}
