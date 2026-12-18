/**
 * Confirmed Angel Tattooz pricing (studio-confirmed).
 * Used across landing pages, FAQs, booking guidance, and feeds as the single
 * source of truth for public pricing copy.
 */
export const STATED_PRICING = {
  source: "studio-confirmed",
  minimum: "Minimum charge: £60–£80 (depending on style and detail)",
  hourly: "Hourly rate: £80–£130 per hour (depending on style and detail)",
  daily: "Full-day rate: £450–£750 per day (depending on style and detail)",
  blackAndWhite: "Hourly rate: £80–£130 per hour; full-day sessions £450–£750 depending on style and detail (minimum £60–£80)",
  colour: "Hourly rate: £80–£130 per hour; full-day sessions £450–£750 depending on style and detail (minimum £60–£80)",
  deposit: "A £50 deposit is required to secure your tattoo appointment (deducted from the final tattoo cost).",
  customDesign:
    "Custom and complex tattoos are quoted individually based on style, size and detail (minimum £60–£80, hourly £80–£130, daily £450–£750).",
  consultation: "Tell us about your design, size and placement to receive an estimate before booking.",
} as const

export type PricingMode = "black-and-white" | "colour" | "either" | "quote"
