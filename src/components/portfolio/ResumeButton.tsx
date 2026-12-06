import { Download } from "lucide-react";

import { assets } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ResumeButtonProps {
  label?: string;
  size?: "md" | "lg";
  className?: string;
}

/** Gradient pill that downloads the resume PDF set in src/data/portfolio.ts. */
export function ResumeButton({ label = "Resume", size = "md", className }: ResumeButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient font-bold text-primary-foreground shadow-glow transition-transform duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    size === "lg" ? "px-7 py-3 text-base" : "px-5 py-2 text-sm",
    className,
  );
  const content = (
    <>
      <Download className={size === "lg" ? "size-5" : "size-4"} strokeWidth={2.5} aria-hidden />
      {label}
    </>
  );

  if (!assets.resume) {
    return (
      <span
        aria-disabled="true"
        title="Resume will be available soon"
        className={cn(classes, "cursor-not-allowed opacity-60")}
      >
        {content}
      </span>
    );
  }

  return (
    <a
      href={assets.resume}
      download={assets.resumeFileName}
      className={cn(classes, "hover:scale-105 active:scale-100")}
    >
      {content}
    </a>
  );
}
