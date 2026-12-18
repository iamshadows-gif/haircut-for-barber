import { LineReveal, Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  /** Heading rendered as masked lines. The last line may be styled as an accent. */
  lines: string[];
  accentLast?: boolean;
  align?: "left" | "center";
  tone?: "light" | "dark";
  id?: string;
  className?: string;
  size?: "md" | "lg";
}

/** Eyebrow with a hairline + large serif headline. */
export function SectionHeading({
  eyebrow,
  lines,
  accentLast = false,
  align = "left",
  tone = "light",
  id,
  className = "",
  size = "md",
}: SectionHeadingProps) {
  const dark = tone === "dark";
  const centered = align === "center";
  return (
    <div className={`${centered ? "text-center" : ""} ${className}`}>
      <Reveal y={12}>
        <p
          className={`mb-5 inline-flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] ${
            dark ? "text-gold" : "text-gold-deep"
          }`}
        >
          <span aria-hidden="true" className={`h-px w-10 ${dark ? "bg-gold" : "bg-gold-deep"}`} />
          {eyebrow}
          {centered && <span aria-hidden="true" className={`h-px w-10 ${dark ? "bg-gold" : "bg-gold-deep"}`} />}
        </p>
      </Reveal>
      <h2
        id={id}
        className={`font-serif font-light leading-[1.04] tracking-tight ${
          size === "lg" ? "text-5xl sm:text-6xl lg:text-7xl" : "text-4xl sm:text-5xl lg:text-6xl"
        } ${dark ? "text-ivory" : "text-espresso"}`}
      >
        <LineReveal
          lines={lines}
          lineClassName={(i) =>
            accentLast && i === lines.length - 1 ? `italic ${dark ? "text-gold" : "text-gold-deep"}` : ""
          }
        />
      </h2>
    </div>
  );
}
