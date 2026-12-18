import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, ShieldCheck } from "lucide-react";
import { salonConfig } from "../config/salonConfig";
import { INQUIRY_SECTION_ID, useInquiry } from "../context/InquiryContext";
import { getServiceLabel, getServiceOptionGroups } from "../utils/services";
import {
  buildInquiryMessage,
  buildWhatsAppUrl,
  getContactRoute,
  getTimeSlots,
  isClosedDay,
  isPastDate,
  todayISO,
  type ContactMode,
} from "../utils/whatsapp";
import { Button } from "./ui/Button";
import { EASE, Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import { WhatsAppIcon } from "./ui/icons";

interface Errors {
  name?: string;
  service?: string;
  date?: string;
}

interface Result {
  mode: ContactMode;
  message: string;
  url: string | null;
}

const fieldBase =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-base text-espresso placeholder:text-taupe-dark/70 transition-colors focus:outline-none focus:ring-0";
const fieldBorder = (invalid: boolean) =>
  invalid ? "border-b-red-800" : "border-b-espresso/35 focus:border-b-gold-deep";
const labelClass = "mb-1 block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-taupe-dark";

export function InquiryForm() {
  const { inquiry: copy } = salonConfig.content;
  const { service, setService, nonce } = useInquiry();
  const groups = useMemo(() => getServiceOptionGroups(), []);

  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Result | null>(null);
  const [flash, setFlash] = useState(false);

  const serviceRef = useRef<HTMLSelectElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const slots = useMemo(() => getTimeSlots(date), [date]);
  const timeValue = slots.includes(time) ? time : "";
  const route = getContactRoute();

  // When a CTA preselects a service: reveal the form, highlight the field, move focus
  useEffect(() => {
    if (nonce === 0) return;
    setResult(null);
    setErrors((e) => ({ ...e, service: undefined }));
    setFlash(true);
    const focusTimer = window.setTimeout(() => serviceRef.current?.focus({ preventScroll: true }), 900);
    const flashTimer = window.setTimeout(() => setFlash(false), 2200);
    return () => {
      window.clearTimeout(focusTimer);
      window.clearTimeout(flashTimer);
    };
  }, [nonce]);

  useEffect(() => {
    if (result) resultRef.current?.focus({ preventScroll: false });
  }, [result]);

  const validate = (): Errors => {
    const next: Errors = {};
    if (!name.trim()) next.name = "Please enter your full name.";
    if (!service) next.service = "Please select a service.";
    if (date) {
      if (isPastDate(date)) next.date = "Please choose today or a future date.";
      else if (isClosedDay(date)) next.date = "The salon is closed on this day. Please choose another date.";
    }
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      const first = (["name", "service", "date"] as const).find((k) => found[k]);
      if (first) document.getElementById(`inquiry-${first}`)?.focus();
      return;
    }

    const text = buildInquiryMessage({
      name,
      service: getServiceLabel(service),
      date,
      time: timeValue,
      message,
    });

    if (route.whatsappNumber) {
      const url = buildWhatsAppUrl(route.whatsappNumber, text);
      window.open(url, "_blank", "noopener,noreferrer");
      setResult({ mode: route.mode, message: text, url });
    } else {
      setResult({ mode: "preview", message: text, url: null });
    }
  };

  const showPreview = result && result.mode !== "live";

  return (
    <section
      id={INQUIRY_SECTION_ID}
      aria-labelledby="inquiry-heading"
      className="bg-ivory px-5 py-24 sm:px-8 lg:px-12 lg:py-36"
    >
      <div className="mx-auto grid max-w-[88rem] gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading
            id="inquiry-heading"
            eyebrow={copy.eyebrow}
            lines={[copy.heading]}
            size="lg"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md text-base leading-[1.8] text-taupe-dark">{copy.intro}</p>
            <ul className="mt-10 space-y-4 border-t border-espresso/15 pt-8">
              {copy.assurances.map((item) => (
                <li key={item} className="flex items-start gap-4 text-sm leading-relaxed text-espresso">
                  <Check size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-taupe-dark">
              {salonConfig.content.hero.locationLabel} · {salonConfig.hours.daysLabel}, {salonConfig.hours.display}
            </p>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7" y={36}>
          <div className="border border-espresso/15 bg-nude/50 p-6 sm:p-10 lg:p-12">
            <AnimatePresence mode="wait" initial={false}>
              {result ? (
                <motion.div
                  key="result"
                  ref={resultRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="focus:outline-none"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center border border-gold-deep text-gold-deep">
                    <WhatsAppIcon className="h-6 w-6" />
                  </div>

                  {result.mode === "preview" ? (
                    <>
                      <h3 className="font-serif text-3xl font-light">Demo preview</h3>
                      <p className="mt-4 text-base leading-relaxed text-taupe-dark">{copy.demoPreviewMessage}</p>
                    </>
                  ) : (
                    <>
                      <h3 className="font-serif text-3xl font-light">Inquiry ready</h3>
                      <p className="mt-4 text-base leading-relaxed text-espresso">{copy.successMessage}</p>
                    </>
                  )}

                  {showPreview && (
                    <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gold-deep">
                      {result.mode === "test"
                        ? "Demo mode · opened with the testing number"
                        : "Demo mode · no message was sent"}
                    </p>
                  )}

                  {result.mode !== "live" && (
                    <pre className="mt-6 whitespace-pre-wrap border-l-2 border-gold bg-ivory/70 p-5 font-sans text-sm leading-relaxed text-espresso">
                      {result.message}
                    </pre>
                  )}

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                    {result.url && (
                      <Button href={result.url} external icon={<WhatsAppIcon className="h-4 w-4" />}>
                        Open WhatsApp
                      </Button>
                    )}
                    <Button variant="outlineDark" onClick={() => setResult(null)}>
                      Edit Inquiry
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-8"
                >
                  <div>
                    <label htmlFor="inquiry-name" className={labelClass}>
                      Full Name <span aria-hidden="true">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                      }}
                      placeholder="Your name"
                      maxLength={80}
                      className={`${fieldBase} ${fieldBorder(!!errors.name)}`}
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" role="alert" className="mt-2 text-sm text-red-800">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-service" className={labelClass}>
                      Select Service <span aria-hidden="true">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <div
                      className={`relative transition-shadow duration-700 ${flash ? "shadow-[0_0_0_2px_var(--color-gold)]" : ""}`}
                    >
                      <select
                        ref={serviceRef}
                        id="inquiry-service"
                        name="service"
                        required
                        aria-required="true"
                        aria-invalid={!!errors.service}
                        aria-describedby={errors.service ? "inquiry-service-error" : "inquiry-service-status"}
                        value={service}
                        onChange={(e) => {
                          setService(e.target.value);
                          if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                        }}
                        className={`${fieldBase} ${fieldBorder(!!errors.service)} appearance-none pr-8`}
                      >
                        <option value="">Choose a service</option>
                        {groups.map((group) => (
                          <optgroup key={group.category.id} label={group.category.title}>
                            {group.options.map((o) => (
                              <option key={o.value} value={o.value}>
                                {o.label}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      <ChevronDown
                        size={18}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-taupe-dark"
                      />
                    </div>
                    <p id="inquiry-service-status" className="sr-only" aria-live="polite">
                      {service ? `Selected service: ${getServiceLabel(service)}` : ""}
                    </p>
                    {errors.service && (
                      <p id="inquiry-service-error" role="alert" className="mt-2 text-sm text-red-800">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inquiry-date" className={labelClass}>
                        Preferred Date <span className="normal-case tracking-normal">(optional)</span>
                      </label>
                      <input
                        id="inquiry-date"
                        type="date"
                        name="date"
                        min={todayISO()}
                        value={date}
                        aria-invalid={!!errors.date}
                        aria-describedby={errors.date ? "inquiry-date-error" : undefined}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((p) => ({ ...p, date: undefined }));
                        }}
                        className={`${fieldBase} ${fieldBorder(!!errors.date)}`}
                      />
                      {errors.date && (
                        <p id="inquiry-date-error" role="alert" className="mt-2 text-sm text-red-800">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="inquiry-time" className={labelClass}>
                        Preferred Time <span className="normal-case tracking-normal">(optional)</span>
                      </label>
                      <div className="relative">
                        <select
                          id="inquiry-time"
                          name="time"
                          value={timeValue}
                          onChange={(e) => setTime(e.target.value)}
                          aria-describedby="inquiry-time-hint"
                          className={`${fieldBase} ${fieldBorder(false)} appearance-none pr-8`}
                        >
                          <option value="">No preference</option>
                          {slots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-taupe-dark"
                        />
                      </div>
                      <p id="inquiry-time-hint" className="mt-2 text-xs text-taupe-dark">
                        {salonConfig.hours.daysLabel}, {salonConfig.hours.display}. Preferences only; the salon will
                        confirm availability.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="inquiry-message" className={labelClass}>
                      Additional Message <span className="normal-case tracking-normal">(optional)</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={3}
                      maxLength={500}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your occasion, hair length or anything we should know"
                      className={`${fieldBase} ${fieldBorder(false)} resize-none`}
                    />
                  </div>

                  <div className="space-y-4 pt-2">
                    <Button
                      type="submit"
                      fullWidth
                      className="sm:w-auto"
                      icon={<WhatsAppIcon className="h-4 w-4" />}
                    >
                      {copy.submitLabel}
                    </Button>
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-taupe-dark">
                      <ShieldCheck size={14} strokeWidth={1.5} className="mt-0.5 shrink-0" aria-hidden="true" />
                      {salonConfig.demoMode
                        ? route.mode === "test"
                          ? "Demo mode: inquiries open WhatsApp with the testing number, never the salon's."
                          : "Demo mode: inquiries are not sent to the salon. You will see a message preview instead."
                        : "Your details are only used to prepare this WhatsApp message and are not stored."}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
