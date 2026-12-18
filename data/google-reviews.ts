import { randomInt } from "node:crypto"

export interface GoogleReview {
  /** Stable Google review identifier */
  id: string
  /** Reviewer name verbatim as shown on Google */
  author: string
  /** Star rating (1–5) as shown on Google */
  rating: 1 | 2 | 3 | 4 | 5
  /** Relative date as displayed on Google when captured (18 Dec 2026) */
  relativeDate: string
  /** Verbatim review text copied from the public Google listing */
  text: string
  /** Direct link to the public Google Business Profile listing */
  listingUrl: string
}

export const GOOGLE_LISTING_URL = "https://maps.app.goo.gl/aUofWWXSFmsiukHt5"

export const GOOGLE_LISTING_META = {
  rating: 5.0,
  totalReviews: 121,
  capturedOn: "2026-12-18",
  listingUrl: GOOGLE_LISTING_URL,
  writeReviewUrl: "https://g.page/r/CaJWy-nqXoSYEBM/review",
} as const

/**
 * Curated pool of 32 genuine customer reviews copied verbatim from the public
 * Google Business Profile listing for ANGEL TATTOOZ (Studio A, 15 Station Parade,
 * Cockfosters, Barnet EN4 0DL) on 18 December 2026.
 *
 * Do not edit, paraphrase, or emit Review/AggregateRating JSON-LD for these.
 */
export const GOOGLE_REVIEWS_POOL: readonly GoogleReview[] = [
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tRd0xVTm5ORVUxYzIwemMzSmphVTVrYmpSNmJXYxAB",
    author: "Jay alexander",
    rating: 5,
    relativeDate: "a month ago",
    text: "Excellent experience. I am very happy with my tattoo, asouvenir of my trip to visit family. Randall was great, the space was immaculately clean, and I got just what I was looking for. Very professional when it came to business and a pleasure to spend a couple hours with him. I got a \"simple, little tattoo\" with a bit of line work involved. He took care to get everything right, from overall size to style to not missing any bits along the way. I can't wait to visit again!\n\nAlso, the studio is beautiful and very well set up, clean, well taken care of. Highly recommend.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2xObmNXRkhRbGw2YzJaWlMycDJTbUpzVG5CME5YYxAB",
    author: "Michael Da Silva",
    rating: 5,
    relativeDate: "3 months ago",
    text: "Randel was super chilled, relaxed and really easy to talk to. It’s not like your typical tattoo studio, where everything is goth and punk rock. The experience was really relaxed and, the fine line details he did were amazing, and I’m really happy with the result. I’ll definitely use him again and recommend him to anyone looking for a great tattoo artist.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tWWVEwUllUV3RNZVZSWVJtVkpORkZpWW0weFQwRRAB",
    author: "Milz",
    rating: 5,
    relativeDate: "4 months ago",
    text: "I couldn’t be happier with the tattoo Randel did for me. From the first conversation to the finished piece, he really listened to what I wanted and brought my idea to life perfectly. The final result came out exactly how I imagined—if anything, even better than I expected.\n\nHis attention to detail, skill, and professionalism really show in his work, and he made me feel comfortable throughout the whole process. I highly recommend Randel to anyone looking for a talented tattoo artist who genuinely cares about delivering amazing results. I’ll definitely be coming back for my next tattoo!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2xoWVpUQmxjRk5sTFhrNGRtNVhiVzFSYVZkbk5XYxAB",
    author: "Louise Eyers",
    rating: 5,
    relativeDate: "4 months ago",
    text: "Amazing experience, very welcoming, love my new tattoo will definitely come back and recommend.\nThank you so much",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT21ocFZrWnhjVFF4UVMxZmJ6aFdkM3BGZEV4cVJIYxAB",
    author: "William",
    rating: 5,
    relativeDate: "3 weeks ago",
    text: "Randal was very good at doing the pieces I requested. I was very happy with the finished result and would absolutely use him again for future tattoos. Looking at his previous work I was very comfortable choosing him to do my pieces",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tsYVYySjRXVGhtWnpkcVF6WnBRMUZHWm1WVVptYxAB",
    author: "Ivy dee",
    rating: 5,
    relativeDate: "2 months ago",
    text: "Randel did my tattoo and it only took him 2 hours for a fairly large detailed tattoo I am so impressed and happy with everything. Very good customer service from everyone too! Thank you 🙏",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tGNWFrVkpNMFJzTWtKMWFXbG5kMlp0UWt4WlRrRRAB",
    author: "Rob Shoreman",
    rating: 5,
    relativeDate: "2 months ago",
    text: "Very good work and great ideas. Really happy with my tatts. Randels work is brilliant down to the last detail.\nAlready looking for my next idea to have inked",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2pnNE4wWkxNVFo1Um1GQldGQlRUVm8zZGpsRmQwRRAB",
    author: "Aarti Pattni",
    rating: 5,
    relativeDate: "2 months ago",
    text: "Randall was welcoming and warm and made the whole experience so I wonderfully enjoyable. He's incredibly skilled and I will definitely be coming back",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT25SWFgxUlpVVFpzV0hOWVpVMWhVRU5zTlZsb2NuYxAB",
    author: "Anu Haider",
    rating: 5,
    relativeDate: "7 months ago",
    text: "Love Angel Tattooz! First time getting a tattoo here and I will be going again. The team are super lovely and Randel you are a genius!  I've never had such a relaxed and genuinely lovely experience getting a tattoo before. Looking forward to seeing everyone again soon!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT25JeE4wZEdPRlpCWmxCT2VETTBZbmswU1hCTVkxRRAB",
    author: "Louise Meally",
    rating: 5,
    relativeDate: "4 months ago",
    text: "Absolutely amazing experience here…\nAbsolutely love my new tattoo, definitely would recommend.\nThank you so much",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT21WR2IxOXJiM0ZUYmxkbVNqZDNTbnBvY0VrMk5IYxAB",
    author: "nicole m",
    rating: 5,
    relativeDate: "2 months ago",
    text: "The workers were really nice and I had a good experience with them I love my new tattoo you pay for what you get x",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2pSdldWSlJWMloyVlhsUFNtWllTVEJMZDNFMFQxRRAB",
    author: "Waleed Mahdy",
    rating: 5,
    relativeDate: "2 months ago",
    text: "First time getting a tattoo done - it was SO GOOD, I had to get a second one straight after — Angelz Tattooz",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tsdmJqaEhUbVZHZEZGM1JFNTNObFJYYld0eFRWRRAB",
    author: "Yazmin Rousou",
    rating: 5,
    relativeDate: "2 weeks ago",
    text: "I got a tattoo coverup today and you could not see my old tattoo that was underneath!! So happy, thank you!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2pGek0xWm1ZVlpUVjNkcFJVUk1RVGhGTWtsVFVIYxAB",
    author: "Olivia Pilson-wood",
    rating: 5,
    relativeDate: "a year ago",
    text: "Randal and Ian are nothing short of amazing @ Angel Tattooz in Barnet! If you are looking for a tattoo, this shop is a serious contender, immaculately clean, beautifully designed, inviting and I was immediately welcomed as soon as I entered the shop and felt comfortable. All communication was timely and accurate, friendly and honest. Payments were quick and simple and no hidden costs! Randal is an absolute Legend who played a wicked playlist throughout my tattoo that I would love and feel comfortable with. Aftercare instructions were spot on and I will 100% be back 🖤🖤🖤 I can’t thank you guys enough 🙏🏻",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2tGUlJVaGtOMVZQYzNwR1VqbGlXazlvYUU5Vk5IYxAB",
    author: "daisy waddell",
    rating: 5,
    relativeDate: "Edited a year ago",
    text: "So so in love with my new tattoo, it has great meaning too me and Ian smashed it out the park! Very impressed and excited to see his progress! He was very reassuring and welcoming!! I’ll be coming back! Thank you to Randell too for important and helpful input!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnSUNMZzhPTzJ3RRAB",
    author: "Hiyaw Zelealem",
    rating: 5,
    relativeDate: "2 years ago",
    text: "Booked an appointment through instagram for Angel Tattooz and all I can say is that I’ve been blown away by the service! From the fast responses, to the complimentary sweets on arrival to the nice chilled vibes of playing whatever music I wanted, I just loved everything about it. The shop is in a nice quiet area in Cockfosters where the tattoo artist RJ really looked after me and even enhanced my original design and made it look 10X better! The owner came in as well and really made me feel at home whilst I was getting my tattoo. I already have 12 tattoos but never experienced a session like this before and believe I have found my new home for tattoos. I will be recommending everyone I know to come to this studio whether it’s your 1st tattoo or your 100th.. Angel Tattooz in Cockfosters is the place to be!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT21rd0xYY3RWV2RhYkcxdmFsRk1hRkJIYWxJMGFtYxAB",
    author: "Olivia",
    rating: 5,
    relativeDate: "a year ago",
    text: "amazing, lovely artist, beautiful work. very comfortable setting and friendly, he was very patient and helped me confirm my design to make sure i was 100% happy with it. i absolutely loved the experience and will be coming back for my future tattoos.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2xvM2JHUlRRWGg2V0hJd2EwaDVVQzFmVFdZMU0zYxAB",
    author: "Lisa Kelly",
    rating: 5,
    relativeDate: "a year ago",
    text: "My first tattoo! Great experience, good advice and a friendly atmosphere.\nRandel was extremely helpful and took time in helping me to decide exactly what I wanted.\nAnd the bonus.....wasn't painful at all.\nA very happy customer.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT25CR0xWTTRZamw0WjFobWJrUm1hVU52V0VkcmVXYxAB",
    author: "Ian Black",
    rating: 5,
    relativeDate: "a year ago",
    text: "If you’re looking for the best tattoo shop in London, look no further than Angel Tattooz. My experience here was fantastic from start to finish. The artists improved my design idea beyond my expectations and the entire process was smooth, and the results are stunning. I’ll definitely be back for more!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnTUN3djdtNzlnRRAB",
    author: "kai carlos",
    rating: 5,
    relativeDate: "a year ago",
    text: "I recently got my first tattoo done here at Angel Tattooz. The service was impeccible, extremely friendly and welcoming.\n\nKeeping things hygenic and professional, they first provided me with a patch test to see if I was eligible for a tattoo. Once this was done, I was then able to secure my booking. Ramon was extremely kind, funny and helpful and guided me through the process of getting my tattoo. He even gave me a biscuit and a hot chocolate while I was waiting. This is an experience I will never forget. I highly reccomend this place. Good vibe, great workers, and professional.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT2psbFZHTlRVVU5CYzE5TVVWUlVUMkptWHpBeVQwRRAB",
    author: "Char Dillon",
    rating: 5,
    relativeDate: "a year ago",
    text: "Angel Tattooz is the best tattoo studio in London, no doubt about it. The staff are professional and the artists are true experts. I was nervous about getting my first tattoo, but they made me feel comfortable and confident. The final piece looks incredible. Thank you, Angel Tattooz!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnSUMzMWVlU2tRRRAB",
    author: "Charlotte Baqai",
    rating: 5,
    relativeDate: "2 years ago",
    text: "I had a tattoo at Angel Tattooz last week and was so happy with it that I went back again today for another one! Both times, Randall was my artist and his work is beautiful…I love both of my tattoos. I was impressed by his skill, professionalism and cleanliness. The whole vibe of the studio is lovely…all the staff/artists are so talented, friendly and accommodating. I would highly recommend it to anyone looking for a tattoo studio.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT21oNFNHZGpNVXRwT1haeGFWTnBhMDVoTjFoVUxVRRAB",
    author: "Alex Richmond",
    rating: 5,
    relativeDate: "a year ago",
    text: "Amazing service, tattoo came out perfectly and the staff are so friendly. genuinely couldn’t recommend more. Randal did my tattoo and was super lovely and talkative whilst also being extremely attentive to detail. Angel tattooz 10/10",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnTUNBMXFTMnVnRRAB",
    author: "Tatyana Hay Da Silva",
    rating: 5,
    relativeDate: "Edited a year ago",
    text: "I had an amazing experience at Angel Tattooz LDN with Randal! He was incredibly lovely, accommodating, and professional throughout the entire process. He made sure I was comfortable and happy with the design, and his attention to detail was top-tier. The studio had a great atmosphere, and I’m beyond happy with my tattoo. Highly recommend Randal to anyone looking for quality work and a great experience!! Definitely book",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT25jNVExSkRlbEprYzJ4eFpFeHNUMHRGWjFreFMxRRAB",
    author: "Keira Hay",
    rating: 5,
    relativeDate: "a year ago",
    text: "I LOVED my experience at Angel Tattooz. He was so thorough making sure I liked the design and placement and really made sure I knew how to look after my tattoo. Me and all of my cousins love him and will definitely be back!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnTUNReU1TaWd3RRAB",
    author: "Georgia Hay",
    rating: 5,
    relativeDate: "a year ago",
    text: "I have found my tattoo artist. Firstly the process was super easy and quick. From the moment I enquired about the services to me booking and paying a deposit it was all super easy.\n\nThen the actual process when arrived for my session. He was on time, talked me through every step, gave his expert opinion and was most importantly was a perfectionist.\n\nI loved my whole experience and can’t wait to do another one. TRULY AMAZING!!!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnSUNYb2FxazhRRRAB",
    author: "Christopher Philippou",
    rating: 5,
    relativeDate: "2 years ago",
    text: "Had a great experience with Angel Tattooz.\nI got my first tattoo here so naturally was quite nervous before but right from the beginning they put me at ease and I was very pleased with the results. Such a lovely team and great customer service. I felt very comfortable being in the shop and love their work. Would highly recommend Randel, he is extremely talented!\nThank you to all of the team.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChZDSUhNMG9nS0VJakk5Wk9objRETlBBEAE",
    author: "Gary Whitmill",
    rating: 5,
    relativeDate: "a year ago",
    text: "Fantastic studio, RJ and the team are very welcoming and the end tattoo is superb. RJ’s attention to detail is brilliant and produces the best work I have seen in a long time so was confident from the start he would do a great job. He took the design I bought him and gave me exactly what I expected. In the 32 years I’ve been getting tattoos I must add this is the most hygienic studio I’ve encountered.",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChZDSUhNMG9nS0VJQ0FnSUM3bFlUTk5nEAE",
    author: "Sharona Hutton",
    rating: 5,
    relativeDate: "2 years ago",
    text: "My partner and I popped in yesterday (after a very easy booking online). We haven't had a tattoo for nearly 10 years so it's been a while visiting a tattoo shop.\n\nImmediately walking in we felt incredibly relaxed, welcomed and knew we were in good hands.\n\nTook a while for us to decide size, font and location of the tattoos. At no point was there any pressure to rush or make a decision quickly,  just supportive reassurance to take our time and get it right.\n\nWe had the most fun afternoon, were incredibly well taken care of and walked out with tattoos we love.\n\nSensational vibes all round! And thrilled to find a place we love so close.\n\nThank you!\n\nWill be back for sure!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnTUN3NExXM3pRRRAB",
    author: "Nathaniel alonzo Rizaldo",
    rating: 5,
    relativeDate: "a year ago",
    text: "I recently got a tattoo at Angel Tattooz, and I couldn’t be happier with the experience! The studio was clean and professional, and the artists were incredibly skilled. They took the time to understand my design and made sure every detail was perfect. The atmosphere was welcoming, which made the whole process even better. If you’re looking for a high-quality tattoo in London, I highly recommend Angel Tattooz!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "Ci9DQUlRQUNvZENodHljRjlvT25WVFpXNW5iMkpJTjFaVVlqRXpja2QyWkUxb2VrRRAB",
    author: "Olivia Moss",
    rating: 5,
    relativeDate: "a year ago",
    text: "Randel did my tattoo and was brilliant. Perfect tattoo and so friendly. Ian was also really welcoming and helpful too. Definitely recommend!",
    listingUrl: GOOGLE_LISTING_URL,
  },
  {
    id: "ChdDSUhNMG9nS0VJQ0FnSUR6amVYMTZnRRAB",
    author: "Tony Webster",
    rating: 5,
    relativeDate: "2 years ago",
    text: "I recently got my first tattoo at Angel Tattooz, and I had a fantastic experience! The staff was incredibly understanding and patient with me, as I was quite nervous. Their friendly demeanor helped to calm my nerves, and I felt very comfortable throughout the process.\n\nMoreover, I found their prices to be quite reasonable compared to other shops in the area. Overall, I'm very pleased with my tattoo and would highly recommend Angel Tattooz to anyone, especially if it's your first time getting inked.",
    listingUrl: GOOGLE_LISTING_URL,
  },
] as const

/**
 * Selects `count` distinct reviews uniformly at random from the pool using
 * Fisher-Yates partial shuffle backed by Node's crypto.randomInt.
 */
export function selectRandomGoogleReviews(count = 6): GoogleReview[] {
  const pool = [...GOOGLE_REVIEWS_POOL]
  const target = Math.min(Math.max(1, count), pool.length)

  for (let i = 0; i < target; i++) {
    const j = i + randomInt(pool.length - i)
    const tmp = pool[i]
    pool[i] = pool[j]
    pool[j] = tmp
  }

  return pool.slice(0, target)
}
