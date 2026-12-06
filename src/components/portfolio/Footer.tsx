import { profile } from "@/data/portfolio";
import { SocialLinks } from "./SocialLinks";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-10 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-foreground">{profile.name}</p>
          <p className="mt-1 text-sm text-muted-foreground">{profile.tagline}</p>
        </div>
        <SocialLinks />
      </div>
      <p className="mx-auto mt-8 max-w-6xl text-center text-sm text-muted-foreground sm:text-left">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}
