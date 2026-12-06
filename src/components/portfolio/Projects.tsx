import { ExternalLink } from "lucide-react";
import { useState } from "react";

import {
  assets,
  projectFilters,
  projects,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ActionLink } from "./ActionLink";
import { GithubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/** 16:9 screenshot area. Shows a styled cover until a screenshot is set in the data file. */
function ProjectScreenshot({ project }: { project: Project }) {
  const src = assets.projectScreenshots[project.id] ?? null;
  return (
    <div className="aspect-video overflow-hidden rounded-xl border border-border bg-surface">
      {src ? (
        <img
          src={src}
          alt={`${project.title} screenshot`}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <div className="relative flex size-full flex-col">
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
            <span className="size-2.5 rounded-full bg-muted-foreground/40" />
          </div>
          <div className="relative flex flex-1 items-center justify-center overflow-hidden px-6">
            <div aria-hidden className="glow-orb -left-10 -top-10 size-48 bg-brand/40" />
            <div aria-hidden className="glow-orb -bottom-10 -right-10 size-48 bg-brand-2/30" />
            <p className="relative text-center font-display text-2xl font-bold text-brand-gradient sm:text-3xl">
              {project.title}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={cn(
        "group glass glass-hover h-full rounded-3xl p-5 sm:p-6",
        project.featured && "lg:grid lg:grid-cols-2 lg:gap-8 lg:p-8",
      )}
    >
      <div>
        <ProjectScreenshot project={project} />
        {project.featured ? (
          <ul className="mt-5 hidden flex-wrap gap-2 lg:flex">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col lg:mt-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-border px-3 py-0.5 text-xs font-medium text-muted-foreground">
            {project.category}
          </span>
          {project.featured ? (
            <span className="rounded-full bg-brand-gradient px-3 py-0.5 text-xs font-semibold text-primary-foreground">
              Featured
            </span>
          ) : null}
        </div>
        <h3
          className={cn(
            "mt-3 font-bold text-foreground",
            project.featured ? "text-2xl sm:text-3xl" : "text-xl",
          )}
        >
          {project.title}
        </h3>
        {project.subtitle ? (
          <p className="mt-1 text-sm font-medium text-brand-gradient">{project.subtitle}</p>
        ) : null}
        <p className="mt-3 leading-relaxed text-muted-foreground">{project.description}</p>

        <h4 className="mt-5 text-sm font-semibold uppercase tracking-wider text-foreground">
          {project.pointsTitle}
        </h4>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 leading-relaxed">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-2" />
              {point}
            </li>
          ))}
        </ul>

        <ul className={cn("mt-5 flex flex-wrap gap-2", project.featured && "lg:hidden")}>
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-6">
          <ActionLink href={project.githubUrl}>
            <GithubIcon />
            GitHub
          </ActionLink>
          {project.liveUrl ? (
            <ActionLink href={project.liveUrl} variant="solid">
              <ExternalLink aria-hidden />
              Live Demo
            </ActionLink>
          ) : null}
          {project.extraLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've designed and built."
      description="Enterprise platforms, AI assistants, CRM tools and IoT systems."
    >
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        {projectFilters.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              filter === option
                ? "bg-brand-gradient text-primary-foreground shadow-glow"
                : "border border-border bg-secondary/60 text-muted-foreground hover:text-foreground",
            )}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {visible.map((project) => (
          <Reveal key={project.id} className={cn(project.featured && "lg:col-span-2")}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
