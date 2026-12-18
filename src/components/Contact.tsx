import { Clock, MapPin, Phone } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID } from "../context/InquiryContext";
import { scrollToSection } from "../utils/scroll";
import { getContactRoute, getDirectionsUrl, getGeneralChatUrl, getTelHref, getValidEmbedUrl } from "../utils/whatsapp";
import { Button } from "./ui/Button";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { InstagramIcon, WhatsAppIcon } from "./ui/icons";

export function Contact() {
  const { contact: copy } = salonConfig.content;
  const { address, hours, contact, social, name } = salonConfig;
  const route = getContactRoute();
  const tel = getTelHref();
  const chat = getGeneralChatUrl();
  const directions = getDirectionsUrl();
  const embed = getValidEmbedUrl();
  const phones = [contact.primaryPhone, contact.secondaryPhone];

  return (
    <section id="contact" aria-labelledby="contact-heading" className="bg-ivory px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[88rem] gap-16 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-heading" eyebrow={copy.eyebrow} lines={[copy.heading]} />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-[1.8] text-taupe-dark">{copy.intro}</p>

            <address className="mt-10 space-y-8 border-t border-espresso/15 pt-8 not-italic">
              <div className="flex gap-5">
                <MapPin size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="font-serif text-2xl text-espresso">{name}</p>
                  <p className="mt-2 leading-relaxed text-taupe-dark">
                    {address.displayLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Clock size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-deep">
                    {hours.daysLabel}
                  </p>
                  <p className="mt-1 font-serif text-2xl text-espresso">{hours.display}</p>
                </div>
              </div>

              <div className="flex gap-5">
                <Phone size={20} strokeWidth={1.4} className="mt-1 shrink-0 text-gold-deep" aria-hidden="true" />
                <div>
                  <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-gold-deep">
                    Booking Numbers
                  </p>
                  <ul className="mt-1 space-y-1 font-serif text-2xl text-espresso">
                    {phones.map((p) => (
                      <li key={p.digits}>
                        {route.mode === "live" ? (
                          <a href={`tel:+${p.digits}`} className="transition-colors hover:text-gold-deep">
                            {p.display}
                          </a>
                        ) : (
                          <span>{p.display}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-5">
                <InstagramIcon className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                <a
                  href={social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-serif text-2xl text-espresso underline decoration-gold decoration-1 underline-offset-8 transition-colors hover:text-gold-deep"
                >
                  {social.instagramHandle}
                </a>
              </div>
            </address>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Button
                variant="outlineDark"
                href={tel}
                disabled={!tel}
                disabledReason="Calling is disabled in demo mode until a testing number is configured"
                icon={<Phone size={16} strokeWidth={1.5} aria-hidden="true" />}
              >
                Call Salon
              </Button>
              <Button
                href={chat}
                external={!!chat}
                onClick={chat ? undefined : () => scrollToSection(INQUIRY_SECTION_ID)}
                icon={<WhatsAppIcon className="h-4 w-4" />}
              >
                Chat on WhatsApp
              </Button>
              <Button
                variant="outlineDark"
                href={directions}
                external
                icon={<MapPin size={16} strokeWidth={1.5} aria-hidden="true" />}
              >
                Get Directions
              </Button>
            </div>
            {route.mode === "preview" && (
              <p className="mt-5 max-w-md text-xs leading-relaxed text-taupe-dark">
                Demo mode: calling and direct chat are switched off until a testing number is configured. Use the
                inquiry form above to preview a message.
              </p>
            )}
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" y={36} delay={0.1}>
          {embed ? (
            <div className="h-full min-h-[22rem] border border-espresso/15 bg-nude lg:min-h-[36rem]">
              <iframe
                title={`Map showing the location of ${name}`}
                src={embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full min-h-[22rem] w-full border-0 lg:min-h-[36rem]"
              />
            </div>
          ) : (
            <div className="dark-surface relative flex h-full min-h-[24rem] flex-col items-center justify-center overflow-hidden bg-espresso p-8 text-center text-ivory sm:p-14 lg:min-h-[36rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(var(--color-ivory) 1px, transparent 1px), linear-gradient(90deg, var(--color-ivory) 1px, transparent 1px)",
                  backgroundSize: "56px 56px",
                }}
              />
              <div aria-hidden="true" className="absolute inset-4 border border-gold/40 sm:inset-6" />
              <div className="relative">
                <span className="mx-auto flex h-16 w-16 items-center justify-center border border-gold text-gold">
                  <MapPin size={28} strokeWidth={1.2} aria-hidden="true" />
                </span>
                <p className="mt-8 text-[0.72rem] font-medium uppercase tracking-[0.3em] text-gold">
                  {address.areaLabel}
                </p>
                <p className="mt-4 font-serif text-3xl font-light leading-tight sm:text-4xl">
                  Shakespeare Road,
                  <br />
                  <span className="italic text-gold">opposite Olive Cafe</span>
                </p>
                <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-ivory/75">
                  {address.displayLines.join(" ")}
                </p>
                <div className="mt-9">
                  <Button href={directions} external icon={<MapPin size={16} strokeWidth={1.5} aria-hidden="true" />}>
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
