import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { scrollToSection } from "../utils/scroll";

interface InquiryContextValue {
  /** Currently selected service value ("category:x" | "service:y" | "") */
  service: string;
  setService: (value: string) => void;
  /** Preselects a service and scrolls to the inquiry form */
  requestService: (value: string) => void;
  /** Increments each time a CTA requests the form, so the form can react (focus / highlight) */
  nonce: number;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export const INQUIRY_SECTION_ID = "appointment";

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [service, setService] = useState("");
  const [nonce, setNonce] = useState(0);

  const requestService = useCallback((value: string) => {
    setService(value);
    setNonce((n) => n + 1);
    scrollToSection(INQUIRY_SECTION_ID);
  }, []);

  const value = useMemo(
    () => ({ service, setService, requestService, nonce }),
    [service, requestService, nonce],
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
