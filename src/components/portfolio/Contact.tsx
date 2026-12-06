import { Mail, MapPin } from "lucide-react";
import type { ReactNode } from "react";

import { contact, profile } from "@/data/portfolio";
import { ContactForm } from "./ContactForm";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string | null;
}) {
  const body = (
    <>
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-primary-foreground [&_svg]:size-5">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <span className="block break-all text-sm font-medium text-foreground">{value}</span>
      </span>
    </>
  );
  const classes = "glass flex items-center gap-4 rounded-2xl p-4";
  if (!href) return <div className={classes}>{body}</div>;
  return (
    <a
      href={href}
      {...(href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      className={`${classes} glass-hover`}
    >
      {body}
    </a>
  );
}

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden px-5 py-20 sm:px-8 lg:py-28">
      <div aria-hidden className="glow-orb -bottom-40 left-1/3 size-96 bg-brand/20" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-gradient">
            Contact
          </p>
          <h2 className="text-3xl font-bold text-foreground sm:text-5xl">{contact.heading}</h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {contact.description}
          </p>
          <div className="mt-8 space-y-3">
            <ContactRow
              icon={<Mail aria-hidden />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
            />
            <ContactRow
              icon={<GithubIcon />}
              label="GitHub"
              value={profile.github.replace("https://", "")}
              href={profile.github}
            />
            <ContactRow
              icon={<LinkedinIcon />}
              label="LinkedIn"
              value={profile.linkedin.replace("https://www.", "").replace(/\/$/, "")}
              href={profile.linkedin}
            />
            <ContactRow
              icon={<MapPin aria-hidden />}
              label="Location"
              value={profile.location}
              href={null}
            />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
