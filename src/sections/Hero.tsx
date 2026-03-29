import { ChevronDown, Mail } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "../components/SocialIcons";
import ParticleBackground from "../components/ParticleBackground";
import { useTypewriter } from "../hooks/useTypewriter";
import { heroData } from "../data/portfolio";

const ICON_MAP: Record<string, React.ReactNode> = {
  Linkedin: <LinkedinIcon size={18} />,
  Github: <GithubIcon size={18} />,
  Mail: <Mail size={18} />,
};

export default function Hero() {
  const typed = useTypewriter({ strings: heroData.taglines });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-deep-black"
    >
      {/* Particle canvas — behind everything */}
      <ParticleBackground />

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Content wrapper ─────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-3xl px-6 pt-24 pb-16 text-center sm:px-8">
        {/* Label */}
        <span className="mono-label mb-6 block text-accent">
          Product Manager
        </span>

        {/* Name */}
        <h1 className="mb-5 font-heading text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-light-bg sm:text-5xl md:text-[3.5rem]">
          {heroData.name}
        </h1>

        {/* Typewriter tagline */}
        <div className="mb-6 flex h-9 items-center justify-center">
          <span className="font-body text-lg font-normal text-muted md:text-xl">
            {typed}
          </span>
          <span className="typewriter-cursor" />
        </div>

        {/* Bio */}
        <p className="mx-auto mb-10 max-w-xl font-body text-base leading-relaxed text-light-muted md:text-lg">
          {heroData.bio}
        </p>

        {/* CTAs */}
        <div className="mb-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={heroData.primaryCta.url}
            className="shimmer-btn inline-flex h-11 items-center justify-center rounded-lg bg-accent px-7 font-body text-sm font-medium text-deep-black transition-all duration-200 hover:scale-[1.02] hover:bg-accent-hover"
          >
            {heroData.primaryCta.text}
          </a>
          <a
            href={heroData.secondaryCta.url}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border-dark px-7 font-body text-sm font-medium text-light-bg transition-colors duration-200 hover:bg-elevated"
          >
            {heroData.secondaryCta.text}
          </a>
        </div>

        {/* Social links */}
        <div className="flex items-center justify-center gap-4">
          {heroData.socials.map((s) => (
            <a
              key={s.platform}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.platform}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border-dark text-light-muted transition-all duration-200 hover:border-accent hover:text-accent hover:shadow-[0_0_12px_rgba(0,212,170,0.2)]"
            >
              {ICON_MAP[s.icon]}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="bounce-indicator absolute bottom-8 left-1/2 -translate-x-1/2 text-muted">
        <ChevronDown size={24} />
      </div>
    </section>
  );
}
