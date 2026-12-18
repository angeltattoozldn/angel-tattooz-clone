import type { Metadata } from "next"
import { SchemaScript } from "@/components/schema-script"
import { generateBreadcrumbs, generateImageGallerySchema } from "@/lib/schema"
import { GALLERY_HERO_IMAGE, GALLERY_ITEMS } from "@/config/gallery.config"

export const metadata: Metadata = {
  title: "Tattoo Gallery",
  description: "View our portfolio of custom tattoos by Angel Tattooz artists.",
  alternates: {
    canonical: "https://www.angeltattooz.co.uk/gallery/",
  },
}

export const revalidate = 3600 // Cache and revalidate once per hour

export default function Layout({ children }: { children: React.ReactNode }) {
  const breadcrumbSchema = generateBreadcrumbs([
    { name: "Home", url: "https://www.angeltattooz.co.uk/" },
    { name: "Gallery" },
  ])

  const imageGallerySchema = generateImageGallerySchema({
    pageUrl: "https://www.angeltattooz.co.uk/gallery/",
    name: "Angel Tattooz Custom Tattoo Portfolio Gallery",
    description:
      "Curated portfolio of custom fine-line, realism, cover-up, arm, leg, neck, back, and chest tattoos completed at Angel Tattooz in Cockfosters, North London.",
    images: [
      { src: GALLERY_HERO_IMAGE.src, alt: GALLERY_HERO_IMAGE.alt, name: "Angel Tattooz Gallery Hero" },
      ...GALLERY_ITEMS.map((item) => ({
        src: item.src,
        alt: item.title,
        name: item.title,
        category: item.category,
      })),
    ],
  })

  return (
    <>
      <SchemaScript schema={breadcrumbSchema} />
      {imageGallerySchema && <SchemaScript schema={imageGallerySchema} />}
      {children}
    </>
  )
}
