import { ArrowUpRight } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { scrollToSection } from "../utils/scroll";
import { Img } from "./ui/Img";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

/** Editorial four-up preview of the main service categories, directly below the hero. */
export function ServicesPreview() {
  const { servicesPreview } = salonConfig.content;

  return (
    <section
      id="services-preview"
      aria-labelledby="services-preview-heading"
      className="bg-ivory px-5 pb-28 pt-24 sm:px-8 lg:px-12 lg:pb-36 lg:pt-32"
    >
      <div className="mx-auto max-w-[88rem]">
        <SectionHeading
          id="services-preview-heading"
          eyebrow={servicesPreview.eyebrow}
          lines={[servicesPreview.heading]}
          className="mb-14 max-w-2xl lg:mb-20"
        />

        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {salonConfig.serviceCategories.map((category, i) => (
            <li key={category.id} className="even:mt-10 lg:even:mt-20">
              <Reveal delay={(i % 4) * 0.1} y={36}>
                <a
                  href={`#service-${category.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(`service-${category.id}`);
                  }}
                  className="group block"
                  aria-label={`${category.previewTitle}: ${servicesPreview.linkLabel}`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-nude">
                    <Img
                      src={category.previewImage.src}
                      alt={category.previewImage.alt}
                      width={934}
                      height={1400}
                      className="h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-espresso/55 via-transparent to-transparent opacity-80"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-4 font-serif text-lg italic text-ivory"
                    >
                      0{i + 1}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-ivory/60 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <ArrowUpRight size={16} strokeWidth={1.5} />
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-3 border-b border-espresso/15 pb-4 transition-colors duration-500 group-hover:border-gold-deep">
                    <h3 className="font-serif text-2xl font-normal leading-tight text-espresso sm:text-[1.7rem]">
                      {category.previewTitle}
                    </h3>
                  </div>
                  <p className="mt-3 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-gold-deep">
                    {servicesPreview.linkLabel}
                  </p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
