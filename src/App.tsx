import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { salonConfig } from "./config/salonConfig";
import { InquiryProvider } from "./context/InquiryContext";
import { About } from "./components/About";
import { BridalFeature } from "./components/BridalFeature";
import { Brands } from "./components/Brands";
import { Contact } from "./components/Contact";
import { FloatingActions } from "./components/FloatingActions";
import { Footer } from "./components/Footer";
import { Gallery } from "./components/Gallery";
import { Hero } from "./components/Hero";
import { InquiryForm } from "./components/InquiryForm";
import { InstagramSection } from "./components/InstagramSection";
import { Navbar } from "./components/Navbar";
import { Reviews } from "./components/Reviews";
import { Seo } from "./components/Seo";
import { Services } from "./components/Services";
import { ServicesPreview } from "./components/ServicesPreview";

/** Pushes the configured brand palette into the Tailwind theme variables. */
function useBrandColors() {
  useEffect(() => {
    const c = salonConfig.brandColors;
    const root = document.documentElement.style;
    root.setProperty("--color-espresso", c.espresso);
    root.setProperty("--color-ivory", c.ivory);
    root.setProperty("--color-gold", c.gold);
    root.setProperty("--color-gold-deep", c.goldDeep);
    root.setProperty("--color-nude", c.nude);
    root.setProperty("--color-taupe", c.taupe);
    root.setProperty("--color-taupe-dark", c.taupeDark);
  }, []);
}

export default function App() {
  useBrandColors();
  const { sections } = salonConfig;

  return (
    <MotionConfig reducedMotion="user">
      <InquiryProvider>
        <Seo />
        <a
          href="#appointment"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-gold focus:px-4 focus:py-2 focus:text-espresso"
        >
          Skip to appointment inquiry
        </a>
        <Navbar />
        <main>
          <Hero />
          <ServicesPreview />
          <About />
          <Services />
          {sections.bridalFeature && <BridalFeature />}
          {sections.brands && <Brands />}
          {sections.gallery && <Gallery />}
          {sections.reviews && <Reviews />}
          <InquiryForm />
          <Contact />
          {sections.instagram && <InstagramSection />}
        </main>
        <Footer />
        <FloatingActions />
      </InquiryProvider>
    </MotionConfig>
  );
}
