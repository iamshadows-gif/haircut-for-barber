import { salonConfig } from "../config/salonConfig";
import { useInquiry } from "../context/InquiryContext";
import { categoryValue } from "../utils/services";
import { Button } from "./ui/Button";
import { ParallaxImage } from "./ui/ParallaxImage";
import { Reveal } from "./ui/Reveal";

/** Full-width editorial feature for bridal makeup. */
export function BridalFeature() {
  const { bridalFeature } = salonConfig.content;
  const { requestService } = useInquiry();

  return (
    <section
      id="bridal"
      aria-labelledby="bridal-heading"
      className="dark-surface relative isolate flex min-h-[92svh] items-end overflow-hidden bg-espresso text-ivory lg:items-center"
    >
      <ParallaxImage
        src={bridalFeature.image.src}
        alt={bridalFeature.image.alt}
        distance={6}
        className="absolute inset-0 -z-20"
        imgClassName="object-[46%_center] lg:object-center"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-espresso/95 via-espresso/40 to-espresso/20 lg:bg-gradient-to-r lg:from-espresso/90 lg:via-espresso/35 lg:to-transparent" />

      <div className="mx-auto w-full max-w-[88rem] px-5 pb-16 pt-60 sm:px-8 lg:px-12 lg:py-32">
        <div className="max-w-xl">
          <Reveal y={12}>
            <p className="mb-6 flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold">
              <span aria-hidden="true" className="h-px w-10 bg-gold" />
              {bridalFeature.eyebrow}
            </p>
          </Reveal>
          <Reveal>
            <h2
              id="bridal-heading"
              className="font-serif text-[2.6rem] font-light leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.4rem]"
            >
              {bridalFeature.heading}
            </h2>
            <p className="mt-6 max-w-md text-base leading-[1.8] text-ivory/85 sm:text-lg">{bridalFeature.text}</p>
          </Reveal>

          <ul className="mt-9 grid grid-cols-1 gap-x-8 border-t border-ivory/25 sm:grid-cols-3">
            {bridalFeature.highlights.map((item, i) => (
              <li key={item} className="border-b border-ivory/25 py-4 sm:border-b-0 sm:pt-5">
                <Reveal delay={0.08 * i} y={12}>
                  <span className="block font-serif text-lg italic text-gold">0{i + 1}</span>
                  <span className="mt-1 block text-sm font-medium uppercase tracking-[0.14em]">{item}</span>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="mt-10">
            <Button onClick={() => requestService(categoryValue(bridalFeature.categoryId))}>
              {bridalFeature.cta}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
