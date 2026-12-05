import { llmsTxt, markdownResponse } from "@/app/lib/siteMarkdown";

/** /llms.txt — yapay zekâ ajanları için site dizini (llmstxt.org).
 * Derleme anında üretilir; içerik modülleri değişince kendiliğinden güncellenir. */
export const dynamic = "force-static";

export function GET() {
  return markdownResponse(llmsTxt(), { contentType: "text/plain; charset=utf-8" });
}
