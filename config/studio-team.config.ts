import type { LandingImage } from "@/config/landing-pages.config"

/**
 * Studio Team page content (/studio-team/). EDIT THIS FILE to change the page.
 *
 * Brand-first: the page presents Angel Tattooz as one studio. There are no individual
 * artist SEO pages and no individual links.
 *
 * `members` is empty on purpose. To show named artists, add entries below and set
 * `showMembers: true`. Only add details the artist has approved (no invented
 * credentials, awards or years of experience).
 */

export interface TeamMember {
  /** Display name the artist is happy to use publicly (first name is fine). */
  displayName: string
  /** Optional short role label, e.g. "Tattoo artist". */
  role?: string
  /** Optional specialisms, matched to the studio's style pages by label. */
  specialisms?: string[]
  /** Optional portrait / work photo from /public/images. */
  image?: LandingImage
  /** Optional one or two sentences approved by the artist. */
  bio?: string
}

export const studioTeamConfig = {
  metaTitle: "The Angel Tattooz Team | Tattoo Studio Cockfosters, North London",
  metaDescription:
    "Meet the Angel Tattooz studio team in Cockfosters, North London: a collective of tattoo artists covering realism, fine line, custom design, cover-ups and more.",
  eyebrow: "The studio",
  h1: "The Angel Tattooz Team",
  intro:
    "Angel Tattooz is a studio of tattoo artists working together in Cockfosters, North London. Whatever you are planning, you book with the studio and we help match your idea to the right approach, from a first small tattoo to a large custom piece.",
  heroImage: {
    src: "/images/about/about-section-2.webp",
    alt: "Tattoo artist working in the Angel Tattooz studio",
  } as LandingImage,
  principles: [
    {
      title: "One studio, many strengths",
      text: "Our team covers a wide range of styles. Tell us what you want and we will guide you towards the best way to approach it.",
    },
    {
      title: "Consultation first",
      text: "We talk through design, size, placement and expectations before any tattoo is booked in, so there are no surprises.",
    },
    {
      title: "Clean, calm studio",
      text: "Our studio is a calm, welcoming space for first-timers and returning clients alike, next to Cockfosters Underground Station.",
    },
  ],
  /** Style areas the studio handles. Links go to the existing landing pages. */
  specialisms: [
    { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
    { label: "Micro-realism", href: "/styles/micro-realism/" },
    { label: "Fine-line", href: "/styles/fine-line/" },
    { label: "Japanese", href: "/styles/japanese/" },
    { label: "Tribal", href: "/styles/tribal/" },
    { label: "Portrait & pet tattoos", href: "/styles/portrait-and-pet-tattoos/" },
    { label: "Memorial tattoos", href: "/styles/memorial-tattoos/" },
    { label: "Small & minimalist", href: "/styles/small-minimalist-tattoos/" },
    { label: "Cover-ups", href: "/services/cover-up-tattoos/" },
    { label: "Custom design", href: "/services/custom-tattoo-design/" },
  ],
  showMembers: false,
  members: [] as TeamMember[],
  faqs: [
    {
      question: "Can I choose a specific artist?",
      answer:
        "Tell us what you have in mind when you enquire. We will match your idea to the right approach at the studio, and you can mention any preference when you book.",
    },
    {
      question: "How do I see examples of the studio's work?",
      answer: "Browse our gallery, or follow @angeltattoozldn on Instagram to see recent work.",
    },
    {
      question: "How do I book a consultation?",
      answer:
        "Use our online booking form, message us on WhatsApp or call the studio. A £50 deposit is required to book in for a tattoo.",
    },
  ],
}
