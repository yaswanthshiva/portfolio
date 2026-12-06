import { Mail } from "lucide-react";

import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./icons";

const linkClass =
  "flex size-11 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/60 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className={linkClass}
      >
        <GithubIcon className="size-5" />
      </a>
      <a
        href={profile.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn profile"
        className={linkClass}
      >
        <LinkedinIcon className="size-5" />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Send an email" className={linkClass}>
        <Mail className="size-5" />
      </a>
    </div>
  );
}
