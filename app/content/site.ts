/**
 * Site kimliğinin TEK KAYNAĞI: alan adı, ad ve JSON-LD düğümlerinin `@id`'leri.
 * Sayfalardaki JSON-LD blokları birbirine bu id'lerle bağlanır (ör. hizmet →
 * `provider: { "@id": BUSINESS_ID }`); arama motorları ve yapay zekâ
 * tarayıcıları ayrı sayfalardaki düğümleri tek bir varlık grafiğinde
 * birleştirebilsin diye id'ler her yerde aynı yazılmalı.
 */
export const SITE_URL = "https://tanyasan.com";
export const SITE_NAME = "Tan Yasan Reklam ve Tasarım Ajansı";

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/hakkimda#person`;

/** Kısa tanım — llms.txt'nin özeti ve JSON-LD açıklamaları. */
export const SITE_SUMMARY =
  "Antalya merkezli reklam ve tasarım ajansı. 20 yıla yakın tecrübeyle grafik tasarım, dijital pazarlama (Google Ads, Meta reklamları, sosyal medya), web tasarımı, özel yazılım geliştirme, fotoğraf & video çekimi ve danışmanlık & eğitim hizmetleri veriyor. Kurucusu Tan Yasan. Türkiye'nin her yerinden proje alıyor.";
