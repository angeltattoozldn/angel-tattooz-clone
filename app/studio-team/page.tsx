import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { SchemaScript } from "@/components/schema-script"
import { generateBreadcrumbs, generateFAQSchema } from "@/lib/schema"
import { studioTeamConfig as cfg } from "@/config/studio-team.config"
import { LandingHero, FaqSection, RelatedLinks, StudioInfoCard, CtaBand } from "@/components/landing/landing-blocks"

const BASE = "https://www.angeltattooz.co.uk"

export const metadata: Metadata = {
  title: { absolute: cfg.metaTitle },
  description: cfg.metaDescription,
  alternates: { canonical: `${BASE}/studio-team/` },
  openGraph: {
    title: cfg.metaTitle,
    description: cfg.metaDescription,
    url: `${BASE}/studio-team/`,
    type: "website",
    images: [{ url: `${BASE}${cfg.heroImage.src}`, alt: cfg.heroImage.alt }],
  },
}

export default function StudioTeamPage() {
  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: BASE },
    { name: "About", url: `${BASE}/about-us/` },
    { name: "Studio Team" },
  ])
  const faqSchema = generateFAQSchema(cfg.faqs)

  return (
    <div className="flex min-h-screen flex-col bg-[#121212] text-white">
      <SchemaScript schema={breadcrumbSchema} />
      <SchemaScript schema={faqSchema} />
      <SiteHeader />
      <main className="flex-1">
        <LandingHero eyebrow={cfg.eyebrow} title={cfg.h1} intro={cfg.intro} image={cfg.heroImage} location="studio_team" />

        <section className="px-4 py-10">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {cfg.principles.map((p) => (
              <div key={p.title} className="rounded-lg border border-white/10 bg-white/[0.03] p-6">
                <h2 className="mb-3 text-xl font-semibold text-[#FAD5E6]">{p.title}</h2>
                <p className="text-[15px] leading-relaxed text-white/85">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        <RelatedLinks heading="What the studio tattoos" links={cfg.specialisms} />

        {cfg.showMembers && cfg.members.length > 0 && (
          <section className="px-4 py-10">
            <div className="mx-auto max-w-6xl">
              <h2 className="mb-6 font-hey text-[32px] leading-tight text-[#FAD5E6] md:text-[40px]">Our artists</h2>
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cfg.members.map((m) => (
                  <li key={m.displayName} className="overflow-hidden rounded-lg border border-white/10 bg-white/[0.03]">
                    {m.image && (
                      <div className="relative aspect-4/5 bg-black">
                        <Image src={m.image.src} alt={m.image.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                      </div>
                    )}
                    <div className="p-5">
                      <h3 className="text-lg font-semibold text-[#FAD5E6]">{m.displayName}</h3>
                      {m.role && <p className="text-sm text-[#D4C59D]">{m.role}</p>}
                      {m.specialisms?.length ? <p className="mt-2 text-sm text-white/70">{m.specialisms.join(" · ")}</p> : null}
                      {m.bio && <p className="mt-3 text-[15px] leading-relaxed text-white/85">{m.bio}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <FaqSection faqs={cfg.faqs} heading="Studio team FAQs" />
        <StudioInfoCard />
        <section className="px-4 pb-6">
          <p className="mx-auto max-w-3xl text-sm text-white/60">
            Learn more <Link href="/about-us/" className="underline hover:text-[#FAD5E6]">about Angel Tattooz</Link> or see
            our <Link href="/gallery/" className="underline hover:text-[#FAD5E6]">gallery</Link>.
          </p>
        </section>
        <CtaBand
          heading="Meet us at the studio"
          text="Book a consultation and tell us about your idea. We will help you plan the design, size and placement."
          location="studio_team"
        />
      </main>
      <SiteFooter />
    </div>
  )
}
