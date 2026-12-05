import { CONTACT } from "@/app/content/contact";

/**
 * /kvkk — Kişisel Verilerin Korunması Kanunu (6698) kapsamında aydınlatma
 * metni ve gizlilik politikası. TEK KAYNAK: sayfa ve Markdown sürümü
 * (app/lib/siteMarkdown.ts) buradan okur.
 *
 * Metin sitenin GERÇEK davranışından yazıldı (Aralık 2026): tek veri toplama
 * noktası /iletisim formu; form Server Action ile Resend üzerinden e-postaya
 * dönüşüyor (app/iletisim/actions.ts); site Vercel'de barınıyor; analiz,
 * reklam veya izleme çerezi yok, gömülü harita yok (design-system §11).
 * Bunlardan biri değişirse (ör. analiz aracı eklenirse) bu metin de
 * güncellenmeli. Hukuki danışmanlık yerine geçmez.
 */

export const KVKK_UPDATED = "2026-12-05";

export interface KvkkSection {
  id: string;
  title: string;
  paragraphs: readonly string[];
  list?: readonly string[];
}

export const KVKK_INTRO =
  "Bu metin, tanyasan.com'u ziyaret ettiğinizde ve iletişim formunu kullandığınızda kişisel verilerinizin nasıl işlendiğini 6698 sayılı Kişisel Verilerin Korunması Kanunu'nun (KVKK) 10. maddesi uyarınca açıklar.";

export const KVKK_SECTIONS: readonly KvkkSection[] = [
  {
    id: "veri-sorumlusu",
    title: "Veri sorumlusu",
    paragraphs: [
      `Tan Yasan Reklam ve Tasarım Ajansı adına Tan Yasan — ${CONTACT.address.lines.join(", ")}. E-posta: ${CONTACT.email}, telefon: ${CONTACT.phone.display}.`,
    ],
  },
  {
    id: "islenen-veriler",
    title: "Hangi verileri işliyoruz?",
    paragraphs: [
      "Yalnızca iletişim formuna kendi yazdığınız bilgileri işliyoruz:",
    ],
    list: [
      "Ad soyad",
      "E-posta adresi",
      "Telefon numarası (isteğe bağlı)",
      "Konu ve mesaj içeriği",
    ],
  },
  {
    id: "amac-ve-hukuki-sebep",
    title: "Amaç ve hukuki sebep",
    paragraphs: [
      "Bu bilgiler yalnızca talebinize dönüş yapmak, teklif hazırlamak ve sizinle iletişim kurmak amacıyla işlenir. Hukuki sebep, KVKK m.5/2-c (bir sözleşmenin kurulmasıyla doğrudan ilgili olması) ve m.5/2-f (meşru menfaat) hükümleridir. Verileriniz pazarlama listelerine eklenmez, satılmaz ve reklam amacıyla kullanılmaz.",
    ],
  },
  {
    id: "aktarim",
    title: "Kimlere aktarılır?",
    paragraphs: [
      "Verileriniz üçüncü kişilerle paylaşılmaz. Formun teknik olarak çalışması için yalnızca şu hizmet sağlayıcılar, veri işleyen sıfatıyla kullanılır:",
    ],
    list: [
      "Resend — form mesajını e-posta olarak iletir (sunucuları yurt dışında).",
      "Vercel — sitenin barındırıldığı altyapı; güvenlik ve işletim için standart sunucu kayıtları (IP adresi, tarayıcı bilgisi, istek zamanı) tutar (sunucuları yurt dışında).",
    ],
  },
  {
    id: "yurt-disi",
    title: "Yurt dışına aktarım",
    paragraphs: [
      "Yukarıdaki sağlayıcıların sunucuları Türkiye dışında olduğundan, formu göndermeniz verilerinizin bu hizmetlerin altyapısında işlenmesi sonucunu doğurur. Bu aktarım KVKK m.9 kapsamında, talebinizi iletmek için zorunlu olduğu ölçüde yapılır.",
    ],
  },
  {
    id: "cerezler",
    title: "Çerezler",
    paragraphs: [
      "Sitede analiz, reklam veya izleme amaçlı çerez kullanılmaz; gömülü harita ya da üçüncü taraf takip kodu da yoktur. Bu nedenle bir çerez onay penceresi göstermiyoruz.",
    ],
  },
  {
    id: "saklama",
    title: "Saklama süresi",
    paragraphs: [
      "Form mesajları e-posta kutumuzda, talebiniz ve olası iş ilişkisi süresince, yasal saklama yükümlülükleri saklı kalmak kaydıyla tutulur; amaç ortadan kalktığında silinir.",
    ],
  },
  {
    id: "haklariniz",
    title: "Haklarınız",
    paragraphs: [
      "KVKK m.11 uyarınca verilerinizin işlenip işlenmediğini öğrenme, bilgi talep etme, işleme amacını öğrenme, aktarıldığı kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini, silinmesini ya da yok edilmesini isteme, itiraz etme ve zarara uğramanız hâlinde tazminat talep etme haklarına sahipsiniz.",
      `Başvurularınızı ${CONTACT.email} adresine iletebilirsiniz; en geç 30 gün içinde ücretsiz olarak yanıtlanır.`,
    ],
  },
];
