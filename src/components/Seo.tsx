import { useEffect } from "react";
import { salonConfig } from "../config/salonConfig";
import { asset } from "../utils/asset";
import { getDirectionsUrl } from "../utils/whatsapp";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function absoluteUrl(path: string): string {
  const { siteUrl } = salonConfig.seo;
  const resolved = asset(path);
  if (/^https?:\/\//.test(resolved)) return resolved;
  return siteUrl ? `${siteUrl.replace(/\/$/, "")}${resolved}` : resolved;
}

function buildStructuredData() {
  const { name, address, hours, contact, social, seo } = salonConfig;
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name,
    description: seo.description,
    ...(seo.siteUrl ? { url: seo.siteUrl } : {}),
    image: absoluteUrl(seo.ogImage),
    telephone: contact.primaryPhone.display,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    areaServed: address.areaLabel,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].filter(
          (_, i) => !hours.closedWeekdays.includes((i + 1) % 7),
        ),
        opens: hours.open,
        closes: hours.close,
      },
    ],
    hasMap: getDirectionsUrl(),
    sameAs: [social.instagramUrl],
  };
}

/** Applies title, meta, Open Graph, favicon and BeautySalon JSON-LD from salonConfig. Renders nothing. */
export function Seo() {
  useEffect(() => {
    const { seo, name } = salonConfig;
    document.title = seo.title;
    document.documentElement.lang = "en-IN";

    setMeta("name", "description", seo.description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", name);
    setMeta("property", "og:locale", seo.locale);
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:image", absoluteUrl(seo.ogImage));
    if (seo.siteUrl) setMeta("property", "og:url", seo.siteUrl);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", absoluteUrl(seo.ogImage));

    let icon = document.head.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = asset(seo.favicon);

    // Replace any static fallback JSON-LD with the config-driven version
    document.head.querySelectorAll('script[type="application/ld+json"]').forEach((s) => s.remove());
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(buildStructuredData());
    document.head.appendChild(script);
  }, []);

  return null;
}
