"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { motion, AnimatePresence } from "framer-motion"
import { GALLERY_HERO_IMAGE, GALLERY_ITEMS } from "@/config/gallery.config"


export default function GalleryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#121212]">
      <SiteHeader />

      <main className="flex-1">

        {/* =========================================
            1. HERO SECTION
           ========================================= */}
        <section className="relative w-full py-[150px] flex items-center justify-center overflow-hidden border-b border-white/5">
          <div className="absolute inset-0 z-0">
            <Image
              src={GALLERY_HERO_IMAGE.src}
              alt={GALLERY_HERO_IMAGE.alt}
              fill
              className="object-cover object-center"
              priority
            />
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/65" />
          </div>

          <div className="relative z-10 text-center">
            <h1 className="text-[#FAD5E6] font-hey text-[60px] md:text-[90px] leading-none drop-shadow-xl">
              Gallery
            </h1>
          </div>
        </section>

        {/* =========================================
            2. FILTERABLE GALLERY
           ========================================= */}
        <GalleryGrid />

        {/* =========================================
            3. CTA SECTION
           ========================================= */}
        <section className="relative bg-[#121212] py-16 px-4 border-t border-white/5">
          <div className="container mx-auto max-w-[1140px] flex flex-col items-center text-center gap-6">
            <h2 className="text-[#FAD5E6] font-hey text-[45px] md:text-[65px] leading-[1] font-normal">
              Ready to Get Inked?
            </h2>
            <div className="max-w-[650px]">
              <p className="text-white font-sans text-[16px] font-normal leading-relaxed">
                Take the first step towards your tattoo journey. Secure your spot or inquire about our services.
                Let’s bring your ink dreams to life.
              </p>
            </div>
            <Link
              href="/bookings/"
              className="inline-block bg-[#D4C59D] text-zinc-950 font-semibold text-[15px] font-medium py-3 px-8 rounded-[3px] tracking-wide transition-all duration-300 hover:bg-white hover:text-black mt-2"
            >
              Book Now
            </Link>
          </div>
        </section>

      </main>
      <SiteFooter />
    </div>
  )
}

/* --- GALLERY COMPONENT --- */

const CATEGORIES = ["All", "Arm", "Back/Chest", "Face", "Neck", "Leg"]

function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState("All")

  // Filter items based on active category
  const filteredItems = activeFilter === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeFilter)

  return (
    <section className="bg-[#121212] py-16 px-4">
      <div className="container mx-auto max-w-[1140px]">

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-[6px] text-[15px] uppercase tracking-wide transition-all duration-300 ${activeFilter === cat
                ? "bg-[#D4C59D] text-zinc-950 font-semibold"
                : "bg-transparent text-[#FAD5E6] hover:bg-[#FAD5E6] hover:text-black"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Image Grid with Animation */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="relative aspect-[2/3] overflow-hidden rounded-[8px] group bg-[#1a1a1a]"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-[#D4C59D] text-zinc-950 text-xs font-semibold px-3 py-1 rounded uppercase">
                    {item.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}