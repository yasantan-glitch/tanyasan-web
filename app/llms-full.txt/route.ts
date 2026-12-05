import { llmsFullTxt, markdownResponse } from "@/app/lib/siteMarkdown";

/** /llms-full.txt — sitenin tüm metni tek Markdown dosyasında. */
export const dynamic = "force-static";

export function GET() {
  return markdownResponse(llmsFullTxt(), { contentType: "text/plain; charset=utf-8" });
}
