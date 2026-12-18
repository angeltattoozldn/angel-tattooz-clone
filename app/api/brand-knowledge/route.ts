import { BUSINESS_CONFIG, getFullAddress } from "@/config/business.config"
import { SERVICE_AREAS } from "@/config/service-areas.config"
import { getStructuredPriceSpecifications } from "@/lib/schema"
import { NextResponse } from "next/server"

export async function GET() {
  const brandKnowledge = {
    "@context": "https://schema.org",
    "@type": "TattooParlor",
    name: BUSINESS_CONFIG.businessName,
    description:
      "Premium tattoo studio in North London specializing in custom tattoo designs, black & gray, color tattoos, cover-ups, and all tattoo styles. Experienced artists with 15+ years of craft.",

    businessInfo: {
      established: "2010",
      type: "Tattoo Studio",
      specialty: [
        "Custom Tattoo Design",
        "Black & Gray Tattoos",
        "Color Tattoos",
        "Cover-Up Tattoos",
        "Fine Line Work",
      ],
      philosophy:
        "We believe in creating personalized, high-quality tattoos that tell your unique story. Every client receives individual attention and custom artwork tailored to their vision.",
    },

    location: {
      address: {
        streetAddress: BUSINESS_CONFIG.address.street,
        addressLocality: `${BUSINESS_CONFIG.address.locality}, ${BUSINESS_CONFIG.address.city}`,
        addressRegion: BUSINESS_CONFIG.address.region,
        postalCode: BUSINESS_CONFIG.address.postcode,
        addressCountry: BUSINESS_CONFIG.address.country,
        fullAddress: getFullAddress(),
      },
      landmark: "Minutes' walk from Cockfosters Underground Station, right next door to Costa Coffee on Station Parade.",
      parking: BUSINESS_CONFIG.parking,
      contact: BUSINESS_CONFIG.contact,
      geo: {
        latitude: BUSINESS_CONFIG.geo.latitude,
        longitude: BUSINESS_CONFIG.geo.longitude,
      },
      plusCode: "JVX3+83 Barnet, United Kingdom",
      googleMapsUrl: "https://maps.app.goo.gl/aUofWWXSFmsiukHt5",
      openingHours: BUSINESS_CONFIG.openingHours,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "11:30",
          closes: "18:30",
        },
      ],
    },

    serviceAreas: SERVICE_AREAS.map((area) => ({
      name: area.name,
      distance: area.distance,
      travelTime: area.travelTime,
      transport: area.transport,
    })),

    services: [
      {
        name: "Custom Tattoo Design",
        description:
          "Bespoke tattoo designs created specifically for you. Our artists work closely with clients to bring their unique vision to life.",
        process: [
          "Consultation to discuss your ideas",
          "Custom design creation by experienced artist",
          "Design revisions until you're completely satisfied",
          "Professional tattooing session",
          "Comprehensive aftercare support",
        ],
      },
      {
        name: "Black & Gray Tattoos",
        description:
          "Classic black and gray tattoos with incredible depth and shading. Perfect for realism, portraits, and timeless designs.",
      },
      {
        name: "Color Tattoos",
        description:
          "Vibrant color tattoos using premium inks. From watercolor to traditional bold colors, we bring your colorful vision to life.",
      },
      {
        name: "Cover-Up Tattoos",
        description:
          "Expert cover-up services to transform unwanted tattoos into beautiful new artwork. We specialize in creative solutions for challenging cover-ups.",
      },
      {
        name: "Fine Line Tattoos",
        description:
          "Delicate fine line work for minimalist and detailed designs. Perfect for subtle, elegant tattoos.",
      },
    ],

    standards: {
      hygiene: [
        "Single-use, sterile needles for every client",
        "Autoclave sterilization of all reusable equipment",
        "Premium quality inks from trusted suppliers",
        "Clean, sanitized studio environment maintained to highest standards",
        "Fully licensed and insured professional artists",
      ],
      quality: [
        "15+ years of professional tattooing experience",
        "Experienced artists specializing in multiple styles",
        "Custom artwork for every client",
        "Premium equipment and inks",
        "Touch-up support within first year",
      ],
    },

    pricing: {
      minimum: BUSINESS_CONFIG.pricing.minimum,
      hourly: BUSINESS_CONFIG.pricing.hourly,
      daily: BUSINESS_CONFIG.pricing.daily,
      deposit: BUSINESS_CONFIG.pricing.deposit,
      approach: "Transparent pricing depending on style and detail: minimum £60–£80, hourly £80–£130, daily £450–£750",
      consultations: "Consultations with detailed quotes provided",
      deposits: "£50 deposit required to secure your appointment (deducted from final cost)",
      touchUps: "Touch-up support within first year for work done at our studio",
      priceSpecifications: getStructuredPriceSpecifications(),
    },

    clientExperience: {
      firstTimeClients:
        "We specialize in making first-time clients comfortable. Detailed explanations, patient artists, and comprehensive guidance throughout the process.",
      consultation:
        "Consultations where we discuss your vision, provide professional advice, and create a custom plan for your tattoo.",
      aftercare:
        "Comprehensive aftercare instructions, recommended products, and ongoing support via phone, WhatsApp, or email.",
    },

    commonQuestions: {
      "Does it hurt?":
        "Pain levels vary by individual and placement. Most describe it as scratching or burning. Areas with more flesh are less painful than bony areas.",
      "How much does it cost?":
        "Minimum charge is £60–£80, hourly rate is £80–£130, and full-day sessions are £450–£750 depending on style and detail, with a £50 deposit required to secure your appointment.",
      "Where can I park?":
        "Pay and display parking is available directly outside on Station Parade (free on Sundays), plus free parking on nearby side roads.",
      "How long does it take to heal?": "Surface healing takes 2-3 weeks, complete healing 3-4 months.",
      "Can I bring my own design?": "Yes! We work with your reference images to create the perfect custom tattoo.",
    },

    voiceSearchOptimized: {
      "tattoo studio near me": `Angel Tattooz is located in ${BUSINESS_CONFIG.primaryAddress.area}, serving ${SERVICE_AREAS.slice(
        0,
        4,
      )
        .map((a) => a.name)
        .join(", ")} and North London.`,
      "best tattoo artist North London":
        "Angel Tattooz features experienced artists with 15+ years experience specializing in custom designs, realism, traditional, and all tattoo styles.",
      "how much does a tattoo cost":
        "Minimum charge is £60–£80, hourly rate is £80–£130, and daily rate is £450–£750 depending on style and detail, with a £50 deposit to secure your booking.",
      "parking near angel tattooz":
        "Pay and display parking is available outside on Station Parade (free on Sundays), and parking is free on nearby side roads.",
      "tattoo studio open weekends": `Angel Tattooz is open Monday to Sunday, ${BUSINESS_CONFIG.openingHours.sunday}, including Saturdays and Sundays.`,
    },

    metadata: {
      lastUpdated: new Date().toISOString(),
      version: "1.0",
      language: "en-GB",
      region: "North London, UK",
    },
  }

  return NextResponse.json(brandKnowledge, {
    headers: {
      "Content-Type": "application/ld+json",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  })
}
