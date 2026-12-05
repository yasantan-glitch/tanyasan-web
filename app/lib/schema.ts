import { CONTACT } from "@/app/content/contact";
import { SERVICES, serviceName } from "@/app/content/services";
import {
  BUSINESS_ID,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from "@/app/content/site";
import { SOCIAL_LINKS } from "@/app/content/socialLinks";

/**
 * Birden çok sayfanın paylaştığı JSON-LD düğümleri. Her düğüm `@id` taşır;
 * sayfalar birbirine bu id'lerle bağlanır (bkz. app/content/site.ts).
 */

/** Tek bir hizmet ailesi: /hizmetler'deki bölüm. */
export function serviceNode(service: (typeof SERVICES)[number]) {
  const url = `${SITE_URL}/hizmetler#${service.id}`;
  return {
    "@type": "Service",
    "@id": `${url}-hizmet`,
    name: serviceName(service),
    serviceType: serviceName(service),
    url,
    description: [service.lead, ...service.body].join(" "),
    provider: { "@id": BUSINESS_ID },
    areaServed: { "@type": "Country", name: "Türkiye" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: serviceName(service),
      itemListElement: service.items.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: item },
      })),
    },
  };
}

/** Ajansın kendisi — anasayfada tam hâliyle basılır, diğer sayfalar
 * yalnızca `{ "@id": BUSINESS_ID }` ile başvurur. */
export const BUSINESS_NODE = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/Logo.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    "Antalya'da web tasarım, yazılım geliştirme, dijital pazarlama ve grafik tasarım hizmetleri.",
  telephone: CONTACT.phone.display,
  email: CONTACT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: CONTACT.address.lines[0],
    postalCode: "07130",
    addressLocality: "Konyaaltı",
    addressRegion: "Antalya",
    addressCountry: "TR",
  },
  areaServed: { "@type": "Country", name: "Türkiye" },
  founder: { "@id": PERSON_ID },
  knowsAbout: SERVICES.flatMap((service) => service.items),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Hizmetler",
    url: `${SITE_URL}/hizmetler`,
    itemListElement: SERVICES.map((service) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${SITE_URL}/hizmetler#${service.id}-hizmet` },
    })),
  },
  sameAs: SOCIAL_LINKS.map((link) => link.href),
};

export const WEBSITE_NODE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "tr-TR",
  publisher: { "@id": BUSINESS_ID },
};

/** Basit iki-üç basamaklı içerik yolu. `path` "/" ile başlar. */
export function breadcrumbNode(trail: readonly { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Anasayfa", path: "/" }, ...trail].map((step, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: step.name,
      item: step.path === "/" ? SITE_URL : `${SITE_URL}${step.path}`,
    })),
  };
}
