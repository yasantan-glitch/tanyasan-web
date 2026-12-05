import { ABOUT_LEAD, CHAPTERS } from "@/app/content/about";
import { categoryName, getPublishedPosts, type BlogPost } from "@/app/content/blog";
import { CONTACT } from "@/app/content/contact";
import {
  CASE_APPROACH,
  CASE_EXTERNAL,
  CASE_FIELD_NOTE,
  CASE_FIELD_USERS,
  CASE_MODULES,
  CASE_PARAGRAPHS,
  CASE_PROBLEM,
} from "@/app/content/emlakCrmPro";
import { KVKK_INTRO, KVKK_SECTIONS, KVKK_UPDATED } from "@/app/content/kvkk";
import { SERVICES, serviceName } from "@/app/content/services";
import { SITE_NAME, SITE_SUMMARY, SITE_URL } from "@/app/content/site";
import { SOCIAL_LINKS } from "@/app/content/socialLinks";

/**
 * Sitenin Markdown sürümü — yapay zekâ ajanları ve LLM tarayıcıları için.
 * Üç tüketici:
 *  - /llms.txt         (app/llms.txt/route.ts) — kısa dizin,
 *  - /llms-full.txt    (app/llms-full.txt/route.ts) — tüm metin tek dosyada,
 *  - sayfa başına .md  (app/md/[[...path]]/route.ts) — `/hizmetler.md` ya da
 *    `Accept: text/markdown` ile istenen sayfa (next.config.ts rewrites).
 *
 * Metin YAZILMAZ, içerik modüllerinden okunur (services.ts, about.ts,
 * emlakCrmPro.ts, kvkk.ts, content/blog/*.md): sayfa değişince Markdown da
 * değişir, ikinci bir kopya bayatlamaz.
 */

const abs = (path: string) => (path === "/" ? SITE_URL : `${SITE_URL}${path}`);

/** Sayfanın Markdown adresi: "/" → "/index.md", "/hizmetler" → "/hizmetler.md". */
export const mdPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);

function contactBlock(): string {
  return [
    "## İletişim",
    "",
    `- E-posta: ${CONTACT.email}`,
    `- Telefon: ${CONTACT.phone.display}`,
    `- Adres: ${CONTACT.address.lines.join(", ")}`,
    `- Teklif formu: ${abs("/iletisim")}`,
    ...SOCIAL_LINKS.map((social) => `- ${social.label}: ${social.href}`),
  ].join("\n");
}

function servicesBody(level: "##" | "###"): string {
  return SERVICES.map((service) =>
    [
      `${level} ${serviceName(service)}`,
      "",
      service.lead,
      "",
      ...service.body.flatMap((paragraph) => [paragraph, ""]),
      ...service.items.map((item) => `- ${item}`),
      "",
      `Ayrıntı: ${abs(`/hizmetler#${service.id}`)}`,
    ].join("\n"),
  ).join("\n\n");
}

function homeMd(): string {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SUMMARY}`,
    "",
    "20 yıla yakın tecrübeyle markaların görünen yüzünü tasarlıyor, arkada çalışan sistemini kuruyoruz. Kurumsal kimlikten reklam kampanyasına, web sitesinden işinizi yürüten yazılıma kadar hepsi tek ekipten çıkıyor.",
    "",
    "## Hizmetler",
    "",
    ...SERVICES.map(
      (service) =>
        `- [${serviceName(service)}](${abs(`/hizmetler#${service.id}`)}): ${service.items.join(", ")}`,
    ),
    "",
    "## Öne çıkan iş",
    "",
    `- [Emlak CRM Pro vaka çalışması](${abs("/portfolyo/emlak-crm-pro")}): ${CASE_PARAGRAPHS[0]}`,
    "",
    contactBlock(),
  ].join("\n");
}

function servicesMd(): string {
  return [
    "# Hizmetler",
    "",
    "Bir markanın tasarımını yapan ekiple, o markanın işini yürüten yazılımı kuran ekip aynı. Altı hizmet çizgisi:",
    "",
    servicesBody("##"),
    "",
    contactBlock(),
  ].join("\n");
}

function aboutMd(): string {
  return [
    "# Tan Yasan",
    "",
    ABOUT_LEAD,
    "",
    ...CHAPTERS.flatMap((chapter) => [
      `## ${chapter.title.charAt(0)}${chapter.title.slice(1).toLocaleLowerCase("tr-TR")}`,
      "",
      ...chapter.paragraphs.flatMap((paragraph) => [paragraph, ""]),
    ]),
    contactBlock(),
  ].join("\n");
}

function contactMd(): string {
  return [
    "# İletişim",
    "",
    "Bir logo mu, bir kampanya mı, yoksa işinizi yürüten bir sistem mi — hangisi olduğuna birlikte karar verebiliriz. Antalya'da çalışıyoruz, Türkiye'nin her yerinden proje alıyoruz.",
    "",
    contactBlock(),
  ].join("\n");
}

function caseMd(): string {
  return [
    "# Emlak CRM Pro — vaka çalışması",
    "",
    ...CASE_PARAGRAPHS.flatMap((paragraph) => [paragraph, ""]),
    "## Problem",
    "",
    ...CASE_PROBLEM,
    "",
    "## Yaklaşım",
    "",
    ...CASE_APPROACH,
    "",
    "## Modüller",
    "",
    ...CASE_MODULES.map((module) => `- ${module.title.charAt(0)}${module.title.slice(1).toLocaleLowerCase("tr-TR")}`),
    "",
    "## Sahada",
    "",
    CASE_FIELD_NOTE,
    "",
    ...CASE_FIELD_USERS.map((user) => `- ${user.name}`),
    "",
    `Ürün sitesi: ${CASE_EXTERNAL.href}`,
  ].join("\n");
}

function postMd(post: BlogPost): string {
  return [
    `# ${post.title}`,
    "",
    `> ${post.excerpt}`,
    "",
    `Yazar: Tan Yasan · Yayın: ${post.date}${post.updated ? ` · Güncelleme: ${post.updated}` : ""} · Kategori: ${categoryName(post.category)}`,
    "",
    post.markdown,
  ].join("\n");
}

function blogIndexMd(posts: readonly BlogPost[]): string {
  return [
    "# Blog",
    "",
    "Web tasarım, dijital pazarlama ve yazılım üzerine yazılar.",
    "",
    ...posts.map(
      (post) => `- [${post.title}](${abs(`/blog/${post.slug}`)}) (${post.date}): ${post.excerpt}`,
    ),
  ].join("\n");
}

function kvkkMd(): string {
  return [
    "# KVKK Aydınlatma Metni ve Gizlilik Politikası",
    "",
    KVKK_INTRO,
    "",
    `Son güncelleme: ${KVKK_UPDATED}`,
    "",
    ...KVKK_SECTIONS.flatMap((section) => [
      `## ${section.title}`,
      "",
      ...section.paragraphs.flatMap((paragraph) => [paragraph, ""]),
      ...(section.list ? [...section.list.map((item) => `- ${item}`), ""] : []),
    ]),
  ].join("\n");
}

/**
 * Markdown sürümü olan her sayfa: yol → üretici. `/portfolyo` (görsel
 * galerisi) bilerek yok; metni olmayan bir sayfanın Markdown'ı boş olurdu.
 */
export function markdownPages(): Map<string, { title: string; render: () => string }> {
  const posts = getPublishedPosts();
  const pages = new Map<string, { title: string; render: () => string }>([
    ["/", { title: SITE_NAME, render: homeMd }],
    ["/hizmetler", { title: "Hizmetler", render: servicesMd }],
    ["/hakkimda", { title: "Hakkımda: Tan Yasan", render: aboutMd }],
    ["/iletisim", { title: "İletişim", render: contactMd }],
    ["/portfolyo/emlak-crm-pro", { title: "Emlak CRM Pro vaka çalışması", render: caseMd }],
    ["/blog", { title: "Blog", render: () => blogIndexMd(posts) }],
    ["/kvkk", { title: "KVKK Aydınlatma Metni", render: kvkkMd }],
  ]);
  for (const post of posts) {
    pages.set(`/blog/${post.slug}`, { title: post.title, render: () => postMd(post) });
  }
  return pages;
}

/** llmstxt.org biçimi: H1, alıntı özet, bölümlenmiş bağlantı listeleri. */
export function llmsTxt(): string {
  const posts = getPublishedPosts();
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${abs(mdPath(path))})${note ? `: ${note}` : ""}`;

  return [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_SUMMARY}`,
    "",
    `Bağlantılar sayfaların Markdown sürümlerine gider; HTML sürümü aynı adresin .md'siz hâlidir. Tüm metin tek dosyada: ${abs("/llms-full.txt")}`,
    "",
    "## Ajans",
    "",
    link("Anasayfa", "/", "ajansın kısa tanıtımı ve hizmet özeti"),
    link("Hizmetler", "/hizmetler", SERVICES.map(serviceName).join(", ")),
    link("Hakkımda", "/hakkimda", "kurucu Tan Yasan"),
    link("İletişim", "/iletisim", `${CONTACT.email} · ${CONTACT.phone.display} · Konyaaltı / Antalya`),
    "",
    "## Portfolyo",
    "",
    link("Emlak CRM Pro vaka çalışması", "/portfolyo/emlak-crm-pro", "sıfırdan tasarlanıp kodlanan emlak ofisi yazılımı"),
    `- [Portfolyo galerisi](${abs("/portfolyo")}): grafik tasarım, sosyal medya ve kampanya işleri (görsel ağırlıklı, HTML)`,
    "",
    "## Blog",
    "",
    ...posts.map((post) => link(post.title, `/blog/${post.slug}`, post.excerpt)),
    "",
    "## Optional",
    "",
    link("KVKK Aydınlatma Metni ve Gizlilik Politikası", "/kvkk"),
    `- [Site haritası](${abs("/sitemap.xml")})`,
    "",
  ].join("\n");
}

/** Tüm sayfaların Markdown'ı art arda, kaynak adresleriyle. */
export function llmsFullTxt(): string {
  const parts = [...markdownPages()].map(
    ([path, page]) => `<!-- Kaynak: ${abs(path)} -->\n\n${page.render()}`,
  );
  return `${parts.join("\n\n---\n\n")}\n`;
}

/** Ortak yanıt başlıkları. `canonical` HTML sürümünü gösterir; Markdown
 * kopyaları arama dizininde HTML'in yerine geçmesin diye `noindex`
 * (llms.txt dosyalarına verilmez — onlar kendileri birer giriş noktası). */
export function markdownResponse(
  body: string,
  opts: { canonicalPath?: string; contentType?: string } = {},
): Response {
  const headers: Record<string, string> = {
    "Content-Type": opts.contentType ?? "text/markdown; charset=utf-8",
    Vary: "Accept",
  };
  if (opts.canonicalPath) {
    headers.Link = `<${abs(opts.canonicalPath)}>; rel="canonical"`;
    headers["X-Robots-Tag"] = "noindex";
  }
  return new Response(body, { headers });
}
