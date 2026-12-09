import { SchemaScript } from "@/components/schema-script"
import { generateVideoObjectSchema, type VideoObjectInput } from "@/lib/schema"

interface VideoObjectSchemaProps {
  /**
   * Supply verified video metadata (real title, description, HTTPS thumbnailUrl,
   * ISO-8601 uploadDate, and HTTPS contentUrl or embedUrl). When null/undefined
   * or incomplete, no JSON-LD script is rendered so fake/placeholder video data
   * is never emitted to search engines.
   */
  video?: VideoObjectInput | null
}

export function VideoObjectSchema({ video }: VideoObjectSchemaProps) {
  const schema = generateVideoObjectSchema(video)
  if (!schema) {
    return null
  }
  return <SchemaScript schema={schema} />
}
