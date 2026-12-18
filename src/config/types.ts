export interface ImageAsset {
  src: string;
  alt: string;
}

export interface PhoneNumber {
  label: string;
  /** Human readable, e.g. "+91 85330 39900" */
  display: string;
  /** Digits only including country code, e.g. "918533039900" */
  digits: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  /** Optional. Leave undefined to show the "Enquire for Pricing" fallback. */
  price?: string;
}

export type SectionTheme = "ivory" | "nude" | "espresso";

export interface ServiceCategory {
  id: string;
  /** Full title used in the detailed services section and dropdown */
  title: string;
  /** Title used in the preview strip below the hero */
  previewTitle: string;
  eyebrow: string;
  description: string;
  previewImage: ImageAsset;
  image: ImageAsset;
  accentImage: ImageAsset;
  theme: SectionTheme;
  imageSide: "left" | "right";
  products?: { label: string; items: string[] };
  services: ServiceItem[];
  ctaLabel: string;
  /** Label of the "general enquiry" option in the form dropdown */
  inquiryLabel: string;
}

export type GalleryCategoryId = string;

export interface GalleryImage extends ImageAsset {
  category: GalleryCategoryId;
  width: number;
  height: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
}

export interface Brand {
  name: string;
  /** Optional monochrome logo. Only add if you hold authorisation to use it. */
  logo?: string;
}

export type SectionKey = "bridalFeature" | "brands" | "gallery" | "reviews" | "instagram";

export interface NavItem {
  label: string;
  /** DOM id of the target section */
  target: string;
  /** If set, the link is hidden when this section is disabled */
  requires?: SectionKey;
}

export interface BusinessHours {
  daysLabel: string;
  /** 24h "HH:MM" */
  open: string;
  /** 24h "HH:MM" */
  close: string;
  display: string;
  slotMinutes: number;
  /** 0 = Sunday ... 6 = Saturday. Dates on these weekdays are rejected by the form. */
  closedWeekdays: number[];
}

export interface SalonConfig {
  name: string;
  tagline: string;
  description: string;
  wordmark: { primary: string; secondary: string };
  /** Optional image logo. Leave src empty to use the text wordmark. */
  logo: { src: string; alt: string };
  brandColors: {
    espresso: string;
    ivory: string;
    gold: string;
    goldDeep: string;
    nude: string;
    taupe: string;
    taupeDark: string;
  };

  demoMode: boolean;
  contact: {
    primaryPhone: PhoneNumber;
    secondaryPhone: PhoneNumber;
    /** Digits only, with country code. Used when demoMode is false. */
    productionWhatsapp: string;
    /** Digits only, with country code. Used when demoMode is true. Leave empty for message preview only. */
    testingWhatsapp: string;
  };

  address: {
    displayLines: string[];
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    areaLabel: string;
  };
  hours: BusinessHours;
  social: { instagramHandle: string; instagramUrl: string };
  maps: {
    /** Exact Google Maps listing URL. Leave empty to auto-generate a search link. */
    url: string;
    /** "https://www.google.com/maps/embed?pb=..." Leave empty to show the location card. */
    embedUrl: string;
  };

  seo: {
    title: string;
    description: string;
    /** Public site URL without trailing slash, e.g. "https://junyali.example". Optional. */
    siteUrl: string;
    ogImage: string;
    favicon: string;
    locale: string;
  };

  sections: Record<SectionKey, boolean>;
  navigation: NavItem[];
  illustrativeNotice: string;

  content: {
    hero: {
      image: ImageAsset;
      headlineLines: string[];
      supportingText: string;
      primaryCta: string;
      secondaryCta: string;
      locationLabel: string;
    };
    servicesPreview: { eyebrow: string; heading: string; linkLabel: string };
    about: {
      eyebrow: string;
      headlineLines: string[];
      description: string;
      localNote: string;
      highlights: string[];
      cta: string;
      imagePrimary: ImageAsset;
      imageSecondary: ImageAsset;
    };
    services: {
      eyebrow: string;
      heading: string;
      intro: string;
      priceFallback: string;
      disclaimer: string;
      selectHint: string;
    };
    bridalFeature: {
      eyebrow: string;
      heading: string;
      text: string;
      highlights: string[];
      cta: string;
      image: ImageAsset;
      /** Category id preselected in the inquiry form */
      categoryId: string;
    };
    brands: { eyebrow: string; heading: string; disclaimer: string };
    gallery: {
      eyebrow: string;
      heading: string;
      isIllustrative: boolean;
      notice: string;
    };
    reviews: { eyebrow: string; heading: string; sourceNote: string };
    inquiry: {
      eyebrow: string;
      heading: string;
      intro: string;
      assurances: string[];
      submitLabel: string;
      successMessage: string;
      demoPreviewMessage: string;
    };
    contact: { eyebrow: string; heading: string; intro: string };
    instagram: { eyebrow: string; heading: string; text: string; buttonLabel: string };
    footer: { description: string };
  };

  serviceCategories: ServiceCategory[];
  brands: Brand[];
  galleryFilters: { id: string; label: string }[];
  gallery: GalleryImage[];
  testimonials: Testimonial[];
  instagramStrip: ImageAsset[];
}
