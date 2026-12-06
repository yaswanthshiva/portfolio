import { CheckCircle2, GraduationCap, MapPin } from "lucide-react";

import { highlights, profile, stats } from "@/data/portfolio";
import { ProfilePhoto } from "./ProfilePhoto";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Engineer by training, builder by habit.">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="space-y-5">
          <ProfilePhoto className="mx-auto max-w-xs lg:max-w-none" />
          <div className="glass rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <GraduationCap className="mt-0.5 size-5 shrink-0 text-brand-2" aria-hidden />
              <div className="min-w-0">
                <p className="font-semibold text-foreground">{profile.education.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">{profile.education.college}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  CGPA {profile.education.cgpa} · Graduation {profile.education.graduation}
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin className="size-5 shrink-0 text-brand-2" aria-hidden />
              {profile.location}
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="text-lg leading-relaxed text-muted-foreground">{profile.introduction}</p>
          </Reveal>

          <Reveal delay={100}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="glass flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-foreground"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-brand-2" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="glass glass-hover rounded-2xl p-5 text-center">
                  <dd className="font-display text-3xl font-bold text-brand-gradient">
                    {stat.value}
                  </dd>
                  <dt className="mt-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
