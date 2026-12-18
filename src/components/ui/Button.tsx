import type { MouseEventHandler, ReactNode } from "react";
import { motion } from "framer-motion";

type Variant = "primary" | "outlineLight" | "outlineDark";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  href?: string | null;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: "button" | "submit";
  external?: boolean;
  /** Renders a non-interactive disabled button (used for calls in demo mode) */
  disabled?: boolean;
  disabledReason?: string;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
  fullWidth?: boolean;
}

const base =
  "relative isolate inline-flex items-center justify-center gap-2.5 overflow-hidden border px-7 py-3.5 text-[0.8rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500 " +
  "before:absolute before:inset-0 before:-z-10 before:translate-y-full before:transition-transform before:duration-500 before:ease-out hover:before:translate-y-0 focus-visible:before:translate-y-0";

const variants: Record<Variant, string> = {
  primary: "border-gold bg-gold text-espresso before:bg-ivory",
  outlineLight: "border-ivory/55 text-ivory before:bg-ivory hover:text-espresso focus-visible:text-espresso",
  outlineDark: "border-espresso/45 text-espresso before:bg-espresso hover:text-ivory focus-visible:text-ivory",
};

const disabledStyles =
  "cursor-not-allowed border-taupe/40 bg-transparent text-taupe-dark opacity-70 before:hidden";

/** Luxury button with a sliding fill on hover. Renders <a> when `href` is set, otherwise <button>. */
export function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  external = false,
  disabled = false,
  disabledReason,
  icon,
  className = "",
  ariaLabel,
  fullWidth = false,
}: ButtonProps) {
  const classes = `${base} ${disabled ? disabledStyles : variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`;
  const content = (
    <>
      {icon}
      <span>{children}</span>
    </>
  );

  if (disabled) {
    return (
      <button type="button" disabled aria-label={ariaLabel} title={disabledReason} className={classes}>
        {content}
      </button>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        whileTap={{ scale: 0.98 }}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.98 }}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
