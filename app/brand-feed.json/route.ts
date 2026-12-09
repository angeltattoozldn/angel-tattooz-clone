import { NextResponse } from "next/server"
import { buildBrandFeedJson } from "@/lib/brand-feeds"

export async function GET() {
  const payload = buildBrandFeedJson()
  return NextResponse.json(payload, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
      "Access-Control-Allow-Origin": "*",
    },
  })
}
