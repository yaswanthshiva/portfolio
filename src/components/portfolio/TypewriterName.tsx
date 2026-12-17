import { useEffect, useState } from "react";

interface TypewriterNameProps {
  prefix: string;
  highlight: string;
  typeSpeedMs?: number;
  eraseSpeedMs?: number;
  holdMs?: number;
  pauseBeforeTypeMs?: number;
}

/** Animated typewriter heading that preserves gradient styling without layout shift. */
export function TypewriterName({
  prefix,
  highlight,
  typeSpeedMs = 75,
  eraseSpeedMs = 45,
  holdMs = 2800,
  pauseBeforeTypeMs = 400,
}: TypewriterNameProps) {
  const fullText = prefix + highlight;
  const [count, setCount] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      const matches = media.matches;
      setReducedMotion(matches);
      if (matches) setCount(fullText.length);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, [fullText.length]);

  useEffect(() => {
    if (reducedMotion) return;

    let delay = deleting ? eraseSpeedMs : typeSpeedMs;
    if (!deleting && count === fullText.length) {
      delay = holdMs;
    } else if (deleting && count === 0) {
      delay = pauseBeforeTypeMs;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (count < fullText.length) {
          setCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (count > 0) {
        setCount((c) => c - 1);
      } else {
        setDeleting(false);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [
    count,
    deleting,
    eraseSpeedMs,
    fullText.length,
    holdMs,
    pauseBeforeTypeMs,
    reducedMotion,
    typeSpeedMs,
  ]);

  const typedPrefix = prefix.slice(0, Math.min(count, prefix.length));
  const typedHighlight = count > prefix.length ? highlight.slice(0, count - prefix.length) : "";

  return (
    <span className="relative block">
      <span className="sr-only">{fullText}</span>
      <span aria-hidden className="invisible block select-none">
        {prefix}
        <span className="text-brand-gradient">{highlight}</span>
      </span>
      <span aria-hidden className="absolute inset-0 block">
        {typedPrefix}
        {typedHighlight ? <span className="text-brand-gradient">{typedHighlight}</span> : null}
        <span className="animate-blink ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.06em] rounded-full bg-brand-2 motion-reduce:hidden" />
      </span>
    </span>
  );
}
