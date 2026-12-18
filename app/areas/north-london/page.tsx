import type { Metadata } from "next"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SchemaScript } from "@/components/schema-script"
import { generateBreadcrumbs, generateFAQSchema, generateServiceSchema } from "@/lib/schema"
import { SERVICE_AREAS } from "@/config/service-areas.config"
import { businessConfig } from "@/config/business.config"
import {
  LandingHero,
  ProseSection,
  FaqSection,
  RelatedLinks,
  StudioInfoCard,
  CtaBand,
} from "@/components/landing/landing-blocks"

const BASE = "https://www.angeltattooz.co.uk"
const url = `${BASE}/areas/north-london/`
const title = "Tattoo Studio in North London | Angel Tattooz Cockfosters"
const description =
  "Angel Tattooz is a North London tattoo studio at Station Parade, Cockfosters, next to Cockfosters Underground. Custom, realism, fine-line and cover-up tattoos. Book a consultation."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    type: "website",
    images: [{ url: `${BASE}/images/home/Angle-Tattooz-Website-Hero-Image.webp`, alt: "Angel Tattooz tattoo studio, North London" }],
  },
}

const faqs = [
  {
    question: "Where is your North London tattoo studio?",
    answer:
      "Angel Tattooz is at Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL, directly adjacent to Cockfosters Underground Station and Costa Coffee.",
  },
  {
    question: "Which North London areas do you serve?",
    answer:
      "We welcome clients from Cockfosters, Barnet, Southgate, Enfield, Potters Bar, Finchley and further across Hertsmere and Hertfordshire. See the list above for directions from each area.",
  },
  {
    question: "What are your opening hours?",
    answer: `${businessConfig.hours.display}. ${businessConfig.walkInNote}`,
  },
  {
    question: "What tattoo styles do you offer?",
    answer:
      "Custom design, black and grey realism, micro-realism, fine line, Japanese, tribal, portrait and pet tattoos, memorial tattoos, small and minimalist tattoos, and cover-ups.",
  },
  {
    question: "How do I book a consultation?",
    answer:
      "Use our online booking form, message us on WhatsApp or call the studio. A £50 deposit is required to book in for a tattoo.",
  },
]

const styleLinks = [
  { label: "Custom tattoo design", href: "/services/custom-tattoo-design/" },
  { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
  { label: "Micro-realism", href: "/styles/micro-realism/" },
  { label: "Fine-line tattoos", href: "/styles/fine-line/" },
  { label: "Japanese", href: "/styles/japanese/" },
  { label: "Tribal", href: "/styles/tribal/" },
  { label: "Portrait & pet tattoos", href: "/styles/portrait-and-pet-tattoos/" },
  { label: "Memorial tattoos", href: "/styles/memorial-tattoos/" },
  { label: "Small & minimalist tattoos", href: "/styles/small-minimalist-tattoos/" },
  { label: "Cover-up tattoos", href: "/services/cover-up-tattoos/" },
  { label: "Meet the studio team", href: "/studio-team/" },
]

export default function NorthLondonPage() {
  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: BASE },
    { name: "Areas", url: `${BASE}/areas-we-serve/` },
    { name: "North London" },
  ])
  const serviceSchema = generateServiceSchema({
    name: "Tattoo Studio Services in North London",
    description,
    area: "North London",
  })
  const faqSchema = generateFAQSchema(faqs)

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-white">
      <SchemaScript schema={breadcrumbSchema} />
      <SchemaScript schema={serviceSchema} />
      <SchemaScript schema={faqSchema} />
      <SiteHeader />
      <main className="flex-1">
        <LandingHero
          eyebrow="North London"
          title="Tattoo Studio in North London"
          intro="Angel Tattooz is a North London tattoo studio on Station Parade in Cockfosters, right next to Cockfosters Underground Station. We welcome clients from across Barnet, Southgate, Enfield, Finchley and Potters Bar for custom, realism, fine-line and cover-up tattoos."
          image={{
            src: "/images/home/Angle-Tattooz-Website-Hero-Image.webp",
            alt: "Angel Tattooz tattoo studio in Cockfosters, North London",
          }}
          location="north_london"
        />

        <ProseSection
          heading="A studio on the Cockfosters end of the Piccadilly line"
          paragraphs={[
            "Our studio is at Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL, directly next to Cockfosters Underground Station and Costa Coffee, so it is simple to reach by tube, bus or car from across North London.",
            "Everything starts with a conversation. Tell us what you have in mind and we will help you plan the design, size and placement, whether it is a first small tattoo or a larger custom piece.",
          ]}
        />

        {/* Areas hub — generated from the shared service-area config */}
        <section className="px-4 py-10">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 font-hey text-[32px] leading-tight text-[#FAD5E6] md:text-[40px]">
              Where our clients come from
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICE_AREAS.map((area) => (
                <li key={area.slug}>
                  <Link
                    href={`/areas/${area.slug}/`}
                    className="block h-full rounded-lg border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-[#D4C59D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D]"
                  >
                    <h3 className="text-lg font-semibold text-[#FAD5E6]">{area.name}</h3>
                    <p className="mt-1 text-sm text-white/70">
                      {area.travelTime ?? area.distance} from {area.nearestStation}
                    </p>
                    <p className="mt-3 text-sm text-[#D4C59D]">Directions from {area.name} →</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <RelatedLinks heading="Styles and services" links={styleLinks} />

        <section className="px-4 py-6">
          <div className="mx-auto max-w-3xl text-[15px] text-white/80">
            <p>
              Popular with Barnet clients:{" "}
              <Link href="/areas/barnet/fine-line-tattoos/" className="underline hover:text-[#FAD5E6]">
                fine-line tattoos in Barnet
              </Link>{" "}
              and{" "}
              <Link href="/areas/barnet/cover-up-tattoos/" className="underline hover:text-[#FAD5E6]">
                cover-up tattoos in Barnet
              </Link>
              .
            </p>
          </div>
        </section>

        <FaqSection faqs={faqs} heading="North London tattoo studio FAQs" />
        <StudioInfoCard />
        <CtaBand
          heading="Book your North London tattoo consultation"
          text="Tell us about your idea and we will help you plan it. Book online, message us on WhatsApp or call the studio."
          location="north_london"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
