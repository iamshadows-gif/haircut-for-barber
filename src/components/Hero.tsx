import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MapPin } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID } from "../context/InquiryContext";
import { asset } from "../utils/asset";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";
import { EASE, LineReveal } from "./ui/Reveal";

export function Hero() {
  const { hero } = salonConfig.content;
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="home"
      ref={ref}
      aria-labelledby="hero-heading"
      className="dark-surface relative isolate flex min-h-[100svh] items-end overflow-hidden bg-espresso text-ivory"
    >
      {/* Cinematic image with slow settle + parallax */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: imageY }}
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.6, ease: EASE }}
      >
        <img
          src={asset(hero.image.src)}
          alt={hero.image.alt}
          fetchPriority="high"
          decoding="async"
          width={2200}
          height={1467}
          className="h-[112%] w-full object-cover object-[72%_center] sm:object-[68%_center] lg:object-center"
        />
      </motion.div>

      {/* Readability overlays */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/10 lg:via-espresso/40" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/85 via-transparent to-espresso/45" />

      {/* Thin cinematic frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-4 top-24 -z-10 hidden border border-ivory/20 md:block lg:inset-x-8 lg:bottom-8"
      />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="mx-auto w-full max-w-[88rem] px-5 pb-20 pt-40 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9, ease: EASE }}
          className="mb-7 inline-flex items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold"
        >
          <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
          {hero.locationLabel}
        </motion.p>

        <h1
          id="hero-heading"
          className="max-w-4xl font-serif text-[2.9rem] font-light leading-[1.02] tracking-tight sm:text-7xl lg:text-[6.5rem]"
        >
          <LineReveal
            onMount
            delay={0.4}
            lines={hero.headlineLines}
            lineClassName={(i) => (i === hero.headlineLines.length - 1 ? "italic text-gold" : "")}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 1, ease: EASE }}
          className="mt-8 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg"
        >
          {hero.supportingText}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 1, ease: EASE }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Button href={`#${INQUIRY_SECTION_ID}`} onClick={(e) => { e.preventDefault(); scrollToSection(INQUIRY_SECTION_ID); }}>
            {hero.primaryCta}
          </Button>
          <Button
            variant="outlineLight"
            href="#services-preview"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("services-preview");
            }}
          >
            {hero.secondaryCta}
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
