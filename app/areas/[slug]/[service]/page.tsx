import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SchemaScript } from "@/components/schema-script"
import {
  generateBreadcrumbs,
  generateFAQSchema,
  generateImageGallerySchema,
  generateServiceSchema,
} from "@/lib/schema"
import { getServiceAreaBySlug } from "@/config/service-areas.config"
import { AREA_SERVICE_PAGES, getAreaServicePage } from "@/config/area-service-pages.config"
import {
  LandingHero,
  ProseSection,
  ChecklistPair,
  ImageSlots,
  PricingGuide,
  FaqSection,
  RelatedLinks,
  StudioInfoCard,
  CtaBand,
} from "@/components/landing/landing-blocks"

const BASE = "https://www.angeltattooz.co.uk"

// Only the pages defined in config exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return AREA_SERVICE_PAGES.map((p) => ({ slug: p.areaSlug, service: p.serviceSlug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; service: string }>
}): Promise<Metadata> {
  const { slug, service } = await params
  const page = getAreaServicePage(slug, service)
  if (!page) return { title: "Page Not Found" }
  const url = `${BASE}/areas/${slug}/${service}/`
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: "website",
      images: [{ url: `${BASE}${page.heroImage.src}`, alt: page.heroImage.alt }],
    },
  }
}

export default async function AreaServicePage({ params }: { params: Promise<{ slug: string; service: string }> }) {
  const { slug, service } = await params
  const page = getAreaServicePage(slug, service)
  const area = getServiceAreaBySlug(slug)
  if (!page || !area) notFound()

  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: BASE },
    { name: "North London", url: `${BASE}/areas/north-london/` },
    { name: area.name, url: `${BASE}/areas/${slug}/` },
    { name: page.serviceName },
  ])
  const serviceSchema = generateServiceSchema({
    name: `${page.serviceName} for ${area.name}`,
    description: page.metaDescription,
    area: area.name,
  })
  const faqSchema = generateFAQSchema(page.faqs)
  const imageGallerySchema = generateImageGallerySchema({
    pageUrl: `${BASE}/areas/${slug}/${service}/`,
    name: `${page.serviceName} for ${area.name} — Studio Work`,
    description: page.metaDescription,
    images: [
      { src: page.heroImage.src, alt: page.heroImage.alt, name: `${page.serviceName} in ${area.name}` },
      ...page.gallery.map((img) => ({ src: img.src, alt: img.alt, name: img.alt })),
    ],
  })
  const loc = `area_${slug}_${service}`

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-white">
      <SchemaScript schema={breadcrumbSchema} />
      <SchemaScript schema={serviceSchema} />
      <SchemaScript schema={faqSchema} />
      {imageGallerySchema && <SchemaScript schema={imageGallerySchema} />}
      <SiteHeader />
      <main className="flex-1">
        <LandingHero
          eyebrow={`${area.name} · Angel Tattooz`}
          title={page.h1}
          intro={page.intro}
          image={page.heroImage}
          location={loc}
        />

        {/* Local access: facts come from the shared service-area config */}
        <section className="px-4 py-10">
          <div className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-white/[0.03] p-6">
            <h2 className="mb-3 text-xl font-semibold text-[#FAD5E6]">Getting to us from {area.name}</h2>
            <p className="text-[15px] leading-relaxed text-white/85">{area.description}</p>
            <p className="mt-3 text-sm text-white/70">
              {area.transport.tube} {area.transport.car ? `By car: ${area.transport.car}.` : ""}
            </p>
            <p className="mt-3 text-sm">
              <Link href={`/areas/${slug}/`} className="underline hover:text-[#FAD5E6]">
                Full directions for {area.name}
              </Link>
            </p>
          </div>
        </section>

        {page.sections.map((s) => (
          <ProseSection key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
        ))}

        <section className="px-4 pb-2">
          <div className="mx-auto max-w-3xl">
            <Link
              href={page.canonicalServiceHref}
              className="inline-block rounded-full border border-[#D4C59D]/60 px-4 py-2 text-sm text-[#FAD5E6] hover:border-[#D4C59D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D]"
            >
              {page.canonicalServiceLabel} →
            </Link>
          </div>
        </section>

        <ChecklistPair
          leftHeading={`${page.serviceName} suit`}
          left={page.suitedFor}
          rightHeading="Good to know before you book"
          right={page.thingsToKnow}
        />
        <ImageSlots heading="Recent studio work" images={page.gallery} />
        <PricingGuide mode={page.pricing.mode} note={page.pricing.note} />
        <FaqSection faqs={page.faqs} heading={`${page.serviceName} in ${area.name}: FAQs`} />
        <StudioInfoCard />
        <RelatedLinks links={page.related} />
        <CtaBand
          heading="Ready to book?"
          text={`Book a consultation and we will talk through your ${page.serviceName.toLowerCase()} idea, size and placement.`}
          location={loc}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
