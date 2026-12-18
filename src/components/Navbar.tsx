import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID } from "../context/InquiryContext";
import { scrollToSection } from "../utils/scroll";
import { Button } from "./ui/Button";
import { EASE } from "./ui/Reveal";
import { Wordmark } from "./Wordmark";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = salonConfig.navigation.filter((item) => !item.requires || salonConfig.sections[item.requires]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and support Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => scrollToSection(id), open ? 80 : 0);
  };

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        solid ? "bg-ivory/98 py-3 shadow-[0_1px_0_0_rgba(33,28,25,0.1)]" : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#home" onClick={go("home")} aria-label={`${salonConfig.name}, back to top`} className="shrink-0">
          <Wordmark tone={solid ? "dark" : "light"} />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {links.map((link) => (
              <li key={link.target}>
                <a
                  href={`#${link.target}`}
                  onClick={go(link.target)}
                  className={`group relative py-2 text-[0.78rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                    solid ? "text-espresso hover:text-gold-deep" : "text-ivory hover:text-gold"
                  }`}
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button
              variant={solid ? "primary" : "outlineLight"}
              href={`#${INQUIRY_SECTION_ID}`}
              onClick={go(INQUIRY_SECTION_ID)}
              className="!px-6 !py-3"
            >
              Book Appointment
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-11 w-11 items-center justify-center lg:hidden ${solid ? "text-espresso" : "text-ivory"}`}
          >
            {open ? <X size={26} strokeWidth={1.4} /> : <Menu size={26} strokeWidth={1.4} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="fixed inset-0 -z-10 overflow-y-auto bg-ivory pt-[4.75rem] lg:hidden"
          >
            <nav aria-label="Mobile" className="flex min-h-full flex-col justify-between gap-10 px-6 pb-10 pt-6">
              <ul>
                {links.map((link, i) => (
                  <motion.li
                    key={link.target}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.06, duration: 0.6, ease: EASE }}
                    className="border-b border-espresso/10"
                  >
                    <a
                      href={`#${link.target}`}
                      onClick={go(link.target)}
                      className="flex items-baseline justify-between py-4 font-serif text-4xl font-light text-espresso"
                    >
                      {link.label}
                      <span className="text-xs tracking-[0.2em] text-gold-deep">0{i + 1}</span>
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-4"
              >
                <Button
                  fullWidth
                  href={`#${INQUIRY_SECTION_ID}`}
                  onClick={go(INQUIRY_SECTION_ID)}
                >
                  Book Appointment
                </Button>
                <p className="text-center text-xs uppercase tracking-[0.2em] text-taupe-dark">
                  {salonConfig.hours.daysLabel} · {salonConfig.hours.display}
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
