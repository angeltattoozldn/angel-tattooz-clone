import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SchemaScript } from "@/components/schema-script"
import {
  generateBreadcrumbs,
  generateFAQSchema,
  generateImageGallerySchema,
  generateServiceSchema,
} from "@/lib/schema"
import { BUSINESS_CONFIG } from "@/config/business.config"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Wand2, Shield, EyeOff } from "lucide-react"

const PAGE_URL = "https://www.angeltattooz.co.uk/services/cover-up-tattoos/"

export const metadata: Metadata = {
  title: { absolute: "Cover-Up Tattoos London | Expert Tattoo Cover-Ups | Angel Tattooz" },
  description:
    "Specialist cover-up tattoos in Cockfosters, North London. Transform old, faded, or unwanted tattoos into bespoke custom artwork without laser removal. Book an assessment.",
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Cover-Up Tattoos London | Expert Tattoo Cover-Ups | Angel Tattooz",
    description:
      "Specialist cover-up tattoos in Cockfosters, North London. Transform old, faded, or unwanted tattoos into bespoke custom artwork.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "https://www.angeltattooz.co.uk/images/home/Cover-Up-Tattoos.webp",
        alt: "Cover-up tattoo transformation work at Angel Tattooz Cockfosters, North London",
      },
    ],
  },
}

const COVER_UP_IMAGES = [
  {
    src: "/images/home/Cover-Up-Tattoos.webp",
    alt: "Custom cover-up tattoo transformation by Angel Tattooz in Cockfosters, North London",
    name: "Cover-up tattoo transformation — Angel Tattooz",
  },
  {
    src: "/images/gallery/tattoo-face-cover-up-art-design.webp",
    alt: "Face cover-up tattoo transformation completed at Angel Tattooz",
    name: "Face cover-up tattoo transformation",
  },
  {
    src: "/images/gallery/tattoo-graphic-lion-arm-art-design.webp",
    alt: "Black and grey lion forearm tattoo with bold shading suitable for cover-up work",
    name: "Black and grey lion forearm cover-up style tattoo",
  },
]

export default function CoverUpTattoosPage() {
  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: "https://www.angeltattooz.co.uk/" },
    { name: "Services", url: "https://www.angeltattooz.co.uk/services/" },
    { name: "Cover-Up Tattoos" },
  ])

  const serviceSchema = generateServiceSchema({
    name: "Cover-Up Tattoos",
    description:
      "Specialist custom tattoo cover-ups and reworks in Cockfosters, North London. Strategic shading and custom artwork to conceal old, faded, or unwanted ink.",
    area: "North London",
  })

  const faqs = [
    {
      question: "Can any tattoo be covered up?",
      answer:
        "Most tattoos can be covered, depending on the size, darkness, and placement of the original tattoo. We offer a dedicated consultation to evaluate your existing ink and discuss realistic cover-up options.",
    },
    {
      question: "Can dark, heavy black tattoos be covered successfully?",
      answer:
        "Yes. By strategically using depth, contrast, textures, and anatomical flow—such as Japanese irezumi motifs, dark floral elements, or heavy black and grey realism—we can mask existing ink cleanly.",
    },
    {
      question: "Do I need laser tattoo removal before getting a cover-up?",
      answer:
        "In the vast majority of cases, no. Our artists design concealment artwork tailored to the shape and density of your old ink, helping many clients avoid months of laser sessions.",
    },
    {
      question: "Will the old tattoo show through?",
      answer:
        "A well-planned cover-up uses strategic design, shading, and colour placement to hide or integrate the old tattoo so the original ink does not distract once fully healed.",
    },
    {
      question: "Do cover-ups need to be larger than the original?",
      answer:
        "Generally, yes. Cover-ups typically need to be somewhat larger than the original ink so the new composition has enough shading, contrast, and visual flow to conceal old lines.",
    },
    {
      question: "How much does a cover-up tattoo cost?",
      answer: `Cover-ups are quoted individually at consultation based on size, darkness, and detail. Studio guide pricing is minimum ${BUSINESS_CONFIG.pricing.minimum}, hourly ${BUSINESS_CONFIG.pricing.hourly}, and full-day ${BUSINESS_CONFIG.pricing.daily}, with a ${BUSINESS_CONFIG.pricing.deposit} deposit required to secure your appointment.`,
    },
  ]

  const faqSchema = generateFAQSchema(faqs)
  const imageGallerySchema = generateImageGallerySchema({
    pageUrl: PAGE_URL,
    name: "Angel Tattooz Cover-Up Tattoo Portfolio",
    description: "Examples of custom cover-up and bold concealment tattooing at Angel Tattooz in Cockfosters, North London.",
    images: COVER_UP_IMAGES,
  })

  return (
    <div className="flex flex-col min-h-screen bg-[#121212] text-zinc-100">
      <SchemaScript schema={breadcrumbSchema} />
      <SchemaScript schema={serviceSchema} />
      <SchemaScript schema={faqSchema} />
      {imageGallerySchema && <SchemaScript schema={imageGallerySchema} />}
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative py-24 px-4 bg-linear-to-b from-black via-zinc-950 to-[#121212] border-b border-white/10 text-center">
          <div className="container mx-auto max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4C59D]/10 text-[#D4C59D] border border-[#D4C59D]/30 text-xs font-semibold tracking-wider uppercase mb-6">
              <Wand2 className="w-4 h-4" /> Specialist Cover-Up Studio · North London
            </span>
            <h1 className="text-4xl md:text-6xl font-hey text-[#FAD5E6] leading-tight mb-6">
              Expert Cover-Up Tattoos in London
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed mb-8 font-sans">
              Don&apos;t live with a tattoo you no longer love. At Angel Tattooz in Cockfosters, we transform old, faded, or unwanted ink into bespoke custom artwork designed specifically around your existing tattoo.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="bg-[#D4C59D] hover:bg-white text-zinc-950 font-semibold px-8 py-6 text-base">
                <Link href="/bookings/">Book Cover-Up Assessment</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 hover:bg-white/10 text-white px-8 py-6 text-base">
                <Link href="/gallery/">View Studio Portfolio</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Concealment Approach */}
        <section className="py-16 px-4 bg-[#121212]">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-hey text-[#FAD5E6] text-center mb-12">
              Our Cover-Up &amp; Rework Approach
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-xl bg-zinc-900/60 border border-white/10">
                <EyeOff className="w-10 h-10 text-[#D4C59D] mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Total Concealment</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Strategic ink saturation, shading, and texture that cleanly masks old lines without muddying the fresh artwork.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-zinc-900/60 border border-white/10">
                <Wand2 className="w-10 h-10 text-[#D4C59D] mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Bespoke Design</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Every cover-up is custom drawn around your existing ink shape and placement to turn problem areas into a piece you want to show off.
                </p>
              </div>
              <div className="p-8 rounded-xl bg-zinc-900/60 border border-white/10">
                <Shield className="w-10 h-10 text-[#D4C59D] mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">Honest Assessment</h3>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  Send a photo or visit Studio A in Cockfosters so we can give honest advice on size, style, and whether laser lightening is ever needed.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Preview */}
        <section className="py-12 px-4 bg-[#121212]">
          <div className="container mx-auto max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-hey text-[#FAD5E6] text-center mb-8">
              Studio Cover-Up &amp; Concealment Work
            </h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {COVER_UP_IMAGES.map((img) => (
                <div key={img.src} className="relative aspect-[4/5] rounded-xl overflow-hidden border border-white/10 bg-zinc-900">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="mt-8 p-6 rounded-xl bg-zinc-900/60 border border-white/10 text-sm text-zinc-300 leading-relaxed">
              <p>
                <strong className="text-white">Guide pricing:</strong> {BUSINESS_CONFIG.pricing.summary}
              </p>
              <p className="mt-2">
                Visiting from Barnet? See our dedicated{" "}
                <Link href="/areas/barnet/cover-up-tattoos/" className="text-[#D4C59D] underline hover:text-white">
                  Cover-Up Tattoos for Barnet
                </Link>{" "}
                page for local directions and Barnet client guidance.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 px-4 bg-zinc-950/60 border-t border-white/5">
          <div className="container mx-auto max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-hey text-[#FAD5E6] text-center mb-10">
              Cover-Up Tattoo FAQs
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`faq-${index}`}>
                  <AccordionTrigger className="text-left text-white">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-zinc-300 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  )
}
