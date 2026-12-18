import type { LandingFaq, LandingImage } from "@/config/landing-pages.config"
import type { PricingMode } from "@/config/stated-pricing"

/**
 * Area x service landing pages, served at /areas/<area>/<service>/.
 * Location facts (distance, stations, parking) come from config/service-areas.config.ts
 * at render time; only add copy here, do not restate transport claims.
 */

export interface AreaServicePage {
  areaSlug: string
  serviceSlug: string
  serviceName: string
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  heroImage: LandingImage
  sections: Array<{ heading: string; paragraphs: string[] }>
  suitedFor: string[]
  thingsToKnow: string[]
  pricing: { mode: PricingMode; note: string; studioToConfirm?: string }
  gallery: LandingImage[]
  faqs: LandingFaq[]
  /** Link to the existing canonical style / service page. */
  canonicalServiceHref: string
  canonicalServiceLabel: string
  related: Array<{ label: string; href: string }>
}

const G = "/images/gallery"

export const AREA_SERVICE_PAGES: AreaServicePage[] = [
  {
    areaSlug: "barnet",
    serviceSlug: "fine-line-tattoos",
    serviceName: "Fine-Line Tattoos",
    metaTitle: "Fine-Line Tattoos Barnet | Angel Tattooz Cockfosters",
    metaDescription:
      "Fine-line tattoos for Barnet clients at Angel Tattooz in Cockfosters, minutes' walk from Cockfosters Underground. Delicate linework, florals and lettering. Book a consultation.",
    h1: "Fine-Line Tattoos for Barnet",
    intro:
      "If you are in Barnet and looking for delicate, precise fine-line tattoos, Angel Tattooz is in Cockfosters, a short journey away. We design fine-line pieces around your idea and placement, from tiny florals and lettering to larger illustrative work.",
    heroImage: {
      src: `${G}/tattoo-fine-line-hand-flower-art-design.webp`,
      alt: "Fine-line rose tattoo on the back of a hand",
    },
    sections: [
      {
        heading: "Fine-line tattooing, planned properly",
        paragraphs: [
          "Fine-line work relies on thin, controlled lines, so spacing, scale and placement matter. We talk through all three before we start, so the design suits your body and stays clear as it heals.",
          "Because very thin lines soften over time, we may suggest a slightly larger size or line weight for pieces that need to stay crisp. We will always explain our reasoning.",
        ],
      },
      {
        heading: "What our Barnet clients ask for",
        paragraphs: [
          "Fine-line, minimalist and geometric tattoos are popular with our Barnet clients, alongside traditional custom designs. Botanicals, small symbols, script and delicate illustrations are all common.",
          "For the full style overview, see our main fine-line tattoo page, or browse recent work in our gallery.",
        ],
      },
    ],
    suitedFor: [
      "Small florals and botanical linework",
      "Script, names and dates",
      "Delicate illustrations and symbols",
      "Neck, hand, wrist, leg and back placements",
    ],
    thingsToKnow: [
      "Bring inspiration images and tell us where you want the tattoo.",
      "Very fine lines soften with time; we will advise on size and line weight.",
      "Aftercare and sun protection help fine lines stay clear.",
      "You can book a consultation first if you would like to talk it through.",
    ],
    pricing: {
      mode: "black-and-white",
      note: "Fine-line pieces are quoted at consultation based on size and detail.",
      studioToConfirm: "Confirm whether fine-line work follows the standard Black & White rate.",
    },
    gallery: [
      { src: `${G}/tattoo-fine-line-neck-flower-initial-art-design.webp`, alt: "Fine-line rose and initial tattoo behind the ear and neck" },
      { src: `${G}/tattoo-fine-line-leg-art-design.webp`, alt: "Fine-line tattoo of two reaching hands on a thigh" },
      { src: `${G}/tattoo-fine-line-back-art-design.webp`, alt: "Fine-line script running down the spine" },
      { src: `${G}/tattoo-fine-line-arm-butterfly-art-design.webp`, alt: "Two small fine-line butterflies on an arm" },
    ],
    faqs: [
      {
        question: "Where is Angel Tattooz in relation to Barnet?",
        answer:
          "We are at Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL, minutes' walk from Cockfosters Underground Station and next door to Costa Coffee. High Barnet Station is about 1.9 miles away in a straight line.",
      },
      {
        question: "Do you do fine-line tattoos?",
        answer:
          "Yes. Fine-line is one of the styles our Barnet clients regularly ask for, including florals, script, symbols and delicate illustration.",
      },
      {
        question: "Will fine-line tattoos last?",
        answer:
          "Very thin lines soften over time. We talk through size, line weight and placement at consultation so the design is built to last, and aftercare plays a big part.",
      },
      {
        question: "Can I walk in for a fine-line tattoo?",
        answer:
          "Walk-ins are welcome, but we recommend calling or messaging us on WhatsApp before visiting to confirm artist availability and avoid disappointment.",
      },
      {
        question: "How do I book?",
        answer:
          "Use our online booking form. A £50 deposit is required to book in for a tattoo. You can also message us on WhatsApp or call the studio.",
      },
    ],
    canonicalServiceHref: "/styles/fine-line/",
    canonicalServiceLabel: "Fine-line tattoo style guide",
    related: [
      { label: "Small & minimalist tattoos", href: "/styles/small-minimalist-tattoos/" },
      { label: "Micro-realism", href: "/styles/micro-realism/" },
      { label: "Cover-up tattoos in Barnet", href: "/areas/barnet/cover-up-tattoos/" },
      { label: "North London tattoo studio", href: "/areas/north-london/" },
    ],
  },
  {
    areaSlug: "barnet",
    serviceSlug: "cover-up-tattoos",
    serviceName: "Cover-Up Tattoos",
    metaTitle: "Cover-Up Tattoos Barnet | Angel Tattooz Cockfosters",
    metaDescription:
      "Cover-up tattoos for Barnet clients at Angel Tattooz in Cockfosters. Talk through reworking an old or unwanted tattoo at a consultation. Book online or on WhatsApp.",
    h1: "Cover-Up Tattoos for Barnet",
    intro:
      "If you live in or around Barnet and have a tattoo you no longer love, a cover-up may be an option. Angel Tattooz in Cockfosters can look at your existing tattoo, talk through realistic options and design something new to replace it.",
    heroImage: {
      src: `${G}/tattoo-face-cover-up-art-design.webp`,
      alt: "Cover-up tattoo work on the side of the face and ear, from the Angel Tattooz portfolio",
    },
    sections: [
      {
        heading: "How a cover-up consultation works",
        paragraphs: [
          "A cover-up begins with us looking at your existing tattoo: its size, darkness, colour and placement. That tells us what is realistically possible and which style will work best to cover it.",
          "Most tattoos can be covered, but it depends on the original. We will be honest about what is achievable, including whether the new design needs to be larger or darker than the one it replaces.",
        ],
      },
      {
        heading: "Designing the new piece",
        paragraphs: [
          "Good cover-ups use strategic shading, composition and, where it helps, bolder subject matter to hide old ink. We design the new tattoo around the old one rather than simply drawing over it.",
          "For more on how we approach cover-ups, see our main cover-up tattoo page and our best cover-up studio guide.",
        ],
      },
    ],
    suitedFor: [
      "Faded or old tattoos you no longer like",
      "Tattoos you want reworked into something new",
      "Dark or heavy ink that needs a considered design",
      "Name or symbol tattoos you want to replace",
    ],
    thingsToKnow: [
      "Bring photos of the existing tattoo, or come in for a consultation so we can see it in person.",
      "A cover-up usually needs to be somewhat larger than the original.",
      "Colour and darkness of the old tattoo influence the design.",
      "Cover-ups may take longer than a first-time tattoo of a similar size.",
    ],
    pricing: {
      mode: "quote",
      note: "Cover-ups are quoted individually after we have seen the existing tattoo.",
      studioToConfirm: "Confirm cover-up pricing approach and whether a separate cover-up consultation fee applies.",
    },
    gallery: [
      { src: "/images/home/Cover-Up-Tattoos.webp", alt: "Cover-up tattoo service image from the Angel Tattooz website" },
      { src: `${G}/tattoo-graphic-lion-arm-art-design.webp`, alt: "Black and grey lion tattoo on a forearm with patterned border" },
      { src: `${G}/foo-dog-chest-tattoo-.webp`, alt: "Large black and grey foo dog tattoo on the shoulder blade" },
    ],
    faqs: [
      {
        question: "Can any tattoo be covered up?",
        answer:
          "Most tattoos can be covered, but it depends on the size, darkness and placement of the original. We offer a consultation to evaluate your existing tattoo and discuss realistic options.",
      },
      {
        question: "Do cover-ups need to be larger than the original?",
        answer:
          "Generally, yes. To hide the old design and create a good-looking new piece, the cover-up usually needs to be somewhat larger. We will discuss sizing during your consultation.",
      },
      {
        question: "How do I get to the studio from Barnet?",
        answer:
          "We are at Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL, minutes' walk from Cockfosters Underground Station and next door to Costa Coffee. Pay and display parking is available outside on Station Parade (free on Sundays), with free parking on nearby side roads.",
      },
      {
        question: "Can I just walk in to discuss a cover-up?",
        answer:
          "Walk-ins are welcome, but we recommend calling or messaging us on WhatsApp before visiting to confirm artist availability and avoid disappointment.",
      },
      {
        question: "How do I book a cover-up consultation?",
        answer:
          "Use our online booking form and send a photo of the tattoo you want covered. A £50 deposit is required to book in for a tattoo.",
      },
    ],
    canonicalServiceHref: "/services/cover-up-tattoos/",
    canonicalServiceLabel: "Cover-up tattoo service page",
    related: [
      { label: "Best tattoo cover-up studio guide", href: "/best-tattoo-cover-up-studio-london/" },
      { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
      { label: "Fine-line tattoos in Barnet", href: "/areas/barnet/fine-line-tattoos/" },
      { label: "Custom tattoo design", href: "/services/custom-tattoo-design/" },
    ],
  },
]

export function getAreaServicePage(areaSlug: string, serviceSlug: string): AreaServicePage | undefined {
  return AREA_SERVICE_PAGES.find((p) => p.areaSlug === areaSlug && p.serviceSlug === serviceSlug)
}
