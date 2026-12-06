import type { MetadataRoute } from "next";

import { getPublishedPosts } from "@/app/content/blog";
import { KVKK_UPDATED } from "@/app/content/kvkk";

const BASE = "https://tanyasan.com";

const STATIC_ROUTES = [
  "/",
  "/hizmetler",
  "/antalya-grafik-tasarim",
  "/antalya-web-tasarim",
  "/antalya-kurumsal-kimlik",
  "/antalya-logo-tasarim",
  "/portfolyo",
  "/portfolyo/emlak-crm-pro",
  "/hakkimda",
  "/iletisim",
  "/blog",
  "/kvkk",
] as const;

/**
 * `lastModified` yalnızca güvenilir bir tarihi olan sayfalarda: blog
 * yazıları (front matter), /blog (en yeni yazı) ve /kvkk (metindeki tarih).
 * Diğer sayfalara build zamanı yazmak her deploy'da "değişti" demek olurdu;
 * arama motorları tutarsız lastmod'u tümden yok saymaya başlıyor.
 */
const KNOWN_DATES: Partial<Record<(typeof STATIC_ROUTES)[number], string>> = {
  "/kvkk": KVKK_UPDATED,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPublishedPosts();
  const latestPost = posts
    .map((post) => post.updated ?? post.date)
    .sort()
    .at(-1);
  return [
    ...STATIC_ROUTES.map((route) => {
      const lastModified = route === "/blog" ? latestPost : KNOWN_DATES[route];
      return {
        url: route === "/" ? BASE : `${BASE}${route}`,
        ...(lastModified ? { lastModified } : {}),
      };
    }),
    ...posts.map((post) => ({
      url: `${BASE}/blog/${post.slug}`,
      lastModified: post.updated ?? post.date,
    })),
  ];
}
