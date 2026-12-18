import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { asset } from "../../utils/asset";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** Percentage travel in each direction (kept small for subtlety) */
  distance?: number;
  priority?: boolean;
}

/** Image with gentle scroll parallax and hover zoom. Becomes static for reduced-motion users. */
export function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  distance = 7,
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${distance}%`, `${distance}%`]);

  return (
    <div ref={ref} className={`group overflow-hidden ${className}`}>
      <motion.img
        src={asset(src)}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        style={reduce ? undefined : { y, scale: 1 + (distance * 2.4) / 100 }}
        className={`h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-[1.04] ${imgClassName}`}
      />
    </div>
  );
}
