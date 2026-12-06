import { Award, CalendarDays } from "lucide-react";

import { internships } from "@/data/portfolio";
import { ActionLink } from "./ActionLink";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Internships.">
      <ol className="relative space-y-8 border-l border-border pl-8 sm:pl-10">
        {internships.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className="absolute -left-[calc(2rem+0.5rem)] top-7 size-4 rounded-full bg-brand-gradient ring-4 ring-background sm:-left-[calc(2.5rem+0.5rem)]"
            />
            <Reveal>
              <article className="glass glass-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="text-xl font-semibold text-foreground">{job.role}</h3>
                    <p className="mt-1 font-medium text-brand-gradient">{job.company}</p>
                  </div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-sm text-muted-foreground">
                    <CalendarDays className="size-4" aria-hidden />
                    {job.period}
                  </p>
                </div>

                <ul className="mt-5 space-y-2.5 text-muted-foreground">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed">
                      <span
                        aria-hidden
                        className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-2"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {job.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="mt-6">
                  <ActionLink href={job.certificateUrl}>
                    <Award aria-hidden />
                    Certificate
                  </ActionLink>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
