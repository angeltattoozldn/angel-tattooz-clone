/**
 * Pricing that is ALREADY stated publicly on the live site (source: /faq/ page).
 * Landing pages may only quote figures from this file. Do not add new prices here
 * until the studio has confirmed them.
 *
 * Any price the studio still needs to confirm lives in the per-page
 * `pricing.studioToConfirm` field in config/landing-pages.config.ts
 * (internal note, never rendered publicly).
 */
export const STATED_PRICING = {
  source: "/faq/",
  blackAndWhite: "Black & White Tattoos: £120 (currently on special offer for £100 for a 1-hour session)",
  colour: "Colour Tattoos: £150 (currently on special offer for £130 for a 1-hour session)",
  deposit: "A £50 deposit is required to book in for a tattoo and for the 1-hour appointment if you do not have a design.",
  customDesign:
    "You can request a quotation for custom & complex tattoos. There is a £50 fee for the custom design, which goes towards the price of the tattoo when you get it done.",
  consultation: "If you need help choosing a design, you can schedule a 1-hour consultation for £50.",
} as const

export type PricingMode = "black-and-white" | "colour" | "either" | "quote"
