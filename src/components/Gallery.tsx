import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Info, X } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import type { GalleryImage } from "../config/types";
import { asset } from "../utils/asset";
import { Img } from "./ui/Img";
import { EASE, Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const categoryLabel = (id: string) => salonConfig.galleryFilters.find((f) => f.id === id)?.label ?? "";

interface LightboxProps {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}

function Lightbox({ images, index, onClose, onChange }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const image = images[index];

  const prev = useCallback(() => onChange((index - 1 + images.length) % images.length), [index, images.length, onChange]);
  const next = useCallback(() => onChange((index + 1) % images.length), [index, images.length, onChange]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab" && dialogRef.current) {
        // Keep keyboard focus inside the dialog
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, prev, next]);

  const navButton =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-ivory/30 text-ivory transition-colors hover:bg-ivory hover:text-espresso";

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery image ${index + 1} of ${images.length}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="dark-surface fixed inset-0 z-[70] flex flex-col bg-espresso/96 text-ivory"
      onClick={onClose}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8" onClick={(e) => e.stopPropagation()}>
        <p className="text-xs uppercase tracking-[0.25em] text-ivory/75">
          <span className="text-gold">{String(index + 1).padStart(2, "0")}</span> / {String(images.length).padStart(2, "0")}
          <span className="ml-4 hidden sm:inline">{categoryLabel(image.category)}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex h-11 w-11 items-center justify-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-espresso"
        >
          <X size={20} strokeWidth={1.4} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-20">
        <button
          type="button"
          aria-label="Previous image"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          className={`${navButton} left-2 sm:left-6`}
        >
          <ChevronLeft size={22} strokeWidth={1.4} />
        </button>

        <AnimatePresence mode="wait">
          <motion.img
            key={image.src}
            src={asset(image.src)}
            alt={image.alt}
            width={image.width}
            height={image.height}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80) next();
              else if (info.offset.x > 80) prev();
            }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full cursor-grab object-contain shadow-2xl active:cursor-grabbing"
          />
        </AnimatePresence>

        <button
          type="button"
          aria-label="Next image"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          className={`${navButton} right-2 sm:right-6`}
        >
          <ChevronRight size={22} strokeWidth={1.4} />
        </button>
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const { gallery: copy } = salonConfig.content;
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filters = useMemo(
    () =>
      salonConfig.galleryFilters.filter(
        (f) => f.id === "all" || salonConfig.gallery.some((g) => g.category === f.id),
      ),
    [],
  );
  const items = useMemo(
    () => (filter === "all" ? salonConfig.gallery : salonConfig.gallery.filter((g) => g.category === filter)),
    [filter],
  );

  const open = (i: number, el: HTMLElement) => {
    triggerRef.current = el;
    setActive(i);
  };
  const close = useCallback(() => {
    setActive(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }, []);

  if (!salonConfig.gallery.length) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="bg-ivory px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[88rem]">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading id="gallery-heading" eyebrow={copy.eyebrow} lines={[copy.heading]} size="lg" />
          {copy.isIllustrative && (
            <Reveal className="max-w-md" delay={0.1}>
              <p className="flex gap-3 border-l-2 border-gold pl-4 text-sm leading-relaxed text-taupe-dark">
                <Info size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                {copy.notice}
              </p>
            </Reveal>
          )}
        </div>

        {filters.length > 2 && (
          <div role="group" aria-label="Filter gallery by category" className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-espresso/15 pb-4">
            {filters.map((f) => {
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f.id)}
                  className={`relative pb-2 text-[0.75rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    selected ? "text-espresso" : "text-taupe-dark hover:text-espresso"
                  }`}
                >
                  {f.label}
                  {selected && (
                    <motion.span
                      layoutId="gallery-filter-underline"
                      className="absolute inset-x-0 bottom-0 h-px bg-gold-deep"
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}

        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mt-10 columns-2 gap-3 sm:gap-4 lg:columns-3"
        >
          {items.map((image, i) => (
            <li key={image.src} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={`View larger: ${image.alt}`}
                className="group relative block w-full overflow-hidden bg-nude"
                style={{ aspectRatio: `${image.width} / ${image.height}` }}
              >
                <Img
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 flex items-end bg-gradient-to-t from-espresso/70 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <span className="text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ivory">
                    {categoryLabel(image.category)}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </div>

      <AnimatePresence>
        {active !== null && items[active] && (
          <Lightbox images={items} index={active} onClose={close} onChange={setActive} />
        )}
      </AnimatePresence>
    </section>
  );
}
