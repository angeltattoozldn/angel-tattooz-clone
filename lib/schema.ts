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
  "@id": string
  name: string
  url: string
  inLanguage: string
  publisher: {
    "@id": string
  }
}

export interface ImageObjectInput {
  src: string
  alt: string
  name?: string
  category?: string
}

export interface ImageObjectSchema {
  "@type": "ImageObject"
  "@id": string
  url: string
  contentUrl: string
  name: string
  caption: string
  description: string
  encodingFormat: string
  creator: {
    "@type": "TattooParlor"
    "@id": string
    name: string
  }
  copyrightHolder: {
    "@type": "TattooParlor"
    "@id": string
    name: string
  }
  acquireLicensePage: string
}

export interface ImageGallerySchema {
  "@context": "https://schema.org"
  "@type": "ImageGallery"
  "@id": string
  url: string
  name: string
  description: string
  inLanguage: string
  about: {
    "@id": string
  }
  associatedMedia: ImageObjectSchema[]
}

export interface StructuredPriceSpecification {
  "@type": "PriceSpecification" | "UnitPriceSpecification"
  name: string
  priceCurrency: "GBP"
  price?: number
  minPrice?: number
  maxPrice?: number
  unitCode?: "HUR" | "DAY"
  unitText?: "hour" | "day"
  description: string
}

export function getStructuredPriceSpecifications(): StructuredPriceSpecification[] {
  return [
    {
      "@type": "PriceSpecification",
      name: "Minimum Tattoo Charge",
      priceCurrency: "GBP",
      minPrice: 60,
      maxPrice: 80,
      description: "Minimum studio tattoo charge (£60–£80) depending on style and detail.",
    },
    {
      "@type": "UnitPriceSpecification",
      name: "Hourly Tattoo Rate",
      priceCurrency: "GBP",
      minPrice: 80,
      maxPrice: 130,
      unitCode: "HUR",
      unitText: "hour",
      description: "Hourly custom tattooing rate (£80–£130/hr) depending on style and detail.",
    },
    {
      "@type": "UnitPriceSpecification",
      name: "Full-Day Tattoo Session",
      priceCurrency: "GBP",
      minPrice: 450,
      maxPrice: 750,
      unitCode: "DAY",
      unitText: "day",
      description: "Full-day tattoo session rate (£450–£750/day) depending on style and detail.",
    },
    {
      "@type": "PriceSpecification",
      name: "Appointment Booking Deposit",
      priceCurrency: "GBP",
      price: 50,
      description: "£50 deposit required to secure your tattoo appointment, deducted from the final tattoo cost.",
    },
  ]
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
    "telephone": businessConfig.telephoneInternational,
    "priceRange": "£60-£750",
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
      "addressLocality": `${businessConfig.address.locality}, ${businessConfig.address.city}`,
      "addressRegion": businessConfig.address.region,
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
      "name": "Specialist Tattoo Services & Confirmed Studio Pricing",
      "itemListElement": [
        {
          "@type": "Offer",
          "name": "Small & Fine-Line Custom Tattoos (Minimum Studio Charge)",
          "url": "https://www.angeltattooz.co.uk/styles/fine-line/",
          "itemOffered": {
            "@type": "Service",
            "name": "Small & Fine-Line Custom Tattoos",
            "description": "Precision fine-line, minimalist, lettering, and small custom tattoos subject to studio minimum charge."
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "GBP",
            "minPrice": 60,
            "maxPrice": 80,
            "description": "Minimum studio charge (£60–£80) depending on style and detail."
          }
        },
        {
          "@type": "Offer",
          "name": "Custom Tattoo Sessions — Hourly Rate",
          "url": "https://www.angeltattooz.co.uk/services/custom-tattoo-design/",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Tattoo Design & Hourly Sessions",
            "description": "Bespoke custom tattoo design, black & grey, colour, and fine-line sessions billed hourly."
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "GBP",
            "minPrice": 80,
            "maxPrice": 130,
            "unitCode": "HUR",
            "unitText": "hour",
            "description": "Hourly tattoo rate (£80–£130/hr) depending on style and detail."
          }
        },
        {
          "@type": "Offer",
          "name": "Full-Day Custom Tattoo Session",
          "url": "https://www.angeltattooz.co.uk/styles/black-and-grey-realism/",
          "itemOffered": {
            "@type": "Service",
            "name": "Black & Grey Realism, Sleeves & Full-Day Sessions",
            "description": "High-contrast black & grey realism, portraiture, sleeves, and large-scale custom pieces."
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "GBP",
            "minPrice": 450,
            "maxPrice": 750,
            "unitCode": "DAY",
            "unitText": "day",
            "description": "Full-day session rate (£450–£750/day) depending on style and detail."
          }
        },
        {
          "@type": "Offer",
          "name": "Custom Tattoo Cover-Ups & Reworks",
          "url": "https://www.angeltattooz.co.uk/services/cover-up-tattoos/",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom Tattoo Cover-Ups & Reworks",
            "description": "Advanced dermal pigment analysis and blast-over transformation for existing tattoos, quoted by consultation."
          },
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "priceCurrency": "GBP",
            "minPrice": 80,
            "maxPrice": 130,
            "unitCode": "HUR",
            "unitText": "hour",
            "description": "Cover-up sessions follow confirmed hourly (£80–£130/hr) or full-day (£450–£750/day) studio rates depending on size and ink density."
          }
        },
        {
          "@type": "Offer",
          "name": "Tattoo Appointment Booking Deposit",
          "url": "https://www.angeltattooz.co.uk/bookings/",
          "itemOffered": {
            "@type": "Service",
            "name": "Tattoo Appointment Deposit",
            "description": "Appointment booking deposit deducted from the final tattoo cost."
          },
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "GBP",
            "price": 50,
            "description": "£50 deposit required to secure your appointment, deducted from the final cost."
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

const SITE_ORIGIN = "https://www.angeltattooz.co.uk"

function inferImageMime(src: string): string {
  const lower = src.toLowerCase()
  if (lower.endsWith(".webp")) return "image/webp"
  if (lower.endsWith(".png")) return "image/png"
  if (lower.endsWith(".svg")) return "image/svg+xml"
  if (lower.endsWith(".avif")) return "image/avif"
  return "image/jpeg"
}

/**
 * Generates Schema.org ImageGallery JSON-LD containing verified ImageObject entries.
 * Only emits real studio assets under /images/ (or verified https URLs); skips placeholder paths.
 */
export function generateImageGallerySchema(input: {
  pageUrl: string
  name: string
  description: string
  images: ImageObjectInput[]
}): ImageGallerySchema | null {
  const seen = new Set<string>()
  const validImages: ImageObjectSchema[] = []

  for (const img of input.images) {
    const rawSrc = img.src?.trim()
    if (!rawSrc || rawSrc.startsWith("/.jpg")) continue
    const absoluteUrl = rawSrc.startsWith("https://")
      ? rawSrc
      : rawSrc.startsWith("/images/")
        ? `${SITE_ORIGIN}${rawSrc}`
        : null
    if (!absoluteUrl || seen.has(absoluteUrl)) continue
    seen.add(absoluteUrl)

    const alt = img.alt?.trim()
    if (!alt) continue
    const idx = validImages.length + 1
    const basePageUrl = input.pageUrl.replace(/\/$/, "")

    validImages.push({
      "@type": "ImageObject",
      "@id": `${basePageUrl}/#image-${idx}`,
      url: absoluteUrl,
      contentUrl: absoluteUrl,
      name: img.name?.trim() || alt,
      caption: alt,
      description: img.category ? `${alt} (${img.category} placement — Angel Tattooz Cockfosters, North London)` : alt,
      encodingFormat: inferImageMime(absoluteUrl),
      creator: {
        "@type": "TattooParlor",
        "@id": `${SITE_ORIGIN}/#tattooparlor`,
        name: businessConfig.name,
      },
      copyrightHolder: {
        "@type": "TattooParlor",
        "@id": `${SITE_ORIGIN}/#tattooparlor`,
        name: businessConfig.name,
      },
      acquireLicensePage: `${SITE_ORIGIN}/contact-us/`,
    })
  }

  if (validImages.length === 0) return null

  const normalizedUrl = `${input.pageUrl.replace(/\/$/, "")}/`
  return {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${normalizedUrl}#imagegallery`,
    url: normalizedUrl,
    name: input.name,
    description: input.description,
    inLanguage: "en-GB",
    about: {
      "@id": `${SITE_ORIGIN}/#tattooparlor`,
    },
    associatedMedia: validImages,
  }
}

export function generateWebSiteSchema(): WebSite {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: BUSINESS_CONFIG.businessName,
    url: `${SITE_ORIGIN}/`,
    inLanguage: "en-GB",
    publisher: {
      "@id": `${SITE_ORIGIN}/#tattooparlor`,
    },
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
