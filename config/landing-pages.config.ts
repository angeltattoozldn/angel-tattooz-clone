import type { PricingMode } from "@/config/stated-pricing"

/**
 * Style / service landing pages (brand-first: Angel Tattooz is the authority,
 * no individual artist pages or names).
 *
 * To edit a page, change copy here — the templates, metadata, FAQ schema,
 * sitemap entry and booking CTAs are all generated from this file.
 *
 * Rules for editors:
 *  - Images: existing files in /public/images only (alt text must describe the photo).
 *  - Prices: only figures in config/stated-pricing.ts. Anything unconfirmed goes in
 *    `pricing.studioToConfirm` (internal, not shown on the page).
 *  - Do not add artist names, credentials, awards or years of experience.
 */

export interface LandingImage {
  src: string
  alt: string
}

export interface LandingFaq {
  question: string
  answer: string
}

export interface LandingPage {
  slug: string
  /** URL section: /styles/<slug>/ or /services/<slug>/ */
  section: "styles" | "services"
  name: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string
  heroImage: LandingImage
  sections: Array<{ heading: string; paragraphs: string[] }>
  suitedFor: string[]
  thingsToKnow: string[]
  pricing: {
    mode: PricingMode
    note: string
    /** INTERNAL: price points the studio still needs to confirm. Not rendered. */
    studioToConfirm?: string
  }
  gallery: LandingImage[]
  faqs: LandingFaq[]
  related: Array<{ label: string; href: string }>
}

const G = "/images/gallery"

export const LANDING_PAGES: LandingPage[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "micro-realism",
    section: "styles",
    name: "Micro-Realism",
    metaTitle: "Micro-Realism Tattoos North London | Angel Tattooz Cockfosters",
    metaDescription:
      "Small-scale realistic tattoos with fine, soft detail at Angel Tattooz in Cockfosters, North London. Talk through size, placement and longevity at a consultation.",
    eyebrow: "Tattoo style",
    h1: "Micro-Realism Tattoos in North London",
    intro:
      "Micro-realism takes the lifelike detail of realism and shrinks it to a size you can cover with your palm. At Angel Tattooz in Cockfosters we plan every micro-realism piece around how it will look once healed, and how it will age, not just on the day it is finished.",
    heroImage: {
      src: `${G}/tattoo-fine-line-leg-art-design.webp`,
      alt: "Fine, detailed micro-realism style tattoo of two reaching hands on a thigh, from the Angel Tattooz portfolio",
    },
    sections: [
      {
        heading: "What micro-realism is",
        paragraphs: [
          "Micro-realism is realism at a small scale: soft shading, tiny highlights and fine lines instead of heavy outlines. A single flower, an animal, a face, an object that matters to you, rendered compactly and with a natural, photographic feel.",
          "Because so much detail sits in such a small area, design, placement and your skin all matter more than they do on a larger piece. That is why we start with a conversation rather than a price list.",
        ],
      },
      {
        heading: "Keeping small detail readable",
        paragraphs: [
          "Tattoo ink softens slightly as skin heals and ages. Very tight, very dense detail can merge over the years, so at consultation we may suggest a slightly larger size, a simpler background or a placement with less rubbing and sun exposure.",
          "We would rather tell you honestly what will hold up than promise detail that will not. If a design needs a little more room to look its best, we will show you why.",
        ],
      },
    ],
    suitedFor: [
      "A small portrait of a person or pet",
      "A single flower, animal or object with fine shading",
      "Detailed accents beside existing tattoos",
      "Quiet placements such as forearm, inner arm, calf or shoulder blade",
    ],
    thingsToKnow: [
      "Bring clear, high-resolution reference photos; sharp images give the best results.",
      "Small does not mean quick: fine detail takes patience and time in the chair.",
      "Aftercare and sun protection have a big effect on how crisp a micro piece stays; see our aftercare guide.",
      "Placement can change what is possible, so be ready to talk about where you want it.",
    ],
    pricing: {
      mode: "black-and-white",
      note: "Micro-realism is quoted at your consultation once we have seen the reference and agreed size and placement.",
      studioToConfirm:
        "Confirm whether micro-realism follows the standard Black & White / Colour rates or has its own minimum.",
    },
    gallery: [
      { src: `${G}/illusion-3d-butterfly-tattoo-.webp`, alt: "Delicate butterfly tattoo with soft shading on a forearm" },
      { src: `${G}/hot-dog-portrait-tattoo.webp`, alt: "Small realistic dog portrait tattoo on a lower leg" },
      { src: `${G}/tattoo-fine-line-hand-flower-art-design.webp`, alt: "Fine-detail rose tattoo on the back of a hand" },
    ],
    faqs: [
      {
        question: "What is a micro-realism tattoo?",
        answer:
          "It is a realistic tattoo done at a small scale, using soft shading and fine detail rather than bold outlines. Think a compact portrait, flower or animal that still looks lifelike.",
      },
      {
        question: "Will the tiny detail stay sharp as it heals and ages?",
        answer:
          "All tattoos soften a little over time, and very small, dense detail is the most affected. We talk through size, simplification and placement at consultation so the design is built to last, and good aftercare helps too.",
      },
      {
        question: "How small is too small?",
        answer:
          "It depends on the image. A simple single flower can work smaller than a face with several features. After seeing your reference we will tell you honestly what size we recommend.",
      },
      {
        question: "Can I get a micro-realism portrait of a person or pet?",
        answer:
          "Yes, you can bring reference photos for a portrait. See our portrait and pet tattoo page for more on how we work from photos.",
      },
      {
        question: "How do I book a micro-realism tattoo?",
        answer:
          "Use our online booking form and tell us about your idea. A £50 deposit is required to book in for a tattoo. You can also message us on WhatsApp or call the studio to talk it through first.",
      },
    ],
    related: [
      { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
      { label: "Portrait & pet tattoos", href: "/styles/portrait-and-pet-tattoos/" },
      { label: "Fine-line tattoos", href: "/styles/fine-line/" },
      { label: "Small & minimalist tattoos", href: "/styles/small-minimalist-tattoos/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "black-and-grey-realism",
    section: "styles",
    name: "Black & Grey Realism",
    metaTitle: "Black & Grey Realism Tattoos North London | Angel Tattooz",
    metaDescription:
      "Lifelike black and grey realism tattoos at Angel Tattooz, Cockfosters. Smooth shading, strong contrast and portraits, wildlife and mythology pieces. Book a consultation.",
    eyebrow: "Tattoo style",
    h1: "Black & Grey Realism Tattoos in North London",
    intro:
      "Black and grey realism uses smooth tonal shading, deep contrast and careful highlights to build images that look three-dimensional on skin. It is a favourite for portraits, animals, statues and mythology, and it is one of the styles our Cockfosters studio is regularly asked for.",
    heroImage: {
      src: `${G}/tattoo-graphic-shoulder-art-design.webp`,
      alt: "Black and grey realism tattoo of a bearded figure with a trident on a shoulder and upper arm",
    },
    sections: [
      {
        heading: "How black and grey realism works",
        paragraphs: [
          "Instead of outlines, the image is built from gradients: dark shadows, mid-tones and bright skin left untouched for highlights. Done well, it reads like a photograph or a sculpture, and it flows with the shape of the arm, leg or shoulder it sits on.",
          "Because the whole image depends on contrast, we plan where the darkest and lightest areas will fall before the stencil is ever placed.",
        ],
      },
      {
        heading: "Planning a piece that lasts",
        paragraphs: [
          "Strong contrast is what keeps a realism tattoo readable for years. We will talk to you about size, how much solid shadow the design needs, and how your skin tone and placement affect the finished look.",
          "Larger pieces such as sleeves and thigh pieces are often built over more than one session; we will map that out with you at consultation so you know what to expect.",
        ],
      },
    ],
    suitedFor: [
      "Portraits and faces",
      "Lions, wolves and other wildlife",
      "Statues, mythology and religious imagery",
      "Half sleeves, full sleeves and larger pieces",
    ],
    thingsToKnow: [
      "Reference photos with clear light and shadow give the best starting point.",
      "Bigger designs need space for the shading to breathe, so be open to adjusting size.",
      "Large pieces may need several sessions; we plan these with you in advance.",
      "Black and grey work is also popular for covering older tattoos; see our cover-up page.",
    ],
    pricing: {
      mode: "black-and-white",
      note: "Large or complex realism is quoted at consultation based on size, detail and the time it needs.",
      studioToConfirm: "Confirm whether large black & grey realism pieces (sleeves/back) are priced per session or per hour.",
    },
    gallery: [
      { src: `${G}/tattoo-graphic-lion-arm-art-design.webp`, alt: "Black and grey lion portrait tattoo on a forearm with patterned border" },
      { src: `${G}/tattoo-graphic-dragon-shoulder-art-design.webp`, alt: "Black and grey dragon tattoo wrapping a shoulder and upper arm" },
      { src: `${G}/tattoo-graphic-zeus-leg-art-design-2.webp`, alt: "Realistic woman and owl portrait tattoo on a thigh" },
      { src: `${G}/tattoo-graphic-zeus-leg-art-design-3.webp`, alt: "Black and grey skull and raven tattoo on a calf" },
    ],
    faqs: [
      {
        question: "What is the difference between black and grey realism and regular black and grey tattoos?",
        answer:
          "Black and grey realism aims for a lifelike, photographic result using smooth shading and no heavy outlines. Our general black and grey tattoo service covers a wider range of designs, including bolder, more graphic work.",
      },
      {
        question: "How long does a black and grey realism tattoo take?",
        answer:
          "It depends on size and detail. A compact piece may be done in one session, while a sleeve or large thigh piece is usually planned across several. We give you a realistic plan at consultation.",
      },
      {
        question: "Can I bring my own reference photo?",
        answer:
          "Yes, please do. Clear, high-resolution photos help us plan the lighting, shading and composition.",
      },
      {
        question: "Does black and grey realism hold up over time?",
        answer:
          "Strong contrast helps it age well, and good aftercare plus sun protection make a real difference. We will advise on size and shading so the design stays readable.",
      },
      {
        question: "How much does a black and grey realism tattoo cost?",
        answer:
          "Our published black and white pricing is £120 (currently on special offer for £100 for a 1-hour session). Larger realism pieces are quoted at consultation. A £50 deposit is required to book in for a tattoo.",
      },
    ],
    related: [
      { label: "Black & grey tattoos (service)", href: "/services/black-gray-tattoos/" },
      { label: "Micro-realism", href: "/styles/micro-realism/" },
      { label: "Portrait & pet tattoos", href: "/styles/portrait-and-pet-tattoos/" },
      { label: "Cover-up tattoos", href: "/services/cover-up-tattoos/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "japanese",
    section: "styles",
    name: "Japanese",
    metaTitle: "Japanese Tattoos North London (Irezumi Style) | Angel Tattooz",
    metaDescription:
      "Japanese-style tattoos in Cockfosters, North London: dragons, koi, waves and cherry blossom, designed to flow with the body. Book a consultation at Angel Tattooz.",
    eyebrow: "Tattoo style",
    h1: "Japanese Tattoos in North London",
    intro:
      "Japanese tattooing is built on bold imagery, strong outlines and a composition designed to follow the body: dragons, koi, tigers, phoenixes, waves and blossom, with backgrounds that tie everything together. If you are planning a Japanese-style piece, our Cockfosters studio can help you plan it from first sketch to final session.",
    heroImage: {
      src: `${G}/koi-fish-tattoo-.webp`,
      alt: "Japanese-style koi fish tattoo on a lower leg with a red sun motif",
    },
    sections: [
      {
        heading: "What makes a Japanese tattoo different",
        paragraphs: [
          "Traditional Japanese work, often called irezumi, is about composition as much as subject. The main motif, the background (waves, clouds, wind bars) and the shape of the body are planned together so the tattoo reads as one flowing piece.",
          "Each motif carries its own symbolism, so it is worth talking through what a dragon, koi or phoenix means to you before settling on the design.",
        ],
      },
      {
        heading: "Planning a large piece",
        paragraphs: [
          "Japanese designs are often sleeves, chest panels or back pieces, and they are usually built across several sessions. We will talk through the full plan, including placement, how the background will connect, and how to stage the work.",
          "If you want something smaller, such as a single koi or a blossom branch, we can design it in the same visual language at a more compact size.",
        ],
      },
    ],
    suitedFor: [
      "Sleeves, half sleeves and calf pieces",
      "Back and chest compositions",
      "Dragons, koi, tigers, phoenixes and foo dogs",
      "Cherry blossom, waves and traditional backgrounds",
    ],
    thingsToKnow: [
      "Bring any motifs you like and tell us what they mean to you; we will adapt them to your body shape.",
      "Large pieces need time and are planned in stages.",
      "Colour or black and grey: both are possible, and we will talk through what suits the design.",
      "Respect for the tradition matters; we will talk through meanings and common pairings with you.",
    ],
    pricing: {
      mode: "either",
      note: "Japanese pieces are quoted at consultation because size, background and number of sessions vary widely.",
      studioToConfirm: "Confirm how multi-session Japanese sleeves and back pieces are priced.",
    },
    gallery: [
      { src: `${G}/tattoo-graphic-dragon-shoulder-art-design.webp`, alt: "Dragon tattoo coiled around a shoulder and upper arm" },
      { src: `${G}/foo-dog-chest-tattoo-.webp`, alt: "Foo dog style tattoo covering a shoulder blade and upper back" },
      { src: `${G}/panda-warrior-colored-tattoo-.webp`, alt: "Colourful illustrated warrior tattoo on a forearm" },
    ],
    faqs: [
      {
        question: "What is a Japanese (irezumi-style) tattoo?",
        answer:
          "It is a style based on traditional Japanese imagery, with bold outlines, strong symbolism and a composition planned around the body, often with waves, clouds or wind bars as background.",
      },
      {
        question: "How long does a Japanese sleeve take?",
        answer:
          "Sleeves and large pieces are built over several sessions. We will give you a realistic plan at consultation based on the design and how much detail it needs.",
      },
      {
        question: "Can I get a small Japanese-style tattoo?",
        answer:
          "Yes. A single koi, a blossom branch or a small dragon can be designed in the same style at a smaller size, though very tiny sizes limit the detail.",
      },
      {
        question: "Do the motifs have specific meanings?",
        answer:
          "Yes, many do. Koi, dragons, tigers and phoenixes all carry symbolism in Japanese tradition. We will talk through what each means so the design says what you want it to say.",
      },
      {
        question: "How do I start planning a Japanese tattoo?",
        answer:
          "Book a consultation through our booking page and share your ideas and placement. A £50 deposit is required to book in for a tattoo, and for the 1-hour appointment if you do not have a design.",
      },
    ],
    related: [
      { label: "Realism", href: "/styles/realism/" },
      { label: "Blackwork", href: "/styles/blackwork/" },
      { label: "Custom tattoo design", href: "/services/custom-tattoo-design/" },
      { label: "Gallery", href: "/gallery/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tribal",
    section: "styles",
    name: "Tribal",
    metaTitle: "Tribal & Polynesian-Style Tattoos North London | Angel Tattooz",
    metaDescription:
      "Bold tribal and Polynesian-inspired tattoos at Angel Tattooz, Cockfosters. Solid black patterns designed to fit your arm, shoulder or leg. Book a consultation.",
    eyebrow: "Tattoo style",
    h1: "Tribal Tattoos in North London",
    intro:
      "Tribal tattoos use bold, solid black shapes and repeating patterns to make a strong visual statement. At Angel Tattooz in Cockfosters we design tribal and Polynesian-inspired pieces to follow the lines of your body, with respect for where the patterns come from.",
    heroImage: {
      src: `${G}/polynesian-tattoo-.webp`,
      alt: "Polynesian-inspired tribal pattern tattoo on a forearm in solid black",
    },
    sections: [
      {
        heading: "What tribal tattooing involves",
        paragraphs: [
          "Tribal work is made from heavy black areas, sharp geometry and repeating shapes. Good tribal design is about balance: the solid and open areas, the flow along the limb and the way the pattern wraps around muscle.",
          "Because the contrast is so strong, tribal designs tend to stay readable for a long time and also work well as bands, cuffs and shoulder pieces.",
        ],
      },
      {
        heading: "Respecting the traditions behind it",
        paragraphs: [
          "Many tribal patterns come from specific cultures, including Polynesian and Maori traditions, where designs can carry personal or family meaning. We would encourage you to think about the cultural significance of what you choose.",
          "If you want something inspired by these traditions, we will talk through your reasons and help you shape a design that suits you without copying a pattern that is meant to belong to someone else.",
        ],
      },
    ],
    suitedFor: [
      "Armbands and cuffs",
      "Shoulder and upper-arm pieces",
      "Forearm and calf patterns",
      "Blackwork-style bold designs",
    ],
    thingsToKnow: [
      "Tell us about any heritage or meaning you want the design to reflect.",
      "Size and placement strongly affect how a pattern flows; we will plan these together.",
      "Solid black work needs good aftercare to heal evenly; see our aftercare guide.",
      "It can be combined with other styles in a custom piece.",
    ],
    pricing: {
      mode: "black-and-white",
      note: "Tribal pieces are quoted at consultation once we have agreed size and placement.",
      studioToConfirm: "Confirm pricing approach for large solid-black tribal pieces.",
    },
    gallery: [
      { src: `${G}/geometric-tattoo-.webp`, alt: "Geometric mandala-style pattern tattoo covering an upper arm" },
      { src: `${G}/warrior-with-lion-tattoo-.webp`, alt: "Black and grey lion tattoo with a patterned border on a leg" },
      { src: `${G}/geometric-neck-tattoo-.webp`, alt: "Bold geometric mandala pattern tattoo on the back of a neck" },
    ],
    faqs: [
      {
        question: "What is a tribal tattoo?",
        answer:
          "It is a style built from bold black shapes and repeating patterns, often inspired by traditional designs from cultures such as Polynesian and Maori traditions.",
      },
      {
        question: "Can you copy a traditional pattern exactly?",
        answer:
          "Many traditional patterns carry personal or cultural meaning. We will talk through what you have in mind and help you create a design that suits you with respect for its origins.",
      },
      {
        question: "Where on the body do tribal tattoos work best?",
        answer:
          "Bands, shoulders, forearms and calves are popular because the pattern can follow the shape of the limb. We will advise on placement at consultation.",
      },
      {
        question: "How well do solid black tattoos age?",
        answer:
          "Strong, solid black designs tend to hold their shape well. Aftercare and sun protection still make a big difference to how they look over time.",
      },
      {
        question: "How do I get a quote?",
        answer:
          "Book a consultation on our booking page and describe what you want. A £50 deposit is required to book in for a tattoo, and you can request a quotation for custom and complex designs.",
      },
    ],
    related: [
      { label: "Blackwork", href: "/styles/blackwork/" },
      { label: "Geometric", href: "/styles/geometric/" },
      { label: "Custom tattoo design", href: "/services/custom-tattoo-design/" },
      { label: "Aftercare guides", href: "/aftercare/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "portrait-and-pet-tattoos",
    section: "styles",
    name: "Portrait & Pet Tattoos",
    metaTitle: "Portrait & Pet Tattoos North London | Angel Tattooz Cockfosters",
    metaDescription:
      "Portrait and pet tattoos from your photos at Angel Tattooz in Cockfosters, North London. Realistic likenesses in black and grey or colour. Book a consultation.",
    eyebrow: "Tattoo style",
    h1: "Portrait & Pet Tattoos in North London",
    intro:
      "A portrait tattoo keeps someone close: a parent, a child, a friend, or the pet who was part of the family. At Angel Tattooz in Cockfosters we work from your photos to capture the expression and character that make the likeness feel right.",
    heroImage: {
      src: `${G}/cat-portrait-tattoo.webp`,
      alt: "Realistic ginger cat portrait tattoo on a forearm",
    },
    sections: [
      {
        heading: "Working from your photographs",
        paragraphs: [
          "The reference photo is the foundation of a good portrait. Clear lighting, a sharp face and a natural expression make a huge difference, and we will help you choose the best image if you have several.",
          "For pets, we look at fur direction, markings, eyes and the little details that make an animal recognisable to the people who love it.",
        ],
      },
      {
        heading: "Black and grey or colour",
        paragraphs: [
          "Portraits can be done in black and grey for a classic, timeless look or in colour to bring out coat markings, eye colour or clothing. We will talk through which suits the photo and your skin.",
          "Placement also matters: flat, smooth areas like the forearm, calf or upper arm usually give the most room for facial detail.",
        ],
      },
    ],
    suitedFor: [
      "Family portraits and tributes to loved ones",
      "Dogs, cats and other pets",
      "Realistic faces in black and grey",
      "Colour portraits that capture coat or eye colour",
    ],
    thingsToKnow: [
      "Bring several clear photos; we will help you pick the strongest one or combine details.",
      "A tattoo portrait is an interpretation of the photo, and likeness depends on the quality of the reference.",
      "Faces need room for detail, so size matters more than with a simple symbol.",
      "You can ask for a consultation before committing to anything.",
    ],
    pricing: {
      mode: "either",
      note: "Portraits are quoted at consultation based on size, detail and whether you want colour.",
      studioToConfirm: "Confirm whether portrait work has a different hourly/minimum rate from standard black & white / colour.",
    },
    gallery: [
      { src: `${G}/hot-dog-portrait-tattoo.webp`, alt: "Realistic dog portrait tattoo on a lower leg" },
      { src: `${G}/colored-portrait-tattoo.webp`, alt: "Colour portrait tattoo of a woman in a head wrap on a leg" },
      { src: `${G}/tattoo-graphic-cat-arm-art-design.webp`, alt: "Colour cat portrait tattoo on an upper arm" },
    ],
    faqs: [
      {
        question: "What photo should I bring for a portrait tattoo?",
        answer:
          "A clear, high-resolution photo with good lighting and a natural expression is best. Bring a few options if you can and we will help you choose.",
      },
      {
        question: "Can you tattoo my pet from a photo?",
        answer:
          "Yes. We work from photos of dogs, cats and other pets, paying attention to markings, fur direction and eyes.",
      },
      {
        question: "Will the tattoo look exactly like the photo?",
        answer:
          "We aim for a faithful, lifelike result, but a tattoo is an interpretation of the photo and its finish depends on the reference quality, size and placement. We will be honest about what is realistic at consultation.",
      },
      {
        question: "Can portraits be done in colour?",
        answer:
          "Yes. Colour can bring out coat markings, eye colour and clothing. Our published colour pricing is £150 (currently on special offer for £130 for a 1-hour session), with larger pieces quoted at consultation.",
      },
      {
        question: "How do I book?",
        answer:
          "Book through our online booking form and tell us about the person or pet. A £50 deposit is required to book in for a tattoo.",
      },
    ],
    related: [
      { label: "Memorial tattoos", href: "/styles/memorial-tattoos/" },
      { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
      { label: "Micro-realism", href: "/styles/micro-realism/" },
      { label: "Colour tattoos", href: "/services/color-tattoos/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "memorial-tattoos",
    section: "styles",
    name: "Memorial Tattoos",
    metaTitle: "Memorial Tattoos North London | Angel Tattooz Cockfosters",
    metaDescription:
      "Thoughtful memorial and tribute tattoos at Angel Tattooz in Cockfosters, North London: portraits, handwriting, dates and symbols. Book a calm, unhurried consultation.",
    eyebrow: "Tattoo style",
    h1: "Memorial Tattoos in North London",
    intro:
      "A memorial tattoo is a way of carrying someone with you. At Angel Tattooz in Cockfosters we approach these pieces with care, taking time to understand who or what you are remembering and shaping a design that feels right to you.",
    heroImage: {
      src: `${G}/tattoo-graphic-memorial-arm-art-design.webp`,
      alt: "Memorial tribute tattoo of handwritten script running down a forearm",
    },
    sections: [
      {
        heading: "Ways to remember someone",
        paragraphs: [
          "There is no single way to make a memorial tattoo. Some people choose a portrait, others a name, a date, a line of handwriting, a flower, a symbol or an image that was special to the two of you.",
          "Handwriting is particularly meaningful: a note, a signature or a few words in their own hand can be recreated as a tattoo.",
        ],
      },
      {
        heading: "Taking it at your pace",
        paragraphs: [
          "You do not need to have everything worked out. Bring photos, handwriting, a few words, or just an idea, and we will help you turn it into a design.",
          "If you would like to talk it through before booking, you are welcome to message us or call the studio. There is no pressure to decide quickly.",
        ],
      },
    ],
    suitedFor: [
      "Portraits of a loved one or pet",
      "Names, dates and Roman numerals",
      "Handwriting and signatures",
      "Symbolic imagery such as flowers, doves or angel numbers",
    ],
    thingsToKnow: [
      "Bring photos or a sample of handwriting if you want it reproduced.",
      "Take your time; we are happy to talk before you book anything.",
      "Text and handwriting need enough size to stay legible as the tattoo ages.",
      "Matching or shared memorial pieces can be designed for family and friends.",
    ],
    pricing: {
      mode: "either",
      note: "Memorial pieces vary widely in size and detail, so we quote at consultation after we understand what you have in mind.",
      studioToConfirm: "Confirm whether memorial lettering/date pieces use the standard minimum.",
    },
    gallery: [
      { src: `${G}/tattoo-graphic-name-arm-art-design.webp`, alt: "Name lettering with a rose tattoo on a forearm" },
      { src: `${G}/roman-numeral-tattoo.webp`, alt: "Roman numeral date tattoo down the forearm" },
      { src: `${G}/praying-hand-with-script-tattoo.webp`, alt: "Praying hands with script tattoo in red and black on a forearm" },
      { src: `${G}/angel-number-tattoo.webp`, alt: "Small angel number tattoo on the hand" },
    ],
    faqs: [
      {
        question: "What kinds of memorial tattoos can you do?",
        answer:
          "Portraits, names, dates, handwriting, flowers, symbols and more. We help you shape the design around who or what you want to remember.",
      },
      {
        question: "Can you recreate someone's handwriting?",
        answer:
          "Yes, a clear sample of their handwriting or signature can be reproduced as a tattoo. Bring the original or a clear photo of it.",
      },
      {
        question: "I am not sure what I want. Can I still book a consultation?",
        answer:
          "Absolutely. Our 1-hour consultation (£50) is there to help you work out the design, and you are welcome to contact us first to talk it through.",
      },
      {
        question: "Can family members get matching memorial tattoos?",
        answer:
          "Yes. We can design a shared or matching piece, and we will plan the sessions around the people involved.",
      },
      {
        question: "How do I book?",
        answer:
          "Use our online booking form, message us on WhatsApp or call the studio. A £50 deposit is required to book in for a tattoo.",
      },
    ],
    related: [
      { label: "Portrait & pet tattoos", href: "/styles/portrait-and-pet-tattoos/" },
      { label: "Small & minimalist tattoos", href: "/styles/small-minimalist-tattoos/" },
      { label: "Fine-line tattoos", href: "/styles/fine-line/" },
      { label: "Custom tattoo design", href: "/services/custom-tattoo-design/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "small-minimalist-tattoos",
    section: "styles",
    name: "Small & Minimalist Tattoos",
    metaTitle: "Small & Minimalist Tattoos North London | Angel Tattooz",
    metaDescription:
      "Small, minimalist tattoos at Angel Tattooz in Cockfosters: symbols, lettering, dates and simple linework, placed with care. Great for a first tattoo. Book a consultation.",
    eyebrow: "Tattoo style",
    h1: "Small & Minimalist Tattoos in North London",
    intro:
      "Small tattoos can say a lot. Whether it is a single symbol, a date, a word or a delicate line drawing, minimalist work is about choosing exactly the right shape and putting it in exactly the right place. It is also a popular way to start a first tattoo.",
    heroImage: {
      src: `${G}/spark-minimalist-tattoo-.webp`,
      alt: "Tiny minimalist spark tattoo on the inside of a wrist",
    },
    sections: [
      {
        heading: "Simple does not mean careless",
        paragraphs: [
          "With a minimalist design there is nowhere to hide, so line quality, spacing and placement are everything. A few millimetres in either direction changes how a small tattoo sits on the body.",
          "We will talk through size and position with you, and show you how the design will look on your skin before we begin.",
        ],
      },
      {
        heading: "Choosing a size that lasts",
        paragraphs: [
          "Very small tattoos with fine lines can soften over time, so we sometimes suggest a slightly larger size or bolder line for longevity. That conversation happens at consultation, and the decision is always yours.",
          "If you are considering a first tattoo, our first tattoo guide walks through what to expect.",
        ],
      },
    ],
    suitedFor: [
      "Single symbols, numbers and initials",
      "Short words and lettering",
      "Simple botanical or celestial linework",
      "Matching tattoos for two people",
    ],
    thingsToKnow: [
      "Bring a rough idea of the placement; we will fine-tune size and position together.",
      "Very fine lines soften over time; we will advise on the best line weight.",
      "Matching tattoos can be booked together; tell us when you enquire.",
      "Read our first tattoo guide and aftercare pages before your appointment.",
    ],
    pricing: {
      mode: "either",
      note: "Small pieces are quoted at consultation once we know the design and placement.",
      studioToConfirm: "Confirm whether there is a minimum charge for very small tattoos.",
    },
    gallery: [
      { src: `${G}/number-14-minimalist-tattoo.webp`, alt: "Small number 14 tattoo on a forearm" },
      { src: `${G}/cherry-minimalist-tattoo-.webp`, alt: "Tiny cherry tattoo on the forearm" },
      { src: `${G}/tattoo-fine-line-arm-butterfly-art-design.webp`, alt: "Two small fine-line butterflies on an arm" },
      { src: `${G}/sun-tattoo.webp`, alt: "Simple sun symbol tattoo on a chest" },
    ],
    faqs: [
      {
        question: "Are small tattoos good for a first tattoo?",
        answer:
          "Yes, many people start with a small piece. Take a look at our first tattoo guide and ask us anything at consultation.",
      },
      {
        question: "How small can a tattoo be?",
        answer:
          "It depends on the design and where it goes. Very fine lines and tiny details soften over time, so we will tell you honestly what size works best for your idea.",
      },
      {
        question: "Can you do matching tattoos?",
        answer:
          "Yes. Tell us when you enquire that you would like matching tattoos and we will plan the booking for both of you.",
      },
      {
        question: "Do you do lettering and dates?",
        answer:
          "Yes. Words, dates, numbers and Roman numerals are common small pieces. We will help you choose a size and style that stays legible.",
      },
      {
        question: "Do I need a deposit for a small tattoo?",
        answer:
          "A £50 deposit is required to book in for a tattoo, and for the 1-hour appointment if you do not have a design.",
      },
    ],
    related: [
      { label: "Fine-line tattoos", href: "/styles/fine-line/" },
      { label: "Micro-realism", href: "/styles/micro-realism/" },
      { label: "First tattoo guide", href: "/services/first-tattoo-guide/" },
      { label: "Memorial tattoos", href: "/styles/memorial-tattoos/" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "custom-tattoo-design",
    section: "services",
    name: "Custom Tattoo Design",
    metaTitle: "Custom Tattoo Design North London | Angel Tattooz Cockfosters",
    metaDescription:
      "One-of-a-kind custom tattoo designs at Angel Tattooz in Cockfosters, North London. Start with a consultation and turn your idea into original artwork.",
    eyebrow: "Tattoo service",
    h1: "Custom Tattoo Design in North London",
    intro:
      "A custom tattoo starts with your idea, even if it is only a feeling, a story or a handful of reference images. At Angel Tattooz in Cockfosters we turn that into original artwork designed for your body, so the finished tattoo is yours alone.",
    heroImage: {
      src: `${G}/tattoo-chest-art-design.webp`,
      alt: "Custom chest and shoulder tattoo design in black and grey",
    },
    sections: [
      {
        heading: "From idea to design",
        paragraphs: [
          "We begin by listening: what you want the tattoo to say, where it will go, and any images, colours or styles you like. From there we develop a design, and you will see it before the day of your tattoo so you can respond to it.",
          "If you are not sure what you want, that is fine. A 1-hour consultation is a good place to work it out together.",
        ],
      },
      {
        heading: "Designed to fit your body",
        paragraphs: [
          "A good custom design works with the shape of the area it sits on: the curve of a shoulder, the length of a forearm, the flow of a calf. We plan size and placement as part of the design, not as an afterthought.",
          "We can bring together more than one style in a single piece, from black and grey realism to fine line, lettering and bold graphic work.",
        ],
      },
    ],
    suitedFor: [
      "Sleeves, chest pieces and larger compositions",
      "Combining several ideas or styles into one design",
      "Symbolic pieces built around a personal story",
      "Cover-ups and reworks that need a new design",
    ],
    thingsToKnow: [
      "Bring references, photos or sketches; even rough ideas help.",
      "Large or complex custom pieces are quoted individually.",
      "A £50 custom design fee applies and goes towards the price of the tattoo when you get it done.",
      "Design time is booked in advance, so allow lead time before your tattoo date.",
    ],
    pricing: {
      mode: "quote",
      note: "Custom and complex designs are quoted individually after your consultation.",
      studioToConfirm: "Confirm typical lead time between consultation, design approval and tattoo date, and whether revisions are limited.",
    },
    gallery: [
      { src: `${G}/full-sleeve-clock-dove-and-rose-tattoo.webp`, alt: "Full sleeve tattoo with clock, dove and rose in black and grey" },
      { src: `${G}/tattoo-graphic-clock-dove-arm-art-design.webp`, alt: "Clock and dove tattoo sleeve on an arm" },
      { src: `${G}/mirror-with-chess-piece-tattoo.webp`, alt: "Custom mirror and chess piece tattoo on an upper arm" },
      { src: `${G}/stairwaydove-smile-now-cry-later-tatto.webp`, alt: "Custom full-arm sleeve with stairway and dove imagery" },
    ],
    faqs: [
      {
        question: "How does the custom design process work?",
        answer:
          "You share your idea and references at a consultation, we develop the design, and you review it before the tattoo. You can request a quotation for custom and complex tattoos.",
      },
      {
        question: "What does a custom design cost?",
        answer:
          "There is a £50 fee for the custom design, which goes towards the price of the tattoo when you get it done. The tattoo itself is quoted based on size and complexity.",
      },
      {
        question: "Do I have to pay a deposit?",
        answer:
          "Yes. A £50 deposit is required to book in for a tattoo, and for the 1-hour appointment if you do not have a design.",
      },
      {
        question: "What if I do not have a design in mind?",
        answer:
          "You can book a 1-hour appointment to work on a design with us. Our artists can help you choose a design that fits your style and preferences.",
      },
      {
        question: "Can I bring my own artwork?",
        answer:
          "Yes. Bring sketches, photos or references and we will work from them to create a design that suits your body and the tattoo style.",
      },
    ],
    related: [
      { label: "Black & grey realism", href: "/styles/black-and-grey-realism/" },
      { label: "Memorial tattoos", href: "/styles/memorial-tattoos/" },
      { label: "Cover-up tattoos", href: "/services/cover-up-tattoos/" },
      { label: "All services", href: "/services/" },
    ],
  },
]

export function getLandingPage(section: "styles" | "services", slug: string): LandingPage | undefined {
  return LANDING_PAGES.find((p) => p.section === section && p.slug === slug)
}

export function getLandingSlugs(section: "styles" | "services"): string[] {
  return LANDING_PAGES.filter((p) => p.section === section).map((p) => p.slug)
}
