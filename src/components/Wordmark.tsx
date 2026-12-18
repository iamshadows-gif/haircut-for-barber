import { salonConfig } from "../config/salonConfig";
import { Img } from "./ui/Img";

interface WordmarkProps {
  tone?: "light" | "dark";
  className?: string;
}

/** Text wordmark, or an image logo when `logo.src` is configured. */
export function Wordmark({ tone = "dark", className = "" }: WordmarkProps) {
  const { logo, wordmark, name } = salonConfig;
  if (logo.src) {
    return <Img src={logo.src} alt={logo.alt} priority className={`h-10 w-auto ${className}`} />;
  }
  const light = tone === "light";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span className="sr-only">{name}</span>
      <span
        aria-hidden="true"
        className={`font-serif text-[1.9rem] font-medium italic tracking-wide ${light ? "text-ivory" : "text-espresso"}`}
      >
        {wordmark.primary}
      </span>
      <span
        aria-hidden="true"
        className={`mt-1 text-[0.58rem] font-medium uppercase tracking-[0.34em] ${light ? "text-gold" : "text-gold-deep"}`}
      >
        {wordmark.secondary}
      </span>
    </span>
  );
}
