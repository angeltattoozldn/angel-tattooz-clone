import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SchemaScript } from "@/components/schema-script"
import {
  generateBreadcrumbs,
  generateFAQSchema,
  generateImageGallerySchema,
  generateServiceSchema,
} from "@/lib/schema"
import type { LandingPage } from "@/config/landing-pages.config"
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

export function landingUrl(page: LandingPage) {
  return `${BASE}/${page.section}/${page.slug}/`
}

export function landingMetadata(page: LandingPage): Metadata {
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: landingUrl(page) },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: landingUrl(page),
      type: "website",
      images: [{ url: `${BASE}${page.heroImage.src}`, alt: page.heroImage.alt }],
    },
  }
}

export function LandingPageView({ page }: { page: LandingPage }) {
  const sectionLabel = page.section === "styles" ? "Styles" : "Services"
  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: BASE },
    { name: sectionLabel, url: `${BASE}/${page.section}/` },
    { name: page.name },
  ])
  const serviceSchema = generateServiceSchema({
    name: `${page.name} Tattoos`,
    description: page.metaDescription,
    area: "North London",
  })
  const faqSchema = generateFAQSchema(page.faqs)
  const imageGallerySchema = generateImageGallerySchema({
    pageUrl: landingUrl(page),
    name: `${page.name} Tattoo Portfolio — Angel Tattooz`,
    description: page.metaDescription,
    images: [
      { src: page.heroImage.src, alt: page.heroImage.alt, name: `${page.name} featured studio piece` },
      ...page.gallery.map((img) => ({ src: img.src, alt: img.alt, name: img.alt })),
    ],
  })
  const loc = `landing_${page.slug}`

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-white">
      <SchemaScript schema={breadcrumbSchema} />
      <SchemaScript schema={serviceSchema} />
      <SchemaScript schema={faqSchema} />
      {imageGallerySchema && <SchemaScript schema={imageGallerySchema} />}
      <SiteHeader />
      <main className="flex-1">
        <LandingHero eyebrow={page.eyebrow} title={page.h1} intro={page.intro} image={page.heroImage} location={loc} />
        {page.sections.map((s) => (
          <ProseSection key={s.heading} heading={s.heading} paragraphs={s.paragraphs} />
        ))}
        <ChecklistPair
          leftHeading={`${page.name} suits`}
          left={page.suitedFor}
          rightHeading="Good to know before you book"
          right={page.thingsToKnow}
        />
        <ImageSlots heading={`${page.name} work from the studio`} images={page.gallery} />
        <PricingGuide mode={page.pricing.mode} note={page.pricing.note} />
        <FaqSection faqs={page.faqs} heading={`${page.name} tattoo FAQs`} />
        <StudioInfoCard />
        <RelatedLinks links={page.related} />
        <CtaBand
          heading="Ready to talk about your tattoo?"
          text="Book a consultation and tell us what you have in mind. We will help you plan the design, size and placement."
          location={loc}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
