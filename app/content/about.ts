/**
 * /hakkimda metninin TEK KAYNAĞI. İki tüketici: sayfanın kendisi ve
 * Markdown sürümü (app/lib/siteMarkdown.ts — llms-full.txt ve
 * `Accept: text/markdown`). Sayfa dosyası Next'in izin verdiği dışında
 * export veremediği için metin buraya taşındı; METİN DEĞİŞMEDİ.
 */

/** Başlık bandındaki lead paragrafı. */
export const ABOUT_LEAD =
  "Yaklaşık 20 yıllık grafik tasarım ve dijital pazarlama deneyimiyle markalara stratejik iletişim çözümleri geliştiren bir tasarım ve marka yönetimi uzmanıyım. Farklı sektörlerde Google Ads ve Meta reklam yönetimi, sosyal medya stratejileri ve kurumsal iletişim projeleri tasarlayarak markaların büyüme hedeflerine katkı sağladım.";

/**
 * Anlatı gövdesi. Paragraflar eski tanyasan.com/hakkimda sayfasından, "biz"
 * dilinde (kullanıcı onayladı — bkz. design-system §10). Yıl/kurum/ekip
 * verisi bu metinde de YOK, tarihli bir kilometre taşı rayı bu yüzden
 * kurulmadı — bölümler 01/02/03 ile numaralanıyor.
 */
export const CHAPTERS = [
  {
    id: "yol",
    title: "YOL",
    paragraphs: [
      "Grafik tasarım ve pazarlamayı bütüncül bir yaklaşımla ele alıyoruz. Her marka için özgün, yaratıcı ve sonuç odaklı stratejiler oluşturarak hem dijital hem de fiziksel pazarda sürdürülebilir bir marka değeri inşa etmelerine yardımcı oluyoruz.",
    ],
  },
  {
    id: "yazilima-gecis",
    title: "YAZILIMA GEÇİŞ",
    paragraphs: [
      "Kurumsal kimlik tasarımından baskı yönetimine, outdoor ve indoor reklam çalışmalarından Google ve Meta platformlarında stratejik kampanya yönetimine kadar kapsamlı pazarlama hizmetleri sunuyoruz. Zamanla bu hizmetlere yazılım geliştirmeyi de kattık — markaların süreçlerini dijitalleştiren, ölçeklenebilir sistemler kuruyoruz.",
    ],
    // Brief §5.2: emlakcrmpro.com bağlantısı SADECE vaka çalışması sayfasının
    // sonunda yer alacak — buradaki hedef iç rota (/hizmetler ile aynı kural).
    cta: { href: "/portfolyo/emlak-crm-pro", label: "Emlak CRM Pro'yu İncele" },
  },
  {
    id: "bugun",
    title: "BUGÜN",
    paragraphs: [
      "Amacımız, markanın bilinirliğini artırmak, hedef kitleye doğru temas noktaları üzerinden ulaşmak ve uzun vadeli marka değeri oluşturmaktır.",
    ],
  },
] as const;
