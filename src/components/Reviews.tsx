import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { prefersReducedMotion } from "../utils/scroll";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function Reviews() {
  const { reviews: copy } = salonConfig.content;
  const scroller = useRef<HTMLUListElement>(null);

  if (!salonConfig.testimonials.length) return null;

  const scrollByCard = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = (card?.getBoundingClientRect().width ?? el.clientWidth) + 20;
    el.scrollBy({ left: direction * step, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="dark-surface bg-espresso px-5 py-24 text-ivory sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto max-w-[88rem]">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading id="reviews-heading" eyebrow={copy.eyebrow} lines={[copy.heading]} tone="dark" size="lg" />
          <div className="hidden shrink-0 gap-3 sm:flex lg:hidden">
            {([-1, 1] as const).map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollByCard(dir)}
                aria-label={dir === -1 ? "Previous review" : "Next review"}
                className="flex h-12 w-12 items-center justify-center border border-ivory/30 transition-colors hover:bg-ivory hover:text-espresso"
              >
                {dir === -1 ? <ChevronLeft size={20} strokeWidth={1.4} /> : <ChevronRight size={20} strokeWidth={1.4} />}
              </button>
            ))}
          </div>
        </div>

        <ul
          ref={scroller}
          tabIndex={0}
          aria-label="Client reviews"
          className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible"
        >
          {salonConfig.testimonials.map((review, i) => (
            <li key={review.id} className="w-[86%] shrink-0 snap-start sm:w-[58%] lg:w-auto">
              <Reveal delay={i * 0.12} className="h-full">
                <figure className="flex h-full flex-col border border-ivory/20 p-8 transition-colors duration-500 hover:border-gold/70 sm:p-10">
                  <span aria-hidden="true" className="font-serif text-7xl leading-none text-gold">
                    “
                  </span>
                  <blockquote className="mt-2 flex-1 font-serif text-[1.45rem] font-light italic leading-[1.5] text-ivory sm:text-2xl">
                    {review.quote}
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 border-t border-ivory/20 pt-5 text-[0.72rem] font-medium uppercase tracking-[0.24em] text-gold">
                    <span aria-hidden="true" className="h-px w-6 bg-gold" />
                    {review.author}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-xs text-ivory/65">{copy.sourceNote}</p>
      </div>
    </section>
  );
}
