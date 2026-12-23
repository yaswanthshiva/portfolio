import { assets, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProfilePhotoProps {
  className?: string;
  /** True for the first photo on the page, so it loads immediately. */
  priority?: boolean;
}

/** Cutout portrait with a subtle backdrop aura and soft bottom fade into the page background. */
export function ProfilePhoto({ className, priority = false }: ProfilePhotoProps) {
  return (
    <div className={cn("relative flex items-end justify-center select-none", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[8%] bottom-[8%] top-[12%] rounded-full bg-[radial-gradient(circle_at_50%_48%,color-mix(in_oklab,var(--brand)_42%,transparent),color-mix(in_oklab,var(--brand-2)_22%,transparent)_48%,transparent_74%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-[14%] bottom-[12%] top-[18%] rounded-full border border-brand/20 bg-gradient-to-b from-brand/10 via-transparent to-transparent"
      />
      {assets.profilePhoto ? (
        <img
          src={assets.profilePhoto}
          alt={`Portrait of ${profile.name}`}
          width={900}
          height={1044}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
          decoding="async"
          className="relative z-10 h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
        />
      ) : (
        <div
          role="img"
          aria-label={profile.name}
          className="relative z-10 flex aspect-[4/5] w-full items-center justify-center rounded-[2rem] border border-border bg-surface"
        >
          <span className="font-display text-7xl font-bold text-brand-gradient">
            {profile.initials}
          </span>
        </div>
      )}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-background via-background/70 to-transparent"
      />
    </div>
  );
}
