import { connection } from "next/server"
import { Star, ExternalLink, MessageSquarePlus } from "lucide-react"
import {
  GOOGLE_LISTING_META,
  GOOGLE_REVIEWS_POOL,
  selectRandomGoogleReviews,
} from "@/data/google-reviews"

function GoogleGIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.99 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
      />
    </svg>
  )
}

function StarRating({ count }: { count: number }) {
  return (
    <div
      className="flex items-center gap-1"
      role="img"
      aria-label={`${count} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`w-4 h-4 ${
            i < count
              ? "text-[#FBBC05] fill-[#FBBC05]"
              : "text-zinc-600 fill-zinc-600"
          }`}
        />
      ))}
    </div>
  )
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return "?"
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

export function ReviewsSectionFallback() {
  return (
    <section
      className="relative bg-[#121212] py-20 px-4 border-t border-white/5"
      aria-label="Loading Google reviews"
    >
      <div className="container mx-auto max-w-285">
        <div className="h-24 max-w-md mx-auto rounded-lg bg-zinc-900/50 mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div
              key={idx}
              className="h-64 rounded-xl bg-zinc-900/40 border border-white/5"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

interface ReviewsSectionProps {
  /** Number of random reviews to display per request (default 6). */
  count?: number
}

/**
 * Server-rendered Google reviews showcase.
 * Picks a fresh random subset from the curated verbatim Google reviews pool on
 * every request with zero client JS and CSS-only animations.
 * Intentionally emits NO Review or AggregateRating JSON-LD.
 */
export async function ReviewsSection({ count = 6 }: ReviewsSectionProps) {
  await connection()

  const reviews = selectRandomGoogleReviews(count)
  const { rating, totalReviews, listingUrl, writeReviewUrl } = GOOGLE_LISTING_META

  return (
    <section
      className="relative bg-[#121212] py-20 px-4 border-t border-white/5"
      id="reviews"
      aria-labelledby="google-reviews-heading"
    >
      <div className="container mx-auto max-w-285">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4">
            <GoogleGIcon className="w-4 h-4" />
            <span className="text-xs font-semibold tracking-wider text-zinc-200 uppercase">
              Google Reviews
            </span>
          </div>

          <h2
            id="google-reviews-heading"
            className="text-[#FAD5E6] font-hey text-[45px] md:text-[65px] leading-none font-normal mb-4"
          >
            Ink-Credible Stories
          </h2>

          {/* True Live Google Listing Summary */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 text-sm md:text-base text-zinc-200">
            <span className="font-bold text-white text-lg">
              {rating.toFixed(1)}
            </span>
            <div
              className="flex items-center gap-1"
              role="img"
              aria-label={`Rated ${rating.toFixed(1)} out of 5 stars on Google`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  aria-hidden="true"
                  className="w-5 h-5 text-[#FBBC05] fill-[#FBBC05]"
                />
              ))}
            </div>
            <span className="text-zinc-500" aria-hidden="true">
              ·
            </span>
            <a
              href={listingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-200 font-medium underline decoration-white/30 underline-offset-4 hover:text-[#FAD5E6] hover:decoration-[#FAD5E6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] rounded-xs"
            >
              {totalReviews} Google Reviews
            </a>
          </div>

          <p className="mt-2 text-xs md:text-sm text-zinc-400">
            Showing {reviews.length} of {GOOGLE_REVIEWS_POOL.length} curated client reviews from our live Google listing
          </p>
        </div>

        {/* Reviews Grid (mobile-first: 1 col -> 2 cols -> 3 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {reviews.map((review, idx) => (
            <article
              key={review.id}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="review-card-animate bg-zinc-900/60 border border-white/10 rounded-xl p-6 flex flex-col justify-between hover:border-[#D4C59D]/40 transition-colors duration-300"
            >
              <figure className="flex flex-col flex-1 justify-between">
                <div>
                  {/* Stars & Relative Date */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <StarRating count={review.rating} />
                    <span className="text-xs text-zinc-400">
                      {review.relativeDate}
                    </span>
                  </div>

                  {/* Verbatim Review Text */}
                  <blockquote className="text-zinc-200 font-sans text-[15px] font-normal leading-relaxed mb-6 whitespace-pre-line">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                </div>

                {/* Author & Google Attribution */}
                <figcaption className="flex items-center justify-between gap-3 pt-4 border-t border-white/5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      aria-hidden="true"
                      className="w-10 h-10 shrink-0 rounded-full bg-[#D4C59D]/20 text-[#D4C59D] font-bold flex items-center justify-center text-sm border border-[#D4C59D]/30"
                    >
                      {getInitials(review.author)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white font-semibold text-sm leading-tight truncate">
                        {review.author}
                      </p>
                      <p className="text-xs text-zinc-400 flex items-center gap-1.5 mt-0.5">
                        <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Google Review</span>
                      </p>
                    </div>
                  </div>
                  <a
                    href={review.listingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${review.author}'s review on Google`}
                    className="shrink-0 text-xs text-zinc-400 hover:text-[#D4C59D] transition-colors inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D] focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-900 rounded-xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="sr-only">Open on Google</span>
                  </a>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a
            href={listingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D4C59D] text-zinc-950 font-semibold text-[15px] py-3.5 px-8 rounded-[3px] tracking-wide transition-colors duration-300 hover:bg-white hover:text-black shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4C59D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            Read All {totalReviews} Reviews on Google
          </a>

          <a
            href={writeReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-[#FAD5E6] border border-[#FAD5E6]/40 font-semibold text-[15px] py-3.5 px-8 rounded-[3px] tracking-wide transition-colors duration-300 hover:bg-[#FAD5E6]/10 hover:border-[#FAD5E6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAD5E6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
          >
            <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
            Write a Google Review
          </a>
        </div>
      </div>
    </section>
  )
}
