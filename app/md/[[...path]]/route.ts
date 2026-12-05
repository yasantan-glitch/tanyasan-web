import { markdownPages, markdownResponse } from "@/app/lib/siteMarkdown";

/**
 * Sayfaların Markdown sürümü. Doğrudan çağrılmaz: next.config.ts'teki
 * rewrites `/hizmetler.md` gibi adresleri ve `Accept: text/markdown` ile
 * gelen sayfa isteklerini buraya yönlendirir. Hepsi derleme anında üretilir;
 * listede olmayan yol 404.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [...markdownPages().keys()].map((path) => ({
    path: path === "/" ? [] : path.slice(1).split("/"),
  }));
}

export async function GET(_request: Request, ctx: RouteContext<"/md/[[...path]]">) {
  const { path } = await ctx.params;
  const route = path?.length ? `/${path.join("/")}` : "/";
  const page = markdownPages().get(route);
  if (!page) return new Response("Bulunamadı\n", { status: 404 });
  return markdownResponse(page.render(), { canonicalPath: route });
}
