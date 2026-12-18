/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SALON MASTER CONFIGURATION
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything business-specific lives in this file. To launch the template for a
 *  different salon: edit the values below, replace the files in /public/images
 *  (keeping the paths used here, or updating the paths), and update the static
 *  fallback tags in index.html.
 *
 *  GOING LIVE CHECKLIST
 *   1. Set `demoMode` to false (inquiries then go to the production WhatsApp number).
 *   2. Paste the exact Google Maps listing link into `maps.url`
 *      and (optionally) the "Embed a map" URL into `maps.embedUrl`.
 *   3. Replace the illustrative photography with the salon's own photos
 *      and set `content.gallery.isIllustrative` to false.
 *   4. Set `seo.siteUrl` to the public website address.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import type { SalonConfig } from "./types";

export const salonConfig: SalonConfig = {
  // ── Identity ───────────────────────────────────────────────────────────────
  name: "Junyali Smart Unisex Salon",
  tagline: "Hair Treatments, Bridal Makeup & Nail Extensions in Garhi Cantt",
  description:
    "Junyali Smart Unisex Salon in Garhi Cantt, Dehradun, offers hair treatments, bridal and party makeup, nail extensions, beauty services and men's grooming.",
  wordmark: { primary: "Junyali", secondary: "Smart Unisex Salon" },
  /** Set `src` to e.g. "/images/logo.webp" to replace the text wordmark with an image logo. */
  logo: { src: "", alt: "Junyali Smart Unisex Salon logo" },

  brandColors: {
    espresso: "#211C19",
    ivory: "#FAF7F2",
    gold: "#C5A47E",
    goldDeep: "#8A6A43",
    nude: "#E8DCD1",
    taupe: "#80746B",
    taupeDark: "#62574F",
  },

  // ── Contact & WhatsApp routing ─────────────────────────────────────────────
  /**
   * demoMode = true  → inquiries are NEVER sent to the salon. They go to
   *                    `testingWhatsapp` if provided, otherwise only a message
   *                    preview is shown. Call links stay disabled without a test number.
   * demoMode = false → the salon's real numbers are used.
   */
  demoMode: true,
  contact: {
    primaryPhone: { label: "Primary Booking Number", display: "+91 85330 39900", digits: "918533039900" },
    secondaryPhone: { label: "Secondary Booking Number", display: "+91 97609 13333", digits: "919760913333" },
    productionWhatsapp: "918533039900",
    /** Your own number for testing, digits only with country code, e.g. "919XXXXXXXXX". */
    testingWhatsapp: "",
  },

  address: {
    displayLines: [
      "CSD Canteen, Subarea,",
      "Opposite Olive Cafe,",
      "Shakespeare Road, Garhi Cantt,",
      "Dehradun, Uttarakhand 248003",
    ],
    street: "CSD Canteen, Subarea, Opposite Olive Cafe, Shakespeare Road, Garhi Cantt",
    locality: "Garhi Cantt",
    city: "Dehradun",
    region: "Uttarakhand",
    postalCode: "248003",
    country: "IN",
    areaLabel: "Garhi Cantt, Dehradun",
  },

  hours: {
    daysLabel: "Open Daily",
    open: "10:00",
    close: "19:30",
    display: "10:00 AM – 7:30 PM",
    slotMinutes: 30,
    closedWeekdays: [],
  },

  social: {
    instagramHandle: "@junyalisalon2025",
    instagramUrl: "https://www.instagram.com/junyalisalon2025/",
  },

  maps: {
    // Until the exact listing URL is provided, a Google Maps search link is generated automatically.
    url: "",
    embedUrl: "",
  },

  // ── SEO ────────────────────────────────────────────────────────────────────
  seo: {
    title: "Junyali Smart Unisex Salon | Hair Treatments, Bridal Makeup & Nail Extensions in Dehradun",
    description:
      "Discover hair Botox, Nanoplastia, Keratin treatments, bridal makeup, nail extensions and men's grooming at Junyali Smart Unisex Salon in Garhi Cantt, Dehradun. Enquire via WhatsApp.",
    siteUrl: "",
    ogImage: "/images/og-image.jpg",
    favicon: "/favicon.svg",
    locale: "en_IN",
  },

  // ── Section visibility ─────────────────────────────────────────────────────
  sections: {
    bridalFeature: true,
    brands: true,
    gallery: true,
    reviews: true,
    instagram: true,
  },

  navigation: [
    { label: "Home", target: "home" },
    { label: "About", target: "about" },
    { label: "Services", target: "services" },
    { label: "Gallery", target: "gallery", requires: "gallery" },
    { label: "Reviews", target: "reviews", requires: "reviews" },
    { label: "Contact", target: "contact" },
  ],

  illustrativeNotice:
    "Photography on this website is illustrative beauty imagery and does not depict the salon, its team or its clients.",

  // ── Page copy ──────────────────────────────────────────────────────────────
  content: {
    hero: {
      image: {
        src: "/images/hero.webp",
        alt: "A stylist smoothing long copper-red hair with a flat iron, illustrative beauty photography",
      },
      headlineLines: ["Beauty, Refined.", "Confidence, Renewed."],
      supportingText:
        "Discover personalized hair treatments, bridal artistry and premium beauty services in the heart of Garhi Cantt, Dehradun.",
      primaryCta: "Book Appointment",
      secondaryCta: "Explore Our Services",
      locationLabel: "Garhi Cantt, Dehradun",
    },

    servicesPreview: {
      eyebrow: "Signature Services",
      heading: "Four ways to feel your best",
      linkLabel: "Explore",
    },

    about: {
      eyebrow: "About the Salon",
      headlineLines: ["Your Style.", "Your Confidence.", "Your Junyali."],
      description:
        "Junyali Smart Unisex Salon brings hair care, beauty, makeup and grooming together in one welcoming space. From advanced hair treatments and bridal looks to everyday grooming and nail care, discover services tailored to your personal style.",
      localNote:
        "Find us on Shakespeare Road in Garhi Cantt, Dehradun, opposite Olive Cafe.",
      highlights: [
        "Personalized beauty and grooming",
        "Hair treatment and styling services",
        "Bridal and occasion makeup",
        "A welcoming unisex salon experience",
      ],
      cta: "Discover Our Services",
      imagePrimary: {
        src: "/images/about-1.webp",
        alt: "A stylist styling a client's hair in front of a salon mirror, illustrative beauty photography",
      },
      imageSecondary: {
        src: "/images/about-2.webp",
        alt: "Close profile of a woman having her hair straightened and combed, illustrative beauty photography",
      },
    },

    services: {
      eyebrow: "Our Services",
      heading: "Discover Your Signature Look",
      intro:
        "Choose a service to start your appointment inquiry. We will reply on WhatsApp with availability and pricing.",
      priceFallback: "Enquire for Pricing",
      disclaimer:
        "Suitability, duration and outcomes vary from person to person. Please enquire to discuss which service is right for you.",
      selectHint: "Select this service",
    },

    bridalFeature: {
      eyebrow: "Bridal & Occasion Makeup",
      heading: "Beautiful Moments Deserve Beautiful Beginnings.",
      text: "From intimate celebrations to your wedding day, discover makeup looks designed around your occasion and personal style.",
      highlights: ["HD Bridal Makeup", "Reception Looks", "Party Makeovers"],
      cta: "Enquire About Bridal Availability",
      image: {
        src: "/images/bridal-feature.webp",
        alt: "An Indian bride in a red veil and traditional gold jewellery, illustrative bridal photography",
      },
      categoryId: "bridal",
    },

    brands: {
      eyebrow: "Product Brands",
      heading: "Brands featured across our services",
      disclaimer:
        "Brand names belong to their respective owners and are shown for information only. Junyali Smart Unisex Salon does not claim any official partnership, certification or endorsement.",
    },

    gallery: {
      eyebrow: "Gallery",
      heading: "Beauty in Every Detail",
      isIllustrative: true,
      notice:
        "Illustrative beauty inspiration. These photographs are not actual client results; the salon's own work will be added here.",
    },

    reviews: {
      eyebrow: "Reviews",
      heading: "Kind Words From Our Clients",
      sourceNote: "Excerpts from reviews left on Google.",
    },

    inquiry: {
      eyebrow: "Appointment Inquiry",
      heading: "Your Next Look Starts Here",
      intro:
        "Tell us what you have in mind and we will prepare your inquiry as a WhatsApp message to the salon.",
      assurances: [
        "Your inquiry opens in WhatsApp, ready to send",
        "Availability and pricing are confirmed by the salon",
        "We do not store any of your details on this website",
      ],
      submitLabel: "Send Inquiry on WhatsApp",
      successMessage:
        "Your appointment inquiry is ready in WhatsApp. Please send the message to connect with the salon and confirm availability.",
      demoPreviewMessage:
        "Demo mode is on, so nothing was sent to the salon. Here is a preview of the WhatsApp message your visitors would send.",
    },

    contact: {
      eyebrow: "Visit Us",
      heading: "We Look Forward to Welcoming You",
      intro: "Visit the salon in Garhi Cantt, Dehradun, or reach out to enquire about your next appointment.",
    },

    instagram: {
      eyebrow: "Instagram",
      heading: "Follow the Junyali Experience",
      text: "Beauty inspiration, styling ideas and salon updates.",
      buttonLabel: "Follow Us on Instagram",
    },

    footer: {
      description:
        "A welcoming unisex salon in Garhi Cantt, Dehradun, for hair treatments, bridal makeup, nail extensions and men's grooming.",
    },
  },

  // ── Services ───────────────────────────────────────────────────────────────
  // Prices are optional. Add `price: "₹1,500"` to any service to display it.
  serviceCategories: [
    {
      id: "hair",
      title: "Advanced Hair Treatments",
      previewTitle: "Advanced Hair Treatments",
      eyebrow: "Hair",
      description:
        "Explore smoothing, straightening and colour services for a range of hair types and styles. Enquire to discuss what suits your hair.",
      previewImage: {
        src: "/images/category-hair.webp",
        alt: "Long wavy blonde hair seen from behind as a stylist's hand rests on it, illustrative beauty photography",
      },
      image: {
        src: "/images/gallery-hair-4.webp",
        alt: "A stylist combing long, smooth blonde hair in a salon, illustrative beauty photography",
      },
      accentImage: {
        src: "/images/gallery-color-2.webp",
        alt: "A hair colourist applying colour to a client's hair, illustrative beauty photography",
      },
      theme: "ivory",
      imageSide: "left",
      products: { label: "Featuring products from", items: ["L'Oréal", "Schwarzkopf", "Wella"] },
      services: [
        { id: "hair-botox", name: "Hair Botox" },
        { id: "nanoplastia", name: "Nanoplastia" },
        { id: "keratin", name: "Keratin Treatment" },
        { id: "smoothening", name: "Hair Smoothening" },
        { id: "rebonding", name: "Hair Rebonding" },
        { id: "global-color", name: "Global Hair Color" },
      ],
      ctaLabel: "Enquire About Hair Treatments",
      inquiryLabel: "Hair Treatments (general enquiry)",
    },
    {
      id: "bridal",
      title: "Bridal & Party Makeup",
      previewTitle: "Bridal & Party Makeup",
      eyebrow: "Makeup",
      description:
        "Makeup looks for weddings, receptions and celebrations, designed around your outfit, occasion and personal style.",
      previewImage: {
        src: "/images/category-bridal.webp",
        alt: "An Indian bride in a red dupatta and gold jewellery posing outdoors, illustrative bridal photography",
      },
      image: {
        src: "/images/gallery-bridal-2.webp",
        alt: "An Indian bride in a red veil and white headpiece, illustrative bridal photography",
      },
      accentImage: {
        src: "/images/gallery-bridal-4.webp",
        alt: "A makeup artist applying lipstick to a bride in a white robe, illustrative beauty photography",
      },
      theme: "nude",
      imageSide: "right",
      products: { label: "Makeup with", items: ["MAC"] },
      services: [
        { id: "hd-bridal", name: "HD Bridal Makeup" },
        { id: "reception", name: "Reception Makeup" },
        { id: "party", name: "Party Makeover" },
      ],
      ctaLabel: "Enquire About Bridal Makeup",
      inquiryLabel: "Bridal & Party Makeup (general enquiry)",
    },
    {
      id: "nails",
      title: "Nails & Beauty",
      previewTitle: "Nail Art & Beauty",
      eyebrow: "Beauty",
      description:
        "From nail extensions and manicures to pedicures, microblading and facials, take time for the finer details.",
      previewImage: {
        src: "/images/category-nails.webp",
        alt: "A hand with a pale pink French manicure resting on red fabric, illustrative beauty photography",
      },
      image: {
        src: "/images/gallery-nails-1.webp",
        alt: "Close-up of a hand with a polished French manicure, illustrative beauty photography",
      },
      accentImage: {
        src: "/images/gallery-nails-3.webp",
        alt: "A hand with pink nail art and a gold ring against a dark background, illustrative beauty photography",
      },
      theme: "ivory",
      imageSide: "right",
      services: [
        { id: "nail-extensions", name: "Nail Extensions" },
        { id: "manicure", name: "Manicure" },
        { id: "pedicure", name: "Pedicure" },
        { id: "microblading", name: "Microblading" },
        { id: "potli-facial", name: "Power Potli Therapy Facial" },
      ],
      ctaLabel: "Book a Beauty Appointment",
      inquiryLabel: "Nails & Beauty (general enquiry)",
    },
    {
      id: "grooming",
      title: "Men's Grooming",
      previewTitle: "Men's Grooming",
      eyebrow: "Grooming",
      description:
        "Sharp, considered grooming for men, from a precision haircut to beard styling and trimming.",
      previewImage: {
        src: "/images/category-grooming.webp",
        alt: "Profile of a bearded man having his hair cut with scissors, illustrative grooming photography",
      },
      image: {
        src: "/images/gallery-grooming-1.webp",
        alt: "A barber trimming a client's beard with scissors, illustrative grooming photography",
      },
      accentImage: {
        src: "/images/gallery-grooming-4.webp",
        alt: "A smiling man having his hair and beard trimmed with clippers, illustrative grooming photography",
      },
      theme: "espresso",
      imageSide: "left",
      services: [
        { id: "precision-haircut", name: "Precision Haircut" },
        { id: "beard-styling", name: "Beard Styling" },
        { id: "beard-trimming", name: "Beard Trimming" },
      ],
      ctaLabel: "Book a Grooming Appointment",
      inquiryLabel: "Men's Grooming (general enquiry)",
    },
  ],

  // ── Brands (typographic only; no official partnership implied) ─────────────
  brands: [{ name: "L'Oréal" }, { name: "Schwarzkopf" }, { name: "Wella" }, { name: "MAC" }],

  // ── Gallery ────────────────────────────────────────────────────────────────
  galleryFilters: [
    { id: "all", label: "All" },
    { id: "hair", label: "Hair Styling" },
    { id: "color", label: "Hair Colour" },
    { id: "bridal", label: "Bridal Makeup" },
    { id: "nails", label: "Nail Extensions" },
    { id: "grooming", label: "Men's Grooming" },
    { id: "interior", label: "Salon Interiors" },
  ],
  gallery: [
    { src: "/images/gallery-bridal-1.webp", alt: "An Indian bride in red with henna-decorated hands raised to her veil, illustrative bridal photography", category: "bridal", width: 800, height: 1200 },
    { src: "/images/gallery-hair-1.webp", alt: "Long straight copper hair seen from behind in a bright salon, illustrative hair styling photography", category: "hair", width: 1200, height: 800 },
    { src: "/images/gallery-grooming-2.webp", alt: "Black and white photograph of a barber giving a client a fade haircut, illustrative grooming photography", category: "grooming", width: 800, height: 1200 },
    { src: "/images/gallery-nails-2.webp", alt: "A nail technician applying acrylic nails at a salon table, illustrative nail photography", category: "nails", width: 1200, height: 800 },
    { src: "/images/gallery-hair-2.webp", alt: "Long dark brown waves seen from behind in front of a neon sign, illustrative hair styling photography", category: "hair", width: 800, height: 1200 },
    { src: "/images/gallery-color-1.webp", alt: "A hairdresser applying colour foils to a smiling client's hair, illustrative hair colour photography", category: "color", width: 800, height: 1200 },
    { src: "/images/gallery-interior-1.webp", alt: "A bright, modern salon interior with mirrors and styling chairs, illustrative interior photography", category: "interior", width: 1200, height: 793 },
    { src: "/images/gallery-bridal-2.webp", alt: "A bride in a red veil with a white floral headpiece, illustrative bridal photography", category: "bridal", width: 800, height: 1200 },
    { src: "/images/gallery-nails-3.webp", alt: "A hand with pink nail art and a gold ring on a dark background, illustrative nail photography", category: "nails", width: 800, height: 1200 },
    { src: "/images/gallery-grooming-3.webp", alt: "A bearded man having his beard trimmed in a barber's chair, illustrative grooming photography", category: "grooming", width: 1200, height: 800 },
    { src: "/images/gallery-hair-3.webp", alt: "A woman with long, straight, dark hair seated in a salon chair, illustrative hair styling photography", category: "hair", width: 800, height: 1200 },
    { src: "/images/gallery-color-2.webp", alt: "A colourist applying hair colour to a client's blonde hair, illustrative hair colour photography", category: "color", width: 960, height: 1200 },
    { src: "/images/gallery-bridal-3.webp", alt: "A bride in a red outfit seated in a circular brick archway, illustrative bridal photography", category: "bridal", width: 800, height: 1200 },
    { src: "/images/gallery-nails-1.webp", alt: "A hand with a pale French manicure and a gold ring, illustrative nail photography", category: "nails", width: 800, height: 1200 },
    { src: "/images/gallery-interior-3.webp", alt: "A tidy manicure station with a table and lamp in a modern salon, illustrative interior photography", category: "interior", width: 785, height: 1200 },
    { src: "/images/gallery-grooming-1.webp", alt: "A barber trimming a client's beard with scissors, illustrative grooming photography", category: "grooming", width: 800, height: 1200 },
    { src: "/images/gallery-hair-4.webp", alt: "A stylist combing long, smooth blonde hair, illustrative hair styling photography", category: "hair", width: 800, height: 1200 },
    { src: "/images/gallery-bridal-4.webp", alt: "A makeup artist applying lipstick to a bride in a white robe, illustrative makeup photography", category: "bridal", width: 800, height: 1200 },
    { src: "/images/gallery-interior-2.webp", alt: "Wash basins and styling stations in a spacious salon, illustrative interior photography", category: "interior", width: 1200, height: 801 },
    { src: "/images/gallery-nails-4.webp", alt: "A woman showing off long decorated nail extensions, illustrative nail photography", category: "nails", width: 800, height: 1200 },
    { src: "/images/gallery-grooming-4.webp", alt: "A smiling man having his hair and beard trimmed with clippers, illustrative grooming photography", category: "grooming", width: 800, height: 1200 },
  ],

  // ── Reviews (shown exactly as supplied; no names, dates or star ratings) ───
  testimonials: [
    {
      id: "review-1",
      quote:
        "I recently visited Junyali salon for a facial and had a wonderful experience. The staff was warm and welcoming, and the products used felt high quality.",
      author: "Google Reviewer",
    },
    {
      id: "review-2",
      quote:
        "I had an amazing experience at this salon! Staff are very supportive, polite, and genuinely care about your comfort.",
      author: "Google Reviewer",
    },
    {
      id: "review-3",
      quote:
        "For hair colouring and haircut, the artists are very professional and knowledgeable. Left feeling refreshed and beautiful.",
      author: "Google Reviewer",
    },
  ],

  // ── Instagram photography strip (links to the profile, not individual posts) ─
  instagramStrip: [
    { src: "/images/gallery-hair-2.webp", alt: "Long dark brown waves, illustrative hair photography" },
    { src: "/images/gallery-bridal-2.webp", alt: "A bride in a red veil, illustrative bridal photography" },
    { src: "/images/gallery-nails-1.webp", alt: "A French manicure, illustrative nail photography" },
    { src: "/images/gallery-grooming-2.webp", alt: "A barber at work, illustrative grooming photography" },
    { src: "/images/gallery-color-1.webp", alt: "Hair colour application, illustrative hair photography" },
    { src: "/images/gallery-interior-3.webp", alt: "A manicure station, illustrative interior photography" },
  ],
};
