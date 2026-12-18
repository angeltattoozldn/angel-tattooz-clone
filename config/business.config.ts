export interface BusinessLocation {
  businessName: string
  primaryAddress: {
    street: string
    area: string
    city: string
    postcode: string
    country: string
    state: "confirmed" | "TBC"
    buildingContext?: string
  }
  contact: {
    phone: string
    phoneDisplay: string
    phone2: string
    phone2Display: string
    whatsapp: string
    email: string
  }
  geo: {
    latitude: number
    longitude: number
  }
  openingHours: {
    monday: string
    tuesday: string
    wednesday: string
    thursday: string
    friday: string
    saturday: string
    sunday: string
  }
  relocation: {
    isRelocating: boolean
    note?: string
    estimatedDate?: string
  }
  social: {
    facebook: string
    instagram: string
    twitter: string
    tiktok: string
    youtube: string
    pinterest: string
  }
  reviews: {
    googleRating: number
    reviewCount: number
    googleReviewUrl: string
    googleMapsUrl: string
  }
}


export const businessConfig = {
  name: "Angel Tattooz",
  legalName: "Angel Tattooz London",
  brandName: "Angel Tattooz Cockfosters",
  email: "ink@angeltattooz.co.uk",
  bookingEmail: process.env.BOOKING_NOTIFICATION_EMAIL || "ink@angeltattooz.co.uk",
  telephone: "07949 123424",
  telephoneInternational: "+44 7949 123424",
  telephoneClean: "+447949123424",
  bookingUrl: "https://www.angeltattooz.co.uk/bookings/",
  whatsappUrl: "https://wa.me/447949123424?text=Hi%20Angel%20Tattooz%2C%20I%20would%20like%20to%20book%20a%20consultation.",
  address: {
    street: "Studio A, 15 Station Parade, Cockfosters Road",
    locality: "Cockfosters",
    city: "Barnet",
    region: "London",
    postcode: "EN4 0DL",
    country: "GB",
    landmark: "Directly adjacent to Cockfosters Underground Station and Costa Coffee",
  },
  geo: {
    latitude: 51.6485542,
    longitude: -0.1475142,
  },
  cid: "10990013353728628386",
  hours: {
    display: "Mon - Sun: 11:30 AM - 6:30 PM",
    schedule: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "11:30",
        closes: "18:30",
      },
    ],
  },
  businessName: "Angel Tattooz",
  primaryAddress: {
    street: "Studio A, 15 Station Parade, Cockfosters Road",
    area: "Cockfosters",
    city: "Barnet",
    postcode: "EN4 0DL",
    country: "United Kingdom",
    state: "confirmed" as const,
  },
  contact: {
    phone: "+447949123424",
    phoneDisplay: "07949 123424",
    phone2: "+447949123424",
    phone2Display: "07949 123424",
    whatsapp: "+447949123424",
    email: "ink@angeltattooz.co.uk",
  },
  openingHours: {
    monday: "11:30 AM – 6:30 PM",
    tuesday: "11:30 AM – 6:30 PM",
    wednesday: "11:30 AM – 6:30 PM",
    thursday: "11:30 AM – 6:30 PM",
    friday: "11:30 AM – 6:30 PM",
    saturday: "11:30 AM – 6:30 PM",
    sunday: "11:30 AM – 6:30 PM",
  },
  walkInNote:
    "Walk-ins are welcome, but we recommend calling or messaging us on WhatsApp before visiting to confirm artist availability and avoid disappointment.",
  parking: {
    summary:
      "Pay and display parking outside on Station Parade (free on Sundays), plus free parking on nearby side roads.",
    short: "Pay and display outside on Station Parade, free on nearby side roads, and free outside on Sundays.",
    details: [
      "Pay and display outside on Station Parade",
      "Free on nearby side roads",
      "Free outside on Sundays",
    ],
  },
  pricing: {
    minimum: "£60–£80",
    hourly: "£80–£130",
    daily: "£450–£750",
    deposit: "£50",
    summary:
      "Minimum £60–£80, hourly £80–£130, daily £450–£750 depending on style and detail, with a £50 deposit required to secure your appointment.",
  },
  relocation: {
    isRelocating: true,
    note: "Studio A, 15 Station Parade, Cockfosters Road, Cockfosters, Barnet EN4 0DL — Next door to Costa Coffee",
    estimatedDate: undefined,
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61558770900820",
    instagram: "https://www.instagram.com/angeltattoozldn/",
    twitter: "https://twitter.com/angeltattooz",
    tiktok: "https://www.tiktok.com/@angeltattoozldn",
    youtube: "https://www.youtube.com/channel/UC6rRXUxTs7eu7rZZtfDXqkQ",
    pinterest: "https://www.pinterest.com/ink1180/",
  },
  reviews: {
    googleRating: 5.0,
    reviewCount: 121,
    googleReviewUrl: "https://g.page/r/CaJWy-nqXoSYEBM/review",
    googleMapsUrl: "https://maps.app.goo.gl/aUofWWXSFmsiukHt5",
  },
};

export const BUSINESS_CONFIG = businessConfig;

export function getFullAddress(): string {
  const { street, area, city, postcode } = businessConfig.primaryAddress
  return `${street}, ${area}, ${city} ${postcode}`
}

export function isLocationConfirmed(): boolean {
  return businessConfig.primaryAddress.state === "confirmed"
}
