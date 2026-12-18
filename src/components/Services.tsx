import { ArrowUpRight } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import type { SectionTheme, ServiceCategory } from "../config/types";
import { useInquiry } from "../context/InquiryContext";
import { categoryValue, serviceValue } from "../utils/services";
import { Button } from "./ui/Button";
import { ParallaxImage } from "./ui/ParallaxImage";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const themes: Record<
  SectionTheme,
  { section: string; muted: string; rule: string; accent: string; ring: string; row: string; button: "outlineDark" | "outlineLight" }
> = {
  ivory: {
    section: "bg-ivory text-espresso",
    muted: "text-taupe-dark",
    rule: "border-espresso/15",
    accent: "text-gold-deep",
    ring: "border-ivory",
    row: "hover:bg-nude/60",
    button: "outlineDark",
  },
  nude: {
    section: "bg-nude text-espresso",
    muted: "text-taupe-dark",
    rule: "border-espresso/20",
    accent: "text-gold-deep",
    ring: "border-nude",
    row: "hover:bg-ivory/60",
    button: "outlineDark",
  },
  espresso: {
    section: "dark-surface bg-espresso text-ivory",
    muted: "text-ivory/70",
    rule: "border-ivory/20",
    accent: "text-gold",
    ring: "border-espresso",
    row: "hover:bg-ivory/5",
    button: "outlineLight",
  },
};

function CategoryBlock({ category, index }: { category: ServiceCategory; index: number }) {
  const { requestService } = useInquiry();
  const { services: copy } = salonConfig.content;
  const t = themes[category.theme];
  const imageLeft = category.imageSide === "left";

  return (
    <section
      id={`service-${category.id}`}
      aria-labelledby={`service-${category.id}-title`}
      className={`${t.section} px-5 py-24 sm:px-8 lg:px-12 lg:py-32`}
    >
      <div className="mx-auto grid max-w-[88rem] items-center gap-20 lg:grid-cols-12 lg:gap-8">
        {/* Imagery */}
        <div className={`relative lg:col-span-6 ${imageLeft ? "" : "lg:order-2"}`}>
          <Reveal y={40}>
            <div className={`relative w-[84%] sm:w-[76%] ${imageLeft ? "" : "ml-auto"}`}>
              <ParallaxImage
                src={category.image.src}
                alt={category.image.alt}
                className="relative aspect-[4/5] bg-nude"
              />
            </div>
          </Reveal>
          <Reveal
            delay={0.2}
            y={50}
            className={`absolute -bottom-12 w-[42%] sm:w-[36%] ${imageLeft ? "right-0 lg:right-4" : "left-0 lg:left-4"}`}
          >
            <ParallaxImage
              src={category.accentImage.src}
              alt={category.accentImage.alt}
              distance={5}
              className={`relative aspect-square border-[6px] bg-nude sm:border-8 ${t.ring}`}
            />
          </Reveal>
        </div>

        {/* Copy */}
        <div className={`lg:col-span-5 ${imageLeft ? "lg:col-start-8" : "lg:col-start-1 lg:order-1"}`}>
          <Reveal y={16}>
            <p className={`mb-5 flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] ${t.accent}`}>
              <span className="font-serif text-2xl font-light italic tracking-normal">0{index + 1}</span>
              <span aria-hidden="true" className="h-px w-10 bg-current" />
              {category.eyebrow}
            </p>
          </Reveal>
          <Reveal>
            <h3
              id={`service-${category.id}-title`}
              className="font-serif text-4xl font-light leading-[1.05] sm:text-5xl lg:text-[3.4rem]"
            >
              {category.title}
            </h3>
            <p className={`mt-6 text-base leading-[1.8] ${t.muted}`}>{category.description}</p>
            {category.products && (
              <p className={`mt-6 text-sm ${t.muted}`}>
                <span className="mr-2 text-[0.7rem] uppercase tracking-[0.22em]">{category.products.label}</span>
                <span className="font-serif text-xl italic tracking-wide">
                  {category.products.items.join("  ·  ")}
                </span>
              </p>
            )}
          </Reveal>

          <ul className={`mt-9 border-t ${t.rule}`}>
            {category.services.map((item, i) => (
              <li key={item.id} className={`border-b ${t.rule}`}>
                <Reveal delay={0.04 * i} y={12}>
                  <button
                    type="button"
                    onClick={() => requestService(serviceValue(item.id))}
                    aria-label={`${copy.selectHint}: ${item.name}`}
                    className={`group flex w-full items-center justify-between gap-4 px-1 py-4 text-left transition-[padding,background-color] duration-500 hover:px-4 focus-visible:px-4 ${t.row}`}
                  >
                    <span className="font-serif text-2xl font-normal leading-tight">{item.name}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <span className={`text-[0.68rem] font-medium uppercase tracking-[0.18em] ${item.price ? "" : t.muted}`}>
                        {item.price ?? copy.priceFallback}
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className={`${t.accent} transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                      />
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-10" delay={0.1}>
            <Button variant={t.button} onClick={() => requestService(categoryValue(category.id))}>
              {category.ctaLabel}
            </Button>
          </Reveal>
        </div>
      </div>
      <div aria-hidden="true" className="h-8 lg:hidden" />
    </section>
  );
}

export function Services() {
  const { services } = salonConfig.content;

  return (
    <div id="services">
      <header className="bg-ivory px-5 pb-8 pt-24 text-center sm:px-8 lg:px-12 lg:pb-12 lg:pt-36">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            id="services-heading"
            eyebrow={services.eyebrow}
            lines={[services.heading]}
            align="center"
            size="lg"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-xl text-base leading-[1.8] text-taupe-dark">{services.intro}</p>
          </Reveal>
        </div>
      </header>

      {salonConfig.serviceCategories.map((category, i) => (
        <CategoryBlock key={category.id} category={category} index={i} />
      ))}

      <div className="bg-ivory px-5 py-12 sm:px-8 lg:px-12">
        <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-taupe-dark">
          {services.disclaimer}
        </p>
      </div>
    </div>
  );
}
