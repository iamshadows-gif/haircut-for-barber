import { salonConfig } from "../config/salonConfig";

/**
 * Contact routing.
 *  - live    : demoMode off, salon's real numbers are used
 *  - test    : demoMode on and a testing number is configured
 *  - preview : demoMode on, no testing number. Nothing is ever sent; only a message preview is shown.
 */
export type ContactMode = "live" | "test" | "preview";

export interface ContactRoute {
  mode: ContactMode;
  /** Digits-only WhatsApp number, or null when nothing may be opened */
  whatsappNumber: string | null;
  /** Digits-only number used for tel: links, or null when calling is disabled */
  phoneNumber: string | null;
}

const digitsOnly = (value: string) => value.replace(/\D/g, "");

export function getContactRoute(): ContactRoute {
  const { contact, demoMode } = salonConfig;

  if (!demoMode) {
    return {
      mode: "live",
      whatsappNumber: digitsOnly(contact.productionWhatsapp) || null,
      phoneNumber: digitsOnly(contact.primaryPhone.digits) || null,
    };
  }

  const testNumber = digitsOnly(contact.testingWhatsapp);
  if (testNumber) {
    return { mode: "test", whatsappNumber: testNumber, phoneNumber: testNumber };
  }
  return { mode: "preview", whatsappNumber: null, phoneNumber: null };
}

export function buildWhatsAppUrl(number: string, message: string): string {
  return `https://wa.me/${digitsOnly(number)}?text=${encodeURIComponent(message)}`;
}

/** Link for generic "Chat on WhatsApp" buttons. Null when no number may be used (demo preview). */
export function getGeneralChatUrl(): string | null {
  const { whatsappNumber } = getContactRoute();
  if (!whatsappNumber) return null;
  return buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${salonConfig.name}!\nI would like to enquire about your services.`,
  );
}

export function getTelHref(): string | null {
  const { phoneNumber } = getContactRoute();
  return phoneNumber ? `tel:+${phoneNumber}` : null;
}

export function getDirectionsUrl(): string {
  const { maps, name, address } = salonConfig;
  if (maps.url.trim()) return maps.url.trim();
  const query = `${name}, ${address.displayLines.join(" ")}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Returns the embed URL only when it looks like a valid Google Maps embed link. */
export function getValidEmbedUrl(): string | null {
  const url = salonConfig.maps.embedUrl.trim();
  return /^https:\/\/www\.google\.com\/maps\/embed\?/.test(url) ? url : null;
}

// ── Inquiry message ──────────────────────────────────────────────────────────

export interface InquiryData {
  name: string;
  service: string;
  date: string; // YYYY-MM-DD or ""
  time: string; // "10:30 AM" or ""
  message: string;
}

function parseISODate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDisplayDate(value: string): string {
  const date = parseISODate(value);
  if (!date) return "";
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function buildInquiryMessage(data: InquiryData): string {
  const lines = [
    `Hello ${salonConfig.name}!`,
    "I would like to enquire about an appointment.",
    "",
    `Name: ${data.name.trim()}`,
    `Service: ${data.service}`,
    `Preferred Date: ${formatDisplayDate(data.date) || "Not specified"}`,
    `Preferred Time: ${data.time || "Not specified"}`,
    `Additional Message: ${data.message.trim() || "None"}`,
    "",
    "Please let me know your availability and pricing.",
    "Thank you!",
  ];
  return lines.join("\n");
}

// ── Dates & time slots ───────────────────────────────────────────────────────

const pad = (n: number) => String(n).padStart(2, "0");

export function todayISO(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function isPastDate(value: string): boolean {
  return value < todayISO();
}

export function isClosedDay(value: string): boolean {
  const date = parseISODate(value);
  return !!date && salonConfig.hours.closedWeekdays.includes(date.getDay());
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

function formatSlot(totalMinutes: number): string {
  const h24 = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${pad(m)} ${suffix}`;
}

/**
 * Preferred-time options within business hours. The last option starts one slot before closing.
 * These are preferences only; availability is always confirmed by the salon.
 */
export function getTimeSlots(selectedDate?: string): string[] {
  const { open, close, slotMinutes } = salonConfig.hours;
  const start = toMinutes(open);
  const end = toMinutes(close);
  const isToday = selectedDate === todayISO();
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const slots: string[] = [];
  for (let t = start; t + slotMinutes <= end; t += slotMinutes) {
    if (isToday && t <= nowMinutes) continue;
    slots.push(formatSlot(t));
  }
  return slots;
}
