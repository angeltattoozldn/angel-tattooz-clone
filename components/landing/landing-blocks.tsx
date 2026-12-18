import Image from "next/image"
import Link from "next/link"
import { MapPin, Phone, Clock, MessageCircle, Car } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { TrackedContactLink } from "@/components/tracked-contact-link"
import { businessConfig, getFullAddress } from "@/config/business.config"
import { STATED_PRICING, type PricingMode } from "@/config/stated-pricing"
import type { LandingFaq, LandingImage } from "@/config/landing-pages.config"

/** Shared presentation blocks for landing pages. Server components unless noted. */

export const gold = "bg-[#D4C59D] text-zinc-950 hover:bg-white hover:text-black"
const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-[3px] px-8 py-3 text-[15px] font-semibold tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"

export function BookingCtas({ location, align = "start" }: { location: string; align?: "start" | "center" }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${align === "center" ? "justify-center" : ""}`}>
      <Link href="/bookings/" className={`${btnBase} ${gold}`} data-cta="book-consultation">
        Book a consultation
      </Link>
      <TrackedContactLink
        event="contact_whatsapp"
        location={location}
        href={businessConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btnBase} border border-[#D4C59D]/60 text-[#FAD5E6] hover:border-[#D4C59D] hover:bg-white/5`}
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp us
      </TrackedContactLink>
    </div>
  )
}

export function LandingHero({
  eyebrow,
  title,
  intro,
  image,
  location,
}: {
  eyebrow: string
  title: string
  intro: string
  image?: LandingImage
  location: string
}) {
  return (
    <section className="border-b border-white/5 bg-[#121212] px-4 py-16 md:py-24">
      <div className={`mx-auto grid max-w-6xl items-center gap-10 ${image ? "md:grid-cols-2" : ""}`}>
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#D4C59D]">{eyebrow}</p>
          <h1 className="font-hey text-[44px] leading-[1.05] text-[#FAD5E6] md:text-[64px] text-balance">{title}</h1>
          <p className="max-w-xl text-[16px] font-light leading-relaxed text-white/90">{intro}</p>
          <BookingCtas location={location} />
        </div>
        {image && (
          <div className="relative mx-auto aspect-4/5 w-full max-w-md overflow-hidden rounded-sm bg-black">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(max-width: 768px) 90vw, 448px"
              className="object-cover"
            />
          </div>
        )}
      </div>
    </section>
  )
}

export function ProseSection({ heading, paragraphs }: { heading: string; paragraphs: string[] }) {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-4 font-hey text-[32px] leading-tight text-[#FAD5E6] md:text-[40px]">{heading}</h2>
        <div className="space-y-4 text-[16px] font-light leading-relaxed text-white/85">
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ChecklistPair({
  leftHeading,
  left,
  rightHeading,
  right,
}: {
  leftHeading: string
  left: string[]
  rightHeading: string
  right: string[]
}) {
  const List = ({ heading, items }: { heading: string; items: string[] }) => (
    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
      <h2 className="mb-4 text-xl font-semibold text-[#FAD5E6]">{heading}</h2>
      <ul className="space-y-3 text-[15px] leading-relaxed text-white/85">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4C59D]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <section className="px-4 py-10">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <List heading={leftHeading} items={left} />
        <List heading={rightHeading} items={right} />
      </div>
    </section>
  )
}

export function ImageSlots({ heading, images }: { heading: string; images: LandingImage[] }) {
  if (!images.length) return null
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 font-hey text-[32px] leading-tight text-[#FAD5E6] md:text-[40px]">{heading}</h2>
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {images.map((img) => (
            <li key={img.src} className="relative aspect-3/4 overflow-hidden rounded-sm bg-black">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/60">
          More work in our <Link href="/gallery/" className="underline hover:text-[#FAD5E6]">tattoo gallery</Link>.
        </p>
      </div>
    </section>
  )
}

export function PricingGuide({ mode, note, heading = "Pricing guidance" }: { mode: PricingMode; note: string; heading?: string }) {
  const lines: string[] = [
    STATED_PRICING.minimum,
    STATED_PRICING.hourly,
    STATED_PRICING.daily,
  ]
  if (mode === "quote") lines.push(STATED_PRICING.customDesign)
  lines.push(STATED_PRICING.deposit)
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-lg border border-[#D4C59D]/30 bg-white/[0.03] p-6">
        <h2 className="mb-4 text-xl font-semibold text-[#FAD5E6]">{heading}</h2>
        <ul className="space-y-2 text-[15px] leading-relaxed text-white/90">
          {lines.map((l) => (
            <li key={l} className="flex gap-3">
              <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4C59D]" />
              <span>{l}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[15px] leading-relaxed text-white/80">{note}</p>
        <p className="mt-2 text-sm text-white/60">
          Full details on our <Link href="/faq/" className="underline hover:text-[#FAD5E6]">FAQ page</Link>.
        </p>
      </div>
    </section>
  )
}

export function FaqSection({ faqs, heading = "Frequently asked questions" }: { faqs: LandingFaq[]; heading?: string }) {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 font-hey text-[32px] leading-tight text-[#FAD5E6] md:text-[40px]">{heading}</h2>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={faq.question} value={`faq-${i}`} className="border-white/10">
              <AccordionTrigger className="faq-question text-left text-white">{faq.question}</AccordionTrigger>
              <AccordionContent className="faq-answer leading-relaxed text-white/75">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

export function RelatedLinks({ heading = "Related pages", links }: { heading?: string; links: Array<{ label: string; href: string }> }) {
  if (!links.length) return null
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-xl font-semibold text-[#FAD5E6]">{heading}</h2>
        <ul className="flex flex-wrap gap-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="inline-block rounded-full border border-white/15 px-4 py-2 text-sm text-white/90 transition-colors hover:border-[#D4C59D] hover:text-[#FAD5E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D]"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** NAP + hours exactly as configured in business.config.ts (single source of truth). */
export function StudioInfoCard({ heading = "Visit the studio" }: { heading?: string }) {
  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-lg border border-white/10 bg-white/[0.03] p-6">
        <h2 className="mb-4 text-xl font-semibold text-[#FAD5E6]">{heading}</h2>
        <ul className="space-y-3 text-[15px] text-white/90">
          <li className="flex gap-3">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D4C59D]" aria-hidden="true" />
            <span>
              <strong className="font-semibold">{businessConfig.name}</strong>, {getFullAddress()}
              <br />
              <span className="text-white/70">{businessConfig.address.landmark}</span>
            </span>
          </li>
          <li className="flex gap-3">
            <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#D4C59D]" aria-hidden="true" />
            <TrackedContactLink
              event="contact_call"
              location="landing_studio_card"
              href={`tel:${businessConfig.telephoneClean}`}
              className="underline-offset-4 hover:underline"
            >
              {businessConfig.telephone}
            </TrackedContactLink>
          </li>
          <li className="flex gap-3">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4C59D]" aria-hidden="true" />
            <span>{businessConfig.hours.display}</span>
          </li>
          <li className="flex gap-3">
            <Car className="mt-0.5 h-5 w-5 shrink-0 text-[#D4C59D]" aria-hidden="true" />
            <span>{businessConfig.parking.summary}</span>
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-white/70">{businessConfig.walkInNote}</p>
      </div>
    </section>
  )
}

export function CtaBand({ heading, text, location }: { heading: string; text: string; location: string }) {
  return (
    <section className="border-t border-white/5 px-4 py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
        <h2 className="font-hey text-[36px] leading-tight text-[#FAD5E6] md:text-[52px]">{heading}</h2>
        <p className="text-[16px] leading-relaxed text-white/85">{text}</p>
        <BookingCtas location={location} align="center" />
      </div>
    </section>
  )
}
