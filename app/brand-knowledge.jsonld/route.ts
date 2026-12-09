import { NextResponse } from "next/server"
import { buildBrandKnowledgeJsonLd } from "@/lib/brand-feeds"

export async function GET() {
  const payload = buildBrandKnowledgeJsonLd()
  return NextResponse.json(payload, {
    headers: {
      "Content-Type": "application/ld+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
