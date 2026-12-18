import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID } from "../context/InquiryContext";
import { scrollToSection } from "../utils/scroll";
import { getContactRoute } from "../utils/whatsapp";
import { Wordmark } from "./Wordmark";
import { InstagramIcon } from "./ui/icons";

const headingClass = "mb-6 text-[0.7rem] font-medium uppercase tracking-[0.28em] text-gold";
const linkClass = "text-sm text-ivory/80 transition-colors hover:text-gold";

export function Footer() {
  const { name, address, hours, contact, social, navigation, sections, serviceCategories } = salonConfig;
  const links = navigation.filter((item) => !item.requires || sections[item.requires]);
  const live = getContactRoute().mode === "live";
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <footer className="dark-surface has-mobile-bar bg-espresso text-ivory">
      <div className="mx-auto max-w-[88rem] px-5 pb-10 pt-20 sm:px-8 lg:px-12 lg:pt-28">
        <div className="grid gap-14 border-b border-ivory/15 pb-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/75">
              {salonConfig.content.footer.description}
            </p>
            <a
              href={social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-sm text-ivory/90 transition-colors hover:text-gold"
            >
              <InstagramIcon className="h-5 w-5" />
              {social.instagramHandle}
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className={headingClass}>Explore</h2>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.target}>
                  <a href={`#${l.target}`} onClick={go(l.target)} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`#${INQUIRY_SECTION_ID}`} onClick={go(INQUIRY_SECTION_ID)} className={linkClass}>
                  Book Appointment
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className={headingClass}>Signature Services</h2>
            <ul className="space-y-3">
              {serviceCategories.map((c) => (
                <li key={c.id}>
                  <a href={`#service-${c.id}`} onClick={go(`service-${c.id}`)} className={linkClass}>
                    {c.previewTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className={headingClass}>Visit &amp; Contact</h2>
            <address className="space-y-5 text-sm not-italic leading-relaxed text-ivory/80">
              <p>
                {address.displayLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <p>
                <span className="block text-ivory">{hours.daysLabel}</span>
                {hours.display}
              </p>
              <p>
                {[contact.primaryPhone, contact.secondaryPhone].map((p) =>
                  live ? (
                    <a key={p.digits} href={`tel:+${p.digits}`} className="block transition-colors hover:text-gold">
                      {p.display}
                    </a>
                  ) : (
                    <span key={p.digits} className="block">
                      {p.display}
                    </span>
                  ),
                )}
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs leading-relaxed text-ivory/65 sm:flex-row sm:items-start sm:justify-between">
          <p>
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="max-w-xl sm:text-right">{salonConfig.illustrativeNotice}</p>
        </div>
      </div>
    </footer>
  );
}
