import { BUSINESS_CONFIG, businessConfig, getFullAddress } from "@/config/business.config"
import { SERVICE_AREAS } from "@/config/service-areas.config"
import { generateTattooParlorSchema, getStructuredPriceSpecifications } from "@/lib/schema"

export const CANONICAL_SITE_URL = "https://www.angeltattooz.co.uk"

export interface CanonicalFaqItem {
  id: string
  category: string
  question: string
  answer: string
  keywords: string[]
}

export function getCanonicalFaqItems(): CanonicalFaqItem[] {
  return [
    {
      id: "does-it-hurt",
      category: "General",
      question: "Does getting a tattoo hurt?",
      answer:
        "Pain levels vary by individual and placement. Most describe it as scratching or burning sensation. Areas with more flesh (like upper arms or thighs) are generally less painful than bony areas (like ribs or ankles). Our experienced artists work to make you as comfortable as possible.",
      keywords: ["pain", "hurt", "uncomfortable"],
    },
    {
      id: "how-much-cost",
      category: "General",
      question: "How much does a tattoo cost?",
      answer:
        "Minimum charge is £60–£80, hourly rate is £80–£130, and full-day sessions are £450–£750 depending on style and detail. A £50 deposit is required to secure your appointment.",
      keywords: ["price", "cost", "expensive", "cheap", "hourly", "daily", "minimum"],
    },
    {
      id: "parking-near-studio",
      category: "Location",
      question: "Where can I park near Angel Tattooz?",
      answer:
        "Pay and display parking is available directly outside on Station Parade, parking is free on nearby side roads, and parking outside on Station Parade is free on Sundays.",
      keywords: ["parking", "car", "drive", "sunday", "station parade"],
    },
    {
      id: "how-long",
      category: "General",
      question: "How long does a tattoo take?",
      answer:
        "Small simple designs can take 1-2 hours. Medium pieces typically take 3-5 hours. Large detailed work may require multiple sessions. We'll provide a time estimate during your consultation.",
      keywords: ["duration", "time", "session"],
    },
    {
      id: "how-to-book",
      category: "Booking",
      question: "How do I book an appointment?",
      answer: `Contact us via phone (${BUSINESS_CONFIG.contact.phoneDisplay}), WhatsApp, or our online booking form. We'll schedule a free consultation to discuss your design and book your tattoo session.`,
      keywords: ["appointment", "booking", "schedule"],
    },
    {
      id: "deposit-required",
      category: "Booking",
      question: "Do I need to pay a deposit?",
      answer:
        "Yes, a £50 deposit is required to secure your appointment. The deposit is deducted from your final tattoo cost.",
      keywords: ["deposit", "payment", "upfront"],
    },
    {
      id: "healing-time",
      category: "Aftercare",
      question: "How long does a tattoo take to heal?",
      answer:
        "Surface healing takes 2-3 weeks. Complete healing of all skin layers takes 3-4 months. Follow our detailed aftercare instructions for best results.",
      keywords: ["heal", "healing", "recovery"],
    },
    {
      id: "aftercare-instructions",
      category: "Aftercare",
      question: "What aftercare do I need?",
      answer:
        "Keep it clean and moisturized, avoid sun exposure, don't scratch or pick, avoid swimming for 2-3 weeks. We provide comprehensive aftercare instructions and product recommendations.",
      keywords: ["care", "maintenance", "healing"],
    },
    {
      id: "bring-own-design",
      category: "Design",
      question: "Can I bring my own design?",
      answer:
        "Bring reference images, sketches, or ideas. Our artists will work with you to refine and create the perfect custom tattoo based on your vision.",
      keywords: ["custom", "own design", "reference"],
    },
    {
      id: "cover-up-possible",
      category: "Design",
      question: "Can you cover up my old tattoo?",
      answer:
        "Yes, we specialize in cover-ups. During consultation, we'll assess your existing tattoo and create a design that effectively covers it while creating beautiful new artwork.",
      keywords: ["cover-up", "hide", "old tattoo"],
    },
  ]
}

/**
 * Valid Schema.org JSON-LD entity graph for /brand-knowledge.jsonld
 */
export function buildBrandKnowledgeJsonLd() {
  const base = generateTattooParlorSchema()
  return {
    ...base,
    legalName: businessConfig.legalName,
    alternateName: businessConfig.brandName,
    email: businessConfig.email,
    foundingDate: "2010",
    slogan: "Art You Can Wear",
    mainEntityOfPage: `${CANONICAL_SITE_URL}/`,
    subjectOf: [
      {
        "@type": "WebPage",
        name: "Angel Tattooz Brand FAQ JSON-LD",
        url: `${CANONICAL_SITE_URL}/brand-faq.jsonld`,
      },
      {
        "@type": "WebPage",
        name: "Angel Tattooz Public Brand Feed",
        url: `${CANONICAL_SITE_URL}/brand-feed.json`,
      },
      {
        "@type": "WebPage",
        name: "Angel Tattooz Speakable Specification",
        url: `${CANONICAL_SITE_URL}/speakable.jsonld`,
      },
      {
        "@type": "WebPage",
        name: "Angel Tattooz OpenAPI Specification",
        url: `${CANONICAL_SITE_URL}/openapi.json`,
      },
    ],
  }
}

/**
 * Valid Schema.org FAQPage JSON-LD for /brand-faq.jsonld
 */
export function buildBrandFaqJsonLd() {
  const items = getCanonicalFaqItems()
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${CANONICAL_SITE_URL}/brand-faq.jsonld#faq`,
    url: `${CANONICAL_SITE_URL}/faq/`,
    name: `${businessConfig.name} — Canonical Brand FAQ`,
    inLanguage: "en-GB",
    about: {
      "@id": `${CANONICAL_SITE_URL}/#tattooparlor`,
    },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

/**
 * Canonical public AI brand feed for /brand-feed.json and /api/brand-feed/
 */
export function buildBrandFeedJson() {
  return {
    business: {
      name: BUSINESS_CONFIG.businessName,
      legalName: businessConfig.legalName,
      tagline: "Art You Can Wear",
      type: "Tattoo Studio",
      established: "2010",
      url: `${CANONICAL_SITE_URL}/`,
      bookingUrl: businessConfig.bookingUrl,
      location: {
        address: getFullAddress(),
        street: BUSINESS_CONFIG.primaryAddress.street,
        area: BUSINESS_CONFIG.primaryAddress.area,
        city: BUSINESS_CONFIG.primaryAddress.city,
        postcode: BUSINESS_CONFIG.primaryAddress.postcode,
        country: "GB",
        geo: BUSINESS_CONFIG.geo,
        googleMapsUrl: businessConfig.reviews.googleMapsUrl,
      },
      contact: {
        phone: BUSINESS_CONFIG.contact.phoneDisplay,
        phoneInternational: businessConfig.telephoneInternational,
        phone2: BUSINESS_CONFIG.contact.phone2Display,
        whatsapp: BUSINESS_CONFIG.contact.whatsapp,
        email: BUSINESS_CONFIG.contact.email,
      },
      hours: BUSINESS_CONFIG.openingHours,
      parking: BUSINESS_CONFIG.parking,
      pricing: {
        ...BUSINESS_CONFIG.pricing,
        priceSpecifications: getStructuredPriceSpecifications(),
      },
    },
    services: [
      {
        id: "custom-tattoo-design",
        name: "Custom Tattoo Design",
        category: "Custom Work",
        popular: true,
        url: `${CANONICAL_SITE_URL}/services/custom-tattoo-design/`,
      },
      {
        id: "black-gray-tattoos",
        name: "Black & Gray Tattoos",
        category: "Style",
        popular: true,
        url: `${CANONICAL_SITE_URL}/services/black-gray-tattoos/`,
      },
      {
        id: "color-tattoos",
        name: "Color Tattoos",
        category: "Style",
        popular: true,
        url: `${CANONICAL_SITE_URL}/services/color-tattoos/`,
      },
      {
        id: "cover-up-tattoos",
        name: "Cover-Up Tattoos",
        category: "Specialty",
        popular: true,
        url: `${CANONICAL_SITE_URL}/services/cover-up-tattoos/`,
      },
      {
        id: "fine-line-tattoos",
        name: "Fine Line Tattoos",
        category: "Style",
        popular: false,
        url: `${CANONICAL_SITE_URL}/styles/fine-line/`,
      },
      {
        id: "tattoo-consultations",
        name: "Tattoo Consultations",
        category: "Service",
        popular: false,
        url: `${CANONICAL_SITE_URL}/bookings/`,
      },
    ],
    serviceAreas: SERVICE_AREAS.map((area) => ({
      name: area.name,
      slug: area.slug,
      url: `${CANONICAL_SITE_URL}/areas/${area.slug}/`,
      distance: area.distance,
      ...(area.travelTime && { travelTime: area.travelTime }),
    })),
    styles: [
      "Realism",
      "Fine Line",
      "Black & Grey",
      "Traditional",
      "Neo-Traditional",
      "Watercolor",
      "Geometric",
      "Minimalist",
    ],
    discoveryEndpoints: {
      brandKnowledgeJsonLd: `${CANONICAL_SITE_URL}/brand-knowledge.jsonld`,
      brandFaqJsonLd: `${CANONICAL_SITE_URL}/brand-faq.jsonld`,
      brandFeedJson: `${CANONICAL_SITE_URL}/brand-feed.json`,
      speakableJsonLd: `${CANONICAL_SITE_URL}/speakable.jsonld`,
      openApiJson: `${CANONICAL_SITE_URL}/openapi.json`,
      llmsTxt: `${CANONICAL_SITE_URL}/llms.txt`,
      apiBrandKnowledge: `${CANONICAL_SITE_URL}/api/brand-knowledge/`,
      apiBrandFeed: `${CANONICAL_SITE_URL}/api/brand-feed/`,
      apiFaqIndex: `${CANONICAL_SITE_URL}/api/faq-index/`,
      apiKbIndex: `${CANONICAL_SITE_URL}/api/kb-index/`,
    },
    metadata: {
      lastUpdated: new Date().toISOString(),
      version: "1.1",
    },
  }
}

/**
 * Valid Schema.org Speakable WebPage JSON-LD for /speakable.jsonld
 */
export function buildSpeakableJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${CANONICAL_SITE_URL}/#speakable`,
    url: `${CANONICAL_SITE_URL}/`,
    name: `${businessConfig.name} — Speakable Content Specification`,
    description:
      "Voice-assistant and text-to-speech speakable specification for Angel Tattooz in Cockfosters, North London.",
    inLanguage: "en-GB",
    isPartOf: {
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE_URL}/#website`,
      url: `${CANONICAL_SITE_URL}/`,
      name: businessConfig.name,
    },
    about: {
      "@id": `${CANONICAL_SITE_URL}/#tattooparlor`,
    },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "[data-speakable='true']"],
    },
    hasPart: [
      {
        "@type": "WebPage",
        url: `${CANONICAL_SITE_URL}/`,
        name: "Home",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "[data-speakable='true']"],
        },
      },
      {
        "@type": "FAQPage",
        url: `${CANONICAL_SITE_URL}/faq/`,
        name: "Frequently Asked Questions",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "h3"],
        },
      },
      {
        "@type": "WebPage",
        url: `${CANONICAL_SITE_URL}/areas/barnet/`,
        name: "Tattoo Studio Serving Barnet",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "h3"],
        },
      },
      {
        "@type": "WebPage",
        url: `${CANONICAL_SITE_URL}/services/custom-tattoo-design/`,
        name: "Custom Tattoo Design",
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2", "h3"],
        },
      },
    ],
  }
}

/**
 * OpenAPI 3.1.0 specification for all public Angel Tattooz Brand & AI Discovery APIs
 */
export function buildOpenApiSpec() {
  return {
    openapi: "3.1.0",
    info: {
      title: "Angel Tattooz Brand Knowledge & AI Discovery API",
      version: "1.0.0",
      description:
        "Public, read-only structured data, brand feed, FAQ, knowledge-base, and speakable specifications for Angel Tattooz (Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL).",
      contact: {
        name: businessConfig.name,
        url: `${CANONICAL_SITE_URL}/contact-us/`,
        email: businessConfig.email,
      },
    },
    servers: [
      {
        url: CANONICAL_SITE_URL,
        description: "Production (angeltattooz.co.uk canonical www origin)",
      },
    ],
    tags: [
      {
        name: "Named Discovery Files",
        description: "Root-level canonical JSON-LD, JSON, and text discovery files.",
      },
      {
        name: "Brand API Endpoints",
        description: "Structured JSON / JSON-LD API routes under /api/.",
      },
    ],
    paths: {
      "/brand-knowledge.jsonld": {
        get: {
          operationId: "getBrandKnowledgeJsonLd",
          tags: ["Named Discovery Files"],
          summary: "Canonical TattooParlor JSON-LD brand knowledge graph",
          description:
            "Returns a valid Schema.org TattooParlor JSON-LD entity graph with canonical NAP, geo coordinates, opening hours, service catalog, and discovery links.",
          responses: {
            "200": {
              description: "Schema.org TattooParlor JSON-LD document",
              content: {
                "application/ld+json": {
                  schema: { $ref: "#/components/schemas/TattooParlorJsonLd" },
                },
              },
            },
          },
        },
      },
      "/brand-faq.jsonld": {
        get: {
          operationId: "getBrandFaqJsonLd",
          tags: ["Named Discovery Files"],
          summary: "Canonical FAQPage JSON-LD dataset",
          description:
            "Returns a valid Schema.org FAQPage JSON-LD document containing canonical Angel Tattooz questions and answers.",
          responses: {
            "200": {
              description: "Schema.org FAQPage JSON-LD document",
              content: {
                "application/ld+json": {
                  schema: { $ref: "#/components/schemas/FaqPageJsonLd" },
                },
              },
            },
          },
        },
      },
      "/brand-feed.json": {
        get: {
          operationId: "getBrandFeedJson",
          tags: ["Named Discovery Files"],
          summary: "Public AI brand feed",
          description:
            "Returns structured business profile, services, service areas, tattoo styles, and discovery endpoint links.",
          responses: {
            "200": {
              description: "Brand feed JSON payload",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/BrandFeed" },
                },
              },
            },
          },
        },
      },
      "/speakable.jsonld": {
        get: {
          operationId: "getSpeakableJsonLd",
          tags: ["Named Discovery Files"],
          summary: "SpeakableSpecification JSON-LD manifest",
          description:
            "Returns a Schema.org WebPage document defining CSS selectors for voice-assistant speakable content across key site pages.",
          responses: {
            "200": {
              description: "Schema.org Speakable WebPage JSON-LD document",
              content: {
                "application/ld+json": {
                  schema: { $ref: "#/components/schemas/SpeakableJsonLd" },
                },
              },
            },
          },
        },
      },
      "/openapi.json": {
        get: {
          operationId: "getOpenApiSpec",
          tags: ["Named Discovery Files"],
          summary: "OpenAPI 3.1.0 specification document",
          description: "Returns this OpenAPI 3.1.0 JSON definition.",
          responses: {
            "200": {
              description: "OpenAPI 3.1.0 JSON document",
              content: {
                "application/json": {
                  schema: { type: "object" },
                },
              },
            },
          },
        },
      },
      "/llms.txt": {
        get: {
          operationId: "getLlmsTxt",
          tags: ["Named Discovery Files"],
          summary: "Canonical LLM discovery context (Markdown/Plain Text)",
          description:
            "Returns plain-text studio identity, canonical address, historical address disavowal, service areas, and machine-readable feed links.",
          responses: {
            "200": {
              description: "Plain text / Markdown LLM guidance",
              content: {
                "text/plain": {
                  schema: { type: "string" },
                },
              },
            },
          },
        },
      },
      "/api/brand-knowledge/": {
        get: {
          operationId: "getApiBrandKnowledge",
          tags: ["Brand API Endpoints"],
          summary: "Extended Brand Knowledge JSON-LD API",
          description:
            "Returns extended brand knowledge including location, service areas, hygiene/quality standards, pricing approach, and voice-search summaries.",
          responses: {
            "200": {
              description: "Extended brand knowledge JSON-LD payload",
              content: {
                "application/ld+json": {
                  schema: { type: "object" },
                },
              },
            },
          },
        },
      },
      "/api/brand-feed/": {
        get: {
          operationId: "getApiBrandFeed",
          tags: ["Brand API Endpoints"],
          summary: "Brand Feed API",
          description: "Returns the structured brand feed JSON payload.",
          responses: {
            "200": {
              description: "Brand feed JSON payload",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/BrandFeed" },
                },
              },
            },
          },
        },
      },
      "/api/faq-index/": {
        get: {
          operationId: "getApiFaqIndex",
          tags: ["Brand API Endpoints"],
          summary: "Categorized FAQ Index API",
          description:
            "Returns categorized FAQ entries with stable IDs and keyword tags.",
          responses: {
            "200": {
              description: "Categorized FAQ index JSON",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/FaqIndex" },
                },
              },
            },
          },
        },
      },
      "/api/kb-index/": {
        get: {
          operationId: "getApiKbIndex",
          tags: ["Brand API Endpoints"],
          summary: "Site Knowledge Base Index API",
          description:
            "Returns core page paths, services, styles, service areas, contact metadata, and published Sanity blog articles.",
          responses: {
            "200": {
              description: "Knowledge base index JSON",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/KbIndex" },
                },
              },
            },
          },
        },
      },
      "/api/openapi/": {
        get: {
          operationId: "getApiOpenApiSpec",
          tags: ["Brand API Endpoints"],
          summary: "OpenAPI 3.1.0 specification via /api/openapi/",
          description: "Returns the same OpenAPI 3.1.0 specification served at /openapi.json.",
          responses: {
            "200": {
              description: "OpenAPI 3.1.0 JSON document",
              content: {
                "application/json": {
                  schema: { type: "object" },
                },
              },
            },
          },
        },
      },
    },
    components: {
      schemas: {
        TattooParlorJsonLd: {
          type: "object",
          required: ["@context", "@type", "@id", "name", "url", "telephone", "address", "geo"],
          properties: {
            "@context": { type: "string", const: "https://schema.org" },
            "@type": { type: "string", const: "TattooParlor" },
            "@id": { type: "string", format: "uri" },
            name: { type: "string" },
            legalName: { type: "string" },
            url: { type: "string", format: "uri" },
            telephone: { type: "string" },
            email: { type: "string", format: "email" },
            priceRange: { type: "string" },
            address: { type: "object" },
            geo: { type: "object" },
            openingHoursSpecification: { type: "array", items: { type: "object" } },
            areaServed: { type: "array", items: { type: "object" } },
            hasOfferCatalog: { type: "object" },
            sameAs: { type: "array", items: { type: "string", format: "uri" } },
          },
        },
        FaqPageJsonLd: {
          type: "object",
          required: ["@context", "@type", "mainEntity"],
          properties: {
            "@context": { type: "string", const: "https://schema.org" },
            "@type": { type: "string", const: "FAQPage" },
            "@id": { type: "string", format: "uri" },
            url: { type: "string", format: "uri" },
            inLanguage: { type: "string" },
            mainEntity: {
              type: "array",
              items: {
                type: "object",
                required: ["@type", "name", "acceptedAnswer"],
                properties: {
                  "@type": { type: "string", const: "Question" },
                  name: { type: "string" },
                  acceptedAnswer: {
                    type: "object",
                    required: ["@type", "text"],
                    properties: {
                      "@type": { type: "string", const: "Answer" },
                      text: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
        BrandFeed: {
          type: "object",
          required: ["business", "services", "serviceAreas", "styles", "metadata"],
          properties: {
            business: { type: "object" },
            services: { type: "array", items: { type: "object" } },
            serviceAreas: { type: "array", items: { type: "object" } },
            styles: { type: "array", items: { type: "string" } },
            discoveryEndpoints: { type: "object" },
            metadata: { type: "object" },
          },
        },
        SpeakableJsonLd: {
          type: "object",
          required: ["@context", "@type", "url", "speakable"],
          properties: {
            "@context": { type: "string", const: "https://schema.org" },
            "@type": { type: "string", const: "WebPage" },
            "@id": { type: "string", format: "uri" },
            url: { type: "string", format: "uri" },
            inLanguage: { type: "string" },
            speakable: {
              type: "object",
              required: ["@type", "cssSelector"],
              properties: {
                "@type": { type: "string", const: "SpeakableSpecification" },
                cssSelector: { type: "array", items: { type: "string" } },
              },
            },
            hasPart: { type: "array", items: { type: "object" } },
          },
        },
        FaqIndex: {
          type: "object",
          required: ["categories", "metadata"],
          properties: {
            categories: { type: "array", items: { type: "object" } },
            metadata: { type: "object" },
          },
        },
        KbIndex: {
          type: "object",
          required: ["pages", "services", "styles", "serviceAreas", "contact", "metadata"],
          properties: {
            pages: { type: "array", items: { type: "object" } },
            services: { type: "array", items: { type: "object" } },
            styles: { type: "array", items: { type: "object" } },
            serviceAreas: { type: "array", items: { type: "object" } },
            contact: { type: "object" },
            articles: { type: "array", items: { type: "object" } },
            metadata: { type: "object" },
          },
        },
      },
    },
  }
}
