import { ArrowDownRight } from "lucide-react";

import { profile } from "@/data/portfolio";
import { ProfilePhoto } from "./ProfilePhoto";
import { ResumeButton } from "./ResumeButton";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";
import { TypewriterName } from "./TypewriterName";

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 pb-16 pt-24 sm:px-8 sm:pt-28 lg:pb-20 lg:pt-32"
    >
      <div aria-hidden className="glow-orb -left-32 top-16 size-96 bg-brand/30" />
      <div aria-hidden className="glow-orb -right-24 top-36 size-96 bg-brand-2/20" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_50%_35%,color-mix(in_oklab,var(--brand)_14%,transparent),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {/* Top editorial intro + giant typewriter name stage */}
        <Reveal className="relative z-0 text-center lg:text-left">
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-between">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground sm:text-base">
              Hello, I&apos;m
            </p>
            <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-foreground sm:text-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-2 opacity-70 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-brand-2" />
              </span>
              {profile.availability}
            </p>
          </div>

          <h1
            aria-label={profile.name}
            className="mt-3 text-center font-display text-[clamp(2.25rem,8.4vw,6.75rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]"
          >
            <TypewriterName
              prefix="YASWANTH "
              highlight="SHIVA"
              className="text-foreground/90"
              highlightClassName="text-brand-gradient"
            />
          </h1>
        </Reveal>

        {/* Overlapping cutout portrait + balanced bottom info columns */}
        <div className="relative z-10 -mt-3 grid items-end gap-8 sm:-mt-6 lg:-mt-12 lg:grid-cols-[1fr_minmax(300px,410px)_1fr] lg:gap-6">
          {/* Bottom-left: Role, summary, resume CTA & socials */}
          <Reveal delay={100} className="order-2 z-20 text-center lg:order-1 lg:pb-8 lg:text-left">
            <p className="font-display text-xl font-bold text-brand-gradient sm:text-2xl">
              {profile.role}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:mx-0">
              {profile.heroIntro}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <ResumeButton label="Download Resume" size="lg" />
              <SocialLinks />
            </div>
          </Reveal>

          {/* Center: Cutout portrait overlapping the giant display name */}
          <Reveal
            delay={50}
            className="order-1 relative z-10 mx-auto w-full max-w-[290px] sm:max-w-[350px] lg:order-2 lg:max-w-none"
          >
            <ProfilePhoto priority />
          </Reveal>

          {/* Bottom-right: View Projects CTA */}
          <Reveal
            delay={180}
            className="order-3 z-20 flex flex-col items-center lg:items-end lg:pb-8"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full border border-border bg-secondary/70 py-2.5 pl-5 pr-2.5 text-sm font-semibold text-foreground backdrop-blur-md transition-all duration-200 hover:border-brand/60 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <span>View My Projects</span>
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-gradient text-primary-foreground shadow-glow transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5">
                <ArrowDownRight className="size-4" aria-hidden />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
