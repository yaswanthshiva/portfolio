import { Award, BadgeCheck, Code2, Trophy } from "lucide-react";

import { achievements, certifications, codingProfiles } from "@/data/portfolio";
import { ActionLink } from "./ActionLink";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications & Achievements"
      title="Credentials and coding milestones."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={cert.title} delay={index * 60}>
            <article className="glass glass-hover flex h-full flex-col rounded-2xl p-5">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.title} certificate`}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover"
                  />
                ) : (
                  <div className="relative flex size-full items-center justify-center overflow-hidden">
                    <div aria-hidden className="glow-orb size-32 bg-brand/40" />
                    <Award className="relative size-12 text-foreground" aria-hidden />
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-foreground">{cert.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{cert.issuer}</p>
              <div className="mt-auto pt-4">
                <ActionLink href={cert.verifyUrl}>
                  <BadgeCheck aria-hidden />
                  Verify
                </ActionLink>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Trophy className="size-6 text-brand-2" aria-hidden />
          Achievements
        </h3>
      </Reveal>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {achievements.map((item, index) => (
          <Reveal key={item.detail} delay={index * 50}>
            <article className="glass glass-hover flex h-full items-center gap-5 rounded-2xl p-5">
              <p className="min-w-20 font-display text-3xl font-bold text-brand-gradient">
                {item.value}
              </p>
              <div className="min-w-0">
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="flex items-center gap-2 text-2xl font-bold text-foreground">
          <Code2 className="size-6 text-brand-2" aria-hidden />
          Coding Profiles
        </h3>
        <div className="mt-6 flex flex-wrap gap-3">
          {codingProfiles.map((item) => (
            <ActionLink key={item.name} href={item.url} className="px-5 py-2.5">
              {item.iconUrl ? (
                <img
                  src={item.iconUrl}
                  alt=""
                  aria-hidden="true"
                  width={20}
                  height={20}
                  className="size-5 shrink-0 object-contain"
                />
              ) : item.iconPath ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={item.iconPath} />
                </svg>
              ) : null}
              {item.name}
            </ActionLink>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
