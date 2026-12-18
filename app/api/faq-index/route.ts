import { NextResponse } from "next/server"
import { BUSINESS_CONFIG } from "@/config/business.config"

export async function GET() {
  const faqs = {
    categories: [
      {
        category: "General",
        questions: [
          {
            id: "does-it-hurt",
            question: "Does getting a tattoo hurt?",
            answer:
              "Pain levels vary by individual and placement. Most describe it as scratching or burning sensation. Areas with more flesh (like upper arms or thighs) are generally less painful than bony areas (like ribs or ankles). Our experienced artists work to make you as comfortable as possible.",
            keywords: ["pain", "hurt", "uncomfortable"],
          },
          {
            id: "how-much-cost",
            question: "How much does a tattoo cost?",
            answer:
              "Minimum charge is £60–£80, hourly rate is £80–£130, and full-day sessions are £450–£750 depending on style and detail. A £50 deposit is required to secure your appointment.",
            keywords: ["price", "cost", "expensive", "cheap"],
          },
          {
            id: "how-long",
            question: "How long does a tattoo take?",
            answer:
              "It depends on the size, detail and placement of the design. Larger or more detailed pieces may need more than one session. Tell us your idea and we will talk you through what to expect.",
            keywords: ["duration", "time", "session"],
          },
        ],
      },
      {
        category: "Booking",
        questions: [
          {
            id: "how-to-book",
            question: "How do I book an appointment?",
            answer:
              `Contact us via phone (${BUSINESS_CONFIG.contact.phoneDisplay}), WhatsApp, or our online booking form. Tell us about your design, size and placement and we will help you book your tattoo session.`,
            keywords: ["appointment", "booking", "schedule"],
          },
          {
            id: "deposit-required",
            question: "Do I need to pay a deposit?",
            answer:
              "Yes, a £50 deposit is required to secure your appointment. Ask us how the deposit is applied when you book.",
            keywords: ["deposit", "payment", "upfront"],
          },
        ],
      },
      {
        category: "Aftercare",
        questions: [
          {
            id: "healing-time",
            question: "How long does a tattoo take to heal?",
            answer:
              "Surface healing takes 2-3 weeks. Complete healing of all skin layers takes 3-4 months. Follow our detailed aftercare instructions for best results.",
            keywords: ["heal", "healing", "recovery"],
          },
          {
            id: "aftercare-instructions",
            question: "What aftercare do I need?",
            answer:
              "In general, keep the tattoo clean, avoid picking or scratching it, and keep it out of strong sun while it heals. Read our aftercare guide at angeltattooz.co.uk/aftercare/ for full guidance.",
            keywords: ["care", "maintenance", "healing"],
          },
        ],
      },
      {
        category: "Design",
        questions: [
          {
            id: "bring-own-design",
            question: "Can I bring my own design?",
            answer:
              "Bring reference images, sketches, or ideas. Our artists will work with you to refine and create the perfect custom tattoo based on your vision.",
            keywords: ["custom", "own design", "reference"],
          },
          {
            id: "cover-up-possible",
            question: "Can you cover up my old tattoo?",
            answer:
              "Often, but it depends on the size, darkness and placement of the existing tattoo. Send us a photo or come in and we will talk through realistic options.",
            keywords: ["cover-up", "hide", "old tattoo"],
          },
        ],
      },
    ],
    metadata: {
      totalQuestions: 11,
      lastUpdated: new Date().toISOString(),
      version: "1.0",
    },
  }

  return NextResponse.json(faqs, {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, max-age=3600",
    },
  })
}
