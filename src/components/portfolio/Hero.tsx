import { ArrowRight } from "lucide-react";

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
      className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:pb-28 lg:pt-40"
    >
      <div aria-hidden className="glow-orb -left-32 top-10 size-96 bg-brand/30" />
      <div aria-hidden className="glow-orb -right-24 top-40 size-96 bg-brand-2/20" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <Reveal>
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand-2 opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-full bg-brand-2" />
            </span>
            {profile.availability}
          </p>

          <p className="mt-8 text-lg font-medium text-muted-foreground">Hello, I'm</p>
          <h1 className="mt-2 text-4xl font-bold leading-[1.05] text-foreground sm:text-6xl lg:text-7xl">
            <TypewriterName prefix="Varanasi " highlight="Yaswanth Shiva" />
          </h1>
          <p className="mt-5 font-display text-xl font-semibold text-foreground sm:text-2xl">
            {profile.role}
          </p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.heroIntro}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-7 py-3 text-base font-semibold text-foreground transition-all duration-200 hover:border-brand/60 hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              View My Projects
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <ResumeButton label="Download Resume" size="lg" />
          </div>

          <SocialLinks className="mt-9" />
        </Reveal>

        <Reveal delay={150} className="mx-auto w-full max-w-xs lg:max-w-none">
          <ProfilePhoto priority />
        </Reveal>
      </div>
    </section>
  );
}
