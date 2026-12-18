import { Check } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";
import { ParallaxImage } from "./ui/ParallaxImage";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export function About() {
  const { about } = salonConfig.content;

  return (
    <section id="about" aria-labelledby="about-heading" className="bg-nude px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[88rem] items-center gap-20 lg:grid-cols-12 lg:gap-8">
        {/* Asymmetric image composition */}
        <div className="relative lg:col-span-6">
          <Reveal y={40}>
            <div className="relative w-[82%] sm:w-[78%]">
              <div aria-hidden="true" className="absolute -left-3 -top-3 h-full w-full border border-gold-deep/60 sm:-left-5 sm:-top-5" />
              <ParallaxImage
                src={about.imagePrimary.src}
                alt={about.imagePrimary.alt}
                className="relative aspect-[4/5] bg-ivory"
              />
            </div>
          </Reveal>
          <Reveal delay={0.2} y={50} className="absolute -bottom-12 right-0 w-[46%] sm:-bottom-16 sm:w-[40%] lg:right-6">
            <ParallaxImage
              src={about.imageSecondary.src}
              alt={about.imageSecondary.alt}
              distance={5}
              className="relative aspect-[3/4] border-[6px] border-nude bg-ivory sm:border-8"
            />
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <SectionHeading
            id="about-heading"
            eyebrow={about.eyebrow}
            lines={about.headlineLines}
            accentLast
            size="lg"
          />
          <Reveal delay={0.1}>
            <p className="mt-9 text-base leading-[1.85] text-taupe-dark sm:text-lg">{about.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-taupe-dark">{about.localNote}</p>
          </Reveal>

          <ul className="mt-10 divide-y divide-espresso/15 border-y border-espresso/15">
            {about.highlights.map((item, i) => (
              <li key={item}>
                <Reveal delay={0.05 * i} y={14}>
                  <div className="flex items-center gap-4 py-4 text-[0.95rem] text-espresso">
                    <Check size={16} strokeWidth={1.6} className="shrink-0 text-gold-deep" aria-hidden="true" />
                    {item}
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal delay={0.1} className="mt-10">
            <Button
              variant="outlineDark"
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("services");
              }}
            >
              {about.cta}
            </Button>
          </Reveal>
        </div>
      </div>
      <div aria-hidden="true" className="h-8 sm:h-12 lg:hidden" />
    </section>
  );
}
