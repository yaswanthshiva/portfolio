import { Braces, Brain, Database, Monitor, Server, Wrench, type LucideIcon } from "lucide-react";

import { skillGroups, type SkillIcon } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const icons: Record<SkillIcon, LucideIcon> = {
  code: Braces,
  frontend: Monitor,
  backend: Server,
  database: Database,
  tools: Wrench,
  concepts: Brain,
};

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title="The stack I build with."
      description="Languages, frameworks, tools and fundamentals I use across backend, frontend, AI and IoT work."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => {
          const Icon = icons[group.icon];
          return (
            <Reveal key={group.title} delay={index * 60}>
              <article className="glass glass-hover h-full rounded-2xl p-6">
                <div className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-primary-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                </div>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-sm text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
