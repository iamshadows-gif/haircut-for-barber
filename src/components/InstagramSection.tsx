import { salonConfig } from "../config/salonConfig";
import { Button } from "./ui/Button";
import { Img } from "./ui/Img";
import { Reveal } from "./ui/Reveal";
import { InstagramIcon } from "./ui/icons";

/** Compact photography strip linking to the Instagram profile. Not a live feed. */
export function InstagramSection() {
  const { instagram: copy } = salonConfig.content;
  const { social, instagramStrip } = salonConfig;

  return (
    <section aria-labelledby="instagram-heading" className="bg-nude px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[88rem]">
        <Reveal className="text-center">
          <p className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold-deep">{copy.eyebrow}</p>
          <h2 id="instagram-heading" className="font-serif text-4xl font-light leading-tight sm:text-5xl">
            {copy.heading}
          </h2>
          <p className="mt-4 text-taupe-dark">
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-espresso underline decoration-gold decoration-1 underline-offset-4 transition-colors hover:text-gold-deep"
            >
              {social.instagramHandle}
            </a>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            {copy.text}
          </p>
        </Reveal>

        <ul className="mt-12 grid grid-cols-3 gap-1.5 sm:gap-2 md:grid-cols-6">
          {instagramStrip.map((img, i) => (
            <li key={img.src}>
              <Reveal delay={i * 0.06} y={16}>
                <a
                  href={social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${social.instagramHandle} on Instagram`}
                  className="group relative block aspect-square overflow-hidden bg-ivory"
                >
                  <Img
                    src={img.src}
                    alt={img.alt}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center bg-espresso/45 text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <InstagramIcon className="h-7 w-7" />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-12 flex justify-center">
          <Button href={social.instagramUrl} external icon={<InstagramIcon className="h-4 w-4" />}>
            {copy.buttonLabel}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
