import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID } from "../context/InquiryContext";
import { scrollToSection } from "../utils/scroll";
import { getGeneralChatUrl, getTelHref } from "../utils/whatsapp";
import { WhatsAppIcon } from "./ui/icons";

/**
 * Desktop: one floating WhatsApp button.
 * Mobile: fixed bottom action bar (Call Salon / Book Appointment). The footer reserves matching space.
 */
export function FloatingActions() {
  const chat = getGeneralChatUrl();
  const tel = getTelHref();
  const toForm = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToSection(INQUIRY_SECTION_ID);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="fixed bottom-7 right-7 z-40 hidden md:block"
      >
        <a
          href={chat ?? `#${INQUIRY_SECTION_ID}`}
          onClick={chat ? undefined : toForm}
          {...(chat ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={chat ? `Chat with ${salonConfig.name} on WhatsApp` : "Start an appointment inquiry"}
          className="flex h-14 w-14 items-center justify-center bg-gold text-espresso shadow-[0_10px_30px_-8px_rgba(33,28,25,0.55)] ring-1 ring-espresso/20 transition-transform duration-500 hover:-translate-y-1 hover:bg-ivory"
        >
          <WhatsAppIcon className="h-7 w-7" />
        </a>
      </motion.div>

      <div className="dark-surface fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-gold/40 bg-espresso pb-[env(safe-area-inset-bottom)] md:hidden">
        {tel ? (
          <a
            href={tel}
            className="flex h-14 items-center justify-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ivory"
          >
            <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
            Call Salon
          </a>
        ) : (
          <span
            aria-disabled="true"
            title="Calling is disabled in demo mode"
            className="flex h-14 items-center justify-center gap-2 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ivory/50"
          >
            <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
            Call Salon
          </span>
        )}
        <a
          href={`#${INQUIRY_SECTION_ID}`}
          onClick={toForm}
          className="flex h-14 items-center justify-center bg-gold text-[0.78rem] font-medium uppercase tracking-[0.16em] text-espresso"
        >
          Book Appointment
        </a>
      </div>
    </>
  );
}
