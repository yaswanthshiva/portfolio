import { assets, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProfilePhotoProps {
  className?: string;
  /** True for the first photo on the page, so it loads immediately. */
  priority?: boolean;
}

/** Profile photograph in a gradient frame; shows initials until a photo is set. */
export function ProfilePhoto({ className, priority = false }: ProfilePhotoProps) {
  return (
    <div className={cn("rounded-[2rem] bg-brand-gradient p-[2px] shadow-glow", className)}>
      <div className="aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-surface">
        {assets.profilePhoto ? (
          <img
            src={assets.profilePhoto}
            alt={`Portrait of ${profile.name}`}
            width={1254}
            height={1254}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            className="size-full object-cover object-top"
          />
        ) : (
          <div
            role="img"
            aria-label={profile.name}
            className="flex size-full items-center justify-center"
          >
            <span className="font-display text-7xl font-bold text-brand-gradient">
              {profile.initials}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
