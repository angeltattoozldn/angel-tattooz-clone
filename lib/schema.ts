import { businessConfig, BUSINESS_CONFIG } from "@/config/business.config"

export interface Organization {
  "@context": string
  "@type": string
  name: string
  description?: string
  url?: string
  logo?: string
  image?: string[]
  telephone?: string
  address?: {
    "@type": string
    streetAddress: string
    addressLocality: string
    addressRegion: string
    postalCode: string
    addressCountry: string
  }
  geo?: {
    "@type": string
    latitude: number
    longitude: number
  }
  openingHoursSpecification?: Array<{
    "@type": string
    dayOfWeek: string[]
    opens: string
    closes: string
  }>
  priceRange?: string
  aggregateRating?: {
    "@type": string
    ratingValue: number
    reviewCount: number
  }
}

export interface TattooParlor extends Organization {
  "@type": "TattooParlor"
  areaServed?: Array<{ "@type": string; name: string }> | string[]
  sameAs?: string[]
  knowsAbout?: string[]
}

export type LocalBusiness = TattooParlor

export interface Service {
  "@context": string
  "@type": string
  serviceType: string
  provider: {
    "@type": string
    name: string
  }
  description?: string
  areaServed?: string
  offers?: {
    "@type": string
    priceCurrency?: string
    price?: string
  }
}

export interface FAQPage {
  "@context": string
  "@type": string
  speakable?: {
    "@type": string
    cssSelector: string[]
  }
  mainEntity: Array<{
    "@type": string
    name: string
    acceptedAnswer: {
      "@type": string
      text: string
    }
  }>
}

export interface BreadcrumbList {
  "@context": string
  "@type": string
  itemListElement: Array<{
    "@type": string
    position: number
    name: string
    item?: string
  }>
}

export interface WebSite {
  "@context": string
  "@type": string
  name: string
  url: string
  potentialAction: {
    "@type": string
    target: {
      "@type": string
      urlTemplate: string
    }
    "query-input": string
  }
}

export interface Review {
  "@context": string
  "@type": string
  itemReviewed: {
    "@type": string
    name: string
  }
  author: {
    "@type": string
    name: string
  }
  reviewRating: {
    "@type": string
    ratingValue: number
    bestRating: number
  }
  reviewBody: string
}

export interface HowTo {
  "@context": string
  "@type": string
  name: string
  description: string
  step: Array<{
    "@type": string
    name: string
    text: string
    position: number
  }>
}

export interface SpeakableSpecification {
  "@type": "SpeakableSpecification"
  cssSelector: string[]
}

export interface SpeakableWebPage {
  "@context": "https://schema.org"
  "@type": "WebPage"
  "@id": string
  url: string
  name: string
  description?: string
  inLanguage: string
  isPartOf?: {
    "@type": "WebSite"
    "@id": string
    url: string
    name: string
  }
  about?: {
    "@id": string
  }
  speakable: SpeakableSpecification
}

export interface VideoObjectClip {
  "@type": "Clip"
  name: string
  startOffset: number
  endOffset?: number
  url?: string
}

export interface VideoObjectInput {
  name: string
  description: string
  thumbnailUrl: string | string[]
  uploadDate: string
  contentUrl?: string
  embedUrl?: string
  duration?: string
  inLanguage?: string
  transcript?: string
  hasPart?: Array<{
    name: string
    startOffset: number
    endOffset?: number
    url?: string
  }>
}

export interface VideoObject {
  "@context": "https://schema.org"
  "@type": "VideoObject"
  name: string
  description: string
  thumbnailUrl: string | string[]
  uploadDate: string
  contentUrl?: string
  embedUrl?: string
  duration?: string
  inLanguage: string
  transcript?: string
  publisher: {
    "@type": "TattooParlor"
    "@id": string
    name: string
    logo: {
      "@type": "ImageObject"
      url: string
    }
  }
  hasPart?: VideoObjectClip[]
}

export function generateTattooParlorSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    "name": businessConfig.name,
    "image": "https://www.angeltattooz.co.uk/images/ogg.jpg",
    "logo": "https://www.angeltattooz.co.uk/angel-tattooz-logo-primary.svg",
    "@id": "https://www.angeltattooz.co.uk/#tattooparlor",
    "url": "https://www.angeltattooz.co.uk/",
    "telephone": businessConfig.telephoneClean,
    "priceRange": "££-£££",
    "description": "Premier studio-led custom tattoo studio in London, providing medical-grade sterilization, private consultation sanctuaries, and specialized artistry.",
    "hasMap": `https://maps.google.com/?cid=${businessConfig.cid}`,
    "sameAs": [
      `https://maps.google.com/?cid=${businessConfig.cid}`,
      "https://www.instagram.com/angeltattoozldn/",
      "https://www.tiktok.com/@angeltattoozldn",
      "https://www.facebook.com/angeltattoozldn"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": businessConfig.address.street,
      "addressLocality": businessConfig.address.city,
      "postalCode": businessConfig.address.postcode,
      "addressCountry": businessConfig.address.country
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": businessConfig.geo.latitude,
      "longitude": businessConfig.geo.longitude
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "11:30",
        "closes": "18:30"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": String(businessConfig.reviews.googleRating),
      "reviewCount": String(businessConfig.reviews.reviewCount),
      "bestRating": "5",
      "worstRating": "1"
    },
    "potentialAction": {
      "@type": "ReserveAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": businessConfig.bookingUrl,
        "inLanguage": "en-GB",
        "actionPlatform": [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform"
        ]
      },
      "result": {
        "@type": "Reservation",
        "name": "Tattoo Consultation Appointment"
      }
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "London" },
      { "@type": "AdministrativeArea", "name": "North London" },
      { "@type": "AdministrativeArea", "name": "Barnet" },
      { "@type": "AdministrativeArea", "name": "Cockfosters" },
      { "@type": "AdministrativeArea", "name": "Southgate" },
      { "@type": "AdministrativeArea", "name": "Enfield" },
      { "@type": "AdministrativeArea", "name": "Potters Bar" },
      { "@type": "AdministrativeArea", "name": "Hertfordshire" }
    ],
    "knowsAbout": [
      "Tattoo Cover-ups",
      "First-Time Tattoos",
      "Fine Line Tattoos",
      "Black and Grey Realism",
      "Custom Tattoo Art"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Specialist Tattoo Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Tattoo Cover-Ups & Reworks",
            "description": "Advanced dermal pigment analysis and blast-over transformation for existing tattoos."
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "GBP",
            "price": "££-£££"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "First-Time Tattoo Consultation & Guide",
            "description": "Low-anxiety, private consultation sanctuary tailored for first-time clients."
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "GBP",
            "price": "££"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Black & Grey Realism Tattoos",
            "description": "High-contrast, smooth-gradient realism and fine-needle detailed portraiture."
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "GBP",
            "price": "££-£££"
          }
        }
      ]
    }
  };
}

export const generateLocalBusinessSchema = generateTattooParlorSchema;

export function generateBreadcrumbs(items: Array<{ name: string; url?: string }>): BreadcrumbList {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url && { item: item.url }),
    })),
  }
}

export function generateServiceSchema(service: {
  name: string
  description: string
  area?: string
}): Service {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    provider: {
      "@type": "TattooParlor",
      name: BUSINESS_CONFIG.businessName,
    },
    description: service.description,
    ...(service.area && { areaServed: service.area }),
  }
}

export function generateFAQSchema(
  faqs: Array<{ question: string; answer: string }>,
  speakableSelectors: string[] = ["h1", "h2", "h3"]
): FAQPage {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: speakableSelectors,
    },
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function generateSpeakableWebPageSchema(page: {
  url: string
  name: string
  description?: string
  cssSelector?: string[]
}): SpeakableWebPage {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${page.url.replace(/\/$/, "")}/#webpage`,
    url: page.url,
    name: page.name,
    ...(page.description && { description: page.description }),
    inLanguage: "en-GB",
    isPartOf: {
      "@type": "WebSite",
      "@id": "https://www.angeltattooz.co.uk/#website",
      url: "https://www.angeltattooz.co.uk/",
      name: businessConfig.name,
    },
    about: {
      "@id": "https://www.angeltattooz.co.uk/#tattooparlor",
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: page.cssSelector ?? ["h1", "h2", "[data-speakable='true']"],
    },
  }
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2})?)?$/
const HTTPS_URL_RE = /^https:\/\/[^\s]+$/

function isVerifiedHttpsUrl(value?: string): value is string {
  if (!value || !HTTPS_URL_RE.test(value.trim())) return false
  const lower = value.toLowerCase()
  return !lower.includes("example.com") && !lower.includes("placeholder") && !lower.includes("todo")
}

/**
 * Generates a Schema.org VideoObject JSON-LD payload ONLY when all required
 * verified video fields are provided. Returns null rather than emitting
 * incomplete or placeholder video structured data.
 */
export function generateVideoObjectSchema(
  video?: VideoObjectInput | null
): VideoObject | null {
  if (!video) return null
  const name = video.name?.trim()
  const description = video.description?.trim()
  const uploadDate = video.uploadDate?.trim()
  const thumbnails = Array.isArray(video.thumbnailUrl)
    ? video.thumbnailUrl.filter(isVerifiedHttpsUrl)
    : isVerifiedHttpsUrl(video.thumbnailUrl)
      ? [video.thumbnailUrl.trim()]
      : []

  const hasValidMedia =
    isVerifiedHttpsUrl(video.contentUrl) || isVerifiedHttpsUrl(video.embedUrl)

  if (
    !name ||
    !description ||
    !uploadDate ||
    !ISO_DATE_RE.test(uploadDate) ||
    thumbnails.length === 0 ||
    !hasValidMedia
  ) {
    return null
  }

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: thumbnails.length === 1 ? thumbnails[0] : thumbnails,
    uploadDate,
    ...(isVerifiedHttpsUrl(video.contentUrl) && { contentUrl: video.contentUrl.trim() }),
    ...(isVerifiedHttpsUrl(video.embedUrl) && { embedUrl: video.embedUrl.trim() }),
    ...(video.duration && { duration: video.duration }),
    inLanguage: video.inLanguage || "en-GB",
    ...(video.transcript && { transcript: video.transcript }),
    publisher: {
      "@type": "TattooParlor",
      "@id": "https://www.angeltattooz.co.uk/#tattooparlor",
      name: businessConfig.name,
      logo: {
        "@type": "ImageObject",
        url: "https://www.angeltattooz.co.uk/angel-tattooz-logo-primary.svg",
      },
    },
    ...(video.hasPart &&
      video.hasPart.length > 0 && {
        hasPart: video.hasPart.map((clip) => ({
          "@type": "Clip" as const,
          name: clip.name,
          startOffset: clip.startOffset,
          ...(typeof clip.endOffset === "number" && { endOffset: clip.endOffset }),
          ...(isVerifiedHttpsUrl(clip.url) && { url: clip.url.trim() }),
        })),
      }),
  }
}

export function generateWebSiteSchema(): WebSite {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BUSINESS_CONFIG.businessName,
    url: "https://www.angeltattooz.co.uk",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.angeltattooz.co.uk/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function generateReviewSchema(review: {
  author: string
  rating: number
  text: string
}): Review {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "TattooParlor",
      name: BUSINESS_CONFIG.businessName,
    },
    author: {
      "@type": "Person",
      name: review.author,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: review.rating,
      bestRating: 5,
    },
    reviewBody: review.text,
  }
}

export function generateHowToSchema(howto: {
  name: string
  description: string
  steps: Array<{ name: string; text: string }>
}): HowTo {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howto.name,
    description: howto.description,
    step: howto.steps.map((step, index) => ({
      "@type": "HowToStep",
      name: step.name,
      text: step.text,
      position: index + 1,
    })),
  }
}
