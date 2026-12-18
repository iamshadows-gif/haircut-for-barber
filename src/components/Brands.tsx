import { salonConfig } from "../config/salonConfig";
import { Img } from "./ui/Img";
import { Reveal } from "./ui/Reveal";

/** Typographic brand line-up. Logos are only rendered if explicitly configured. */
export function Brands() {
  const { brands: copy } = salonConfig.content;

  return (
    <section aria-labelledby="brands-heading" className="bg-ivory px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[88rem] text-center">
        <Reveal y={12}>
          <p className="mb-4 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold-deep">{copy.eyebrow}</p>
          <h2 id="brands-heading" className="font-serif text-2xl font-light italic text-taupe-dark sm:text-3xl">
            {copy.heading}
          </h2>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-5xl grid-cols-2 border-y border-espresso/15 lg:grid-cols-4">
          {salonConfig.brands.map((brand, i) => (
            <li
              key={brand.name}
              className={`flex items-center justify-center px-4 py-10 sm:py-14 ${
                i % 2 === 1 ? "border-l border-espresso/15" : ""
              } ${i >= 2 ? "border-t border-espresso/15 lg:border-t-0" : ""} ${i > 0 ? "lg:border-l lg:border-espresso/15" : ""}`}
            >
              <Reveal delay={i * 0.08} y={10}>
                {brand.logo ? (
                  <Img src={brand.logo} alt={brand.name} className="h-8 w-auto opacity-70 grayscale" />
                ) : (
                  <span className="font-serif text-3xl font-normal tracking-[0.08em] text-taupe transition-colors duration-500 hover:text-espresso sm:text-4xl lg:text-[2.4rem]">
                    {brand.name}
                  </span>
                )}
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-2xl text-xs leading-relaxed text-taupe-dark">{copy.disclaimer}</p>
      </div>
    </section>
  );
}
