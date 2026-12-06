import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface ActionLinkProps {
  /** null means the link has not been provided yet. */
  href: string | null;
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0";

const variants = {
  solid: "bg-brand-gradient text-primary-foreground shadow-glow hover:scale-105",
  outline:
    "border border-border bg-secondary/60 text-foreground hover:border-brand/60 hover:bg-accent",
};

/** External link button. Without a link it renders as a disabled "soon" control. */
export function ActionLink({ href, children, variant = "outline", className }: ActionLinkProps) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={cn(
          base,
          "cursor-not-allowed border border-dashed border-border text-muted-foreground",
          className,
        )}
      >
        {children}
        <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider">
          Soon
        </span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], className)}
    >
      {children}
    </a>
  );
}
