import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}

/** Fades and lifts content into view once. Reduced-motion is handled by <MotionConfig> in App. */
export function Reveal({ children, delay = 0, y = 28, className }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

interface LineRevealProps {
  lines: string[];
  className?: string;
  lineClassName?: (index: number) => string;
  /** Animate on mount (hero) instead of when scrolled into view */
  onMount?: boolean;
  delay?: number;
}

/** Masked, line-by-line headline entrance. */
export function LineReveal({ lines, className, lineClassName, onMount = false, delay = 0 }: LineRevealProps) {
  return (
    <>
      {lines.map((line, i) => (
        <span key={line} className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className ?? ""}`}>
          <motion.span
            className={`block ${lineClassName?.(i) ?? ""}`}
            initial={{ y: "110%" }}
            {...(onMount
              ? { animate: { y: 0 } }
              : { whileInView: { y: 0 }, viewport: { once: true, margin: "-60px" } })}
            transition={{ duration: 1.1, delay: delay + i * 0.14, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}
