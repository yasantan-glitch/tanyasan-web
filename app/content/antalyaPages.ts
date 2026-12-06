/**
 * Antalya hizmet sayfaları (/antalya-grafik-tasarim, /antalya-web-tasarim,
 * /antalya-kurumsal-kimlik, /antalya-logo-tasarim): "Antalya + hizmet"
 * aramalarını karşılayan dört açılış sayfası. Metin burada, düzen ortak
 * bileşende (app/components/seo/AntalyaServicePage.tsx).
 *
 * İÇERİK KURALLARI (Tan'ın kararı): fiyat, süre ve koşul YAYINLANMAZ; SSS
 * cevapları "işin hacmine ve niteliğine göre değişir, teklif hazırlanır"
 * çizgisinde. Müşteri adları yalnızca Tan'ın onayladığı liste: Mavi Akdeniz, Realty World Poyraz Gayrimenkul, Suufle, Zenges, Rixos, Aggik, Emor, Terra HRC, Nur Pastaneleri.
 *
 * Satır içi biçim: **kalın** ve [metin](/yol) — bileşen ikisini de çözer.
 */

export type AntalyaBlock =
  | { kind: "p"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] };

export type AntalyaSection = {
  id: string;
  title: string;
  blocks: AntalyaBlock[];
};

export type AntalyaPage = {
  slug: string;
  /** Başlık; layout şablonu " | Tan Yasan Reklam ve Tasarım Ajansı" ekler. */
  title: string;
  description: string;
  h1: string;
  /** Başlık bandının altındaki giriş paragrafları (ilki lead). */
  intro: string[];
  sections: AntalyaSection[];
  faq: { q: string; a: string }[];
  cta: { title: string; text: string; label: string };
  /** JSON-LD Service düğümü için. */
  serviceName: string;
  serviceDescription: string;
};

export const ANTALYA_PAGES: AntalyaPage[] = [
  {
    slug: "antalya-grafik-tasarim",
    title: "Antalya Grafik Tasarım: Kurumsal Kimlik, Logo, Broşür",
    description:
      "Antalya'da kurumsal kimlik, logo, broşür, sosyal medya ve ambalaj tasarımı. 20 yıla yakın tecrübe, tek ekip. Teklif için iletişime geçin.",
    h1: "Antalya Grafik Tasarım",
    intro: [
      "Bir markanın ilk izlenimi genellikle bir logodur. İkincisi bir kartvizit, bir tabela, bir sosyal medya gönderisi. Bunların hepsi aynı şeyi söylemiyorsa müşteri markayı hatırlamaz.",
      "Antalya'da yaklaşık 20 yıldır grafik tasarım yapıyoruz. Otel ve etkinliklerden gayrimenkule, sağlık ve estetikten üretim firmalarına kadar farklı sektörlerde çalıştık. Her işe önce markanın ne olduğunu konuşarak başlıyoruz, sonra çiziyoruz.",
    ],
    sections: [
      {
        id: "hizmetler",
        title: "Grafik tasarım hizmetlerimiz",
        blocks: [
          {
            kind: "ul",
            items: [
              "**Kurumsal kimlik tasarımı:** Logo, renk, tipografi, kartvizit, antetli kâğıt ve kullanım kılavuzu. [Antalya kurumsal kimlik](/antalya-kurumsal-kimlik)",
              "**Logo tasarımı:** Her boyutta okunan, baskıya ve ekrana hazır logolar. [Antalya logo tasarım](/antalya-logo-tasarim)",
              "**Broşür, katalog ve poster:** Satışa yardım eden basılı materyaller.",
              "**Sosyal medya görselleri:** Kampanya, ürün tanıtımı, hikâye formatları.",
              "**Ambalaj ve etiket:** Rafta fark edilen ve baskıya hazır tasarımlar.",
              "**Outdoor, tabela ve totem:** Uzaktan okunan, ölçüsüne göre kurgulanmış işler.",
            ],
          },
        ],
      },
      {
        id: "surec",
        title: "Nasıl çalışıyoruz?",
        blocks: [
          {
            kind: "ol",
            items: [
              "**Tanışma ve brief:** İşletmeyi, hedef kitleyi ve beklentileri dinliyoruz.",
              "**Araştırma:** Sektörü ve rakiplerin görsel dilini inceliyoruz.",
              "**Konsept:** Farklı yönlerde öneriler hazırlıyoruz.",
              "**Geliştirme:** Seçilen yönü uygulamalarla detaylandırıyoruz.",
              "**Teslim:** Baskı ve dijital kullanıma hazır dosyalar, gerekiyorsa kullanım kılavuzuyla birlikte.",
            ],
          },
        ],
      },
      {
        id: "tek-ekip",
        title: "Neden tek ekip?",
        blocks: [
          {
            kind: "p",
            text: "Tasarımı yapan ekip, web sitesini ve reklam kampanyasını da kurabiliyor. Logo, site ve reklamlar birbirine uyuyor; her biri için ayrı ajansa brief anlatmanız gerekmiyor.",
          },
        ],
      },
      {
        id: "calismalar",
        title: "Antalya'dan yaptığımız işler",
        blocks: [
          {
            kind: "p",
            text: "Mavi Akdeniz Alüminyum & PVC, Realty World Poyraz Gayrimenkul, Suufle, Zenges, Aggik, Emor, Rixos, Terra HRC ve Nur Pastaneleri gibi markalar için çalıştık. Kurumsal kimlik, logo ve sosyal medya işlerimizi [portfolyoda](/portfolyo) görebilirsiniz.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Antalya'da grafik tasarım fiyatları neye göre değişir?",
        a: "Fiyat, işin hacmine ve niteliğine göre değişir: tek bir logo ile kartvizitten kullanım kılavuzuna kadar tam kurumsal kimlik arasında fark büyüktür. İhtiyacınızı dinledikten sonra size özel teklif hazırlıyoruz.",
      },
      {
        q: "Süreç ne kadar sürer?",
        a: "Süre, işin kapsamına ve geri bildirim hızına göre değişir. Brief aşamasında size net bir takvim veriyoruz.",
      },
      {
        q: "Antalya dışından da çalışıyor musunuz?",
        a: "Evet. Antalya'da çalışıyoruz, Türkiye'nin her yerinden proje alıyoruz. Görüşmeler online yapılabilir.",
      },
      {
        q: "Dosyalar bana teslim ediliyor mu?",
        a: "Teslim edilecek dosyalar ve kapsamı, işin niteliğine göre teklifte belirlenir.",
      },
    ],
    cta: {
      title: "Projenizi anlatın, birlikte değerlendirelim.",
      text: "Ne gerektiğini konuşalım; size özel teklif hazırlayalım.",
      label: "Teklif al",
    },
    serviceName: "Antalya Grafik Tasarım",
    serviceDescription:
      "Antalya'da kurumsal kimlik, logo, broşür, sosyal medya, ambalaj ve outdoor tasarımı.",
  },
  {
    slug: "antalya-web-tasarim",
    title: "Antalya Web Tasarım: Kurumsal Site ve E-Ticaret",
    description:
      "Antalya'da mobilde hızlı, arama motorlarında bulunan kurumsal web sitesi ve e-ticaret tasarımı. İçeriği kendiniz güncelleyin. Teklif alın.",
    h1: "Antalya Web Tasarım",
    intro: [
      "Web sitesi bir katalog değil, bir araçtır. Ziyaretçinin ne yapmasını istediğinizi bilmiyorsak tasarıma başlamıyoruz: aramak mı, form doldurmak mı, sipariş vermek mi.",
      "Antalya'da müşteri bir hizmeti aradığında önce Google'a bakar. Sitesi olmayan ya da telefonda geç açılan işletme bu müşteriyi rakibine bırakır. Biz siteyi hızlı, anlaşılır ve bulunabilir kurmaya odaklanıyoruz.",
    ],
    sections: [
      {
        id: "hizmetler",
        title: "Web tasarım hizmetlerimiz",
        blocks: [
          {
            kind: "ul",
            items: [
              "**Kurumsal web sitesi:** Hizmetlerinizi, işlerinizi ve iletişim yollarınızı net anlatan siteler.",
              "**E-ticaret sitesi:** Ürün yönetimi, ödeme ve sipariş akışı kurulu, mobilde rahat alışveriş.",
              "**Mobil uygulama tasarımı:** Arayüz ve kullanıcı akışı tasarımı.",
              "**Özel yazılım gerektiğinde:** Yönetim paneli veya özel web uygulaması. Hazır çözüm yetmediğinde süreçlerinize göre yazılım kuruyoruz.",
            ],
          },
        ],
      },
      {
        id: "dikkat",
        title: "Bir sitede neye dikkat ediyoruz?",
        blocks: [
          {
            kind: "ul",
            items: [
              "**Mobilde hız:** Telefondan girenlerin çoğu birkaç saniye bekler.",
              "**Arama motoru altyapısı:** Başlıklar, sayfa yapısı ve site haritası baştan doğru kurulur.",
              "**Kendiniz güncelleyebilmeniz:** İçeriği her seferinde bize bağlı kalmadan değiştirebilirsiniz.",
              "**Net bir yönlendirme:** Her sayfanın tek bir amacı vardır: aratmak, yazdırmak, satın aldırmak.",
              "**Marka uyumu:** Tasarım, kurumsal kimliğinizle tutarlıdır.",
            ],
          },
        ],
      },
      {
        id: "surec",
        title: "Süreç",
        blocks: [
          {
            kind: "ol",
            items: [
              "Hedef ve içerik planı",
              "Sayfa yapısı ve tasarım",
              "Geliştirme ve mobil testleri",
              "Yayın ve Google'a tanıtma (Search Console, site haritası)",
              "Teslim ve kısa kullanım eğitimi",
            ],
          },
        ],
      },
      {
        id: "google",
        title: "Web sitesi ve Google İşletme Profili birlikte",
        blocks: [
          {
            kind: "p",
            text: "Antalya'da “yakınımda” aramalarında harita sonuçları ile web siteniz birlikte çalışır. Ayrıntıları blog yazımızda anlattık: [Antalya'da Google'da Görünmek](/blog/antalya-google-isletme-profili). Hâlâ siteniz yoksa: [Web sitesi olmayan işletmeler neden müşteri kaybeder?](/blog/web-sitesi-olmayan-isletmeler)",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Antalya'da web sitesi yaptırmak ne kadar tutar?",
        a: "Fiyat, işin hacmine ve niteliğine göre değişir: sayfa sayısı, e-ticaret ihtiyacı ve özel yazılım gerekliliği belirleyicidir. Ön görüşmeden sonra size özel teklif hazırlıyoruz.",
      },
      {
        q: "Site ne kadar sürede yayına girer?",
        a: "Süre projenin kapsamına göre değişir. İçerik ve görseller ne kadar hızlı hazır olursa süreç o kadar kısalır.",
      },
      {
        q: "Siteyi kendim güncelleyebilir miyim?",
        a: "Evet. Metin ve görselleri kendiniz değiştirebileceğiniz şekilde kuruyoruz.",
      },
      {
        q: "Yayından sonra destek veriyor musunuz?",
        a: "Yayın sonrası bakım ve teknik destek ihtiyacınıza göre ayrıca planlanır.",
      },
    ],
    cta: {
      title: "Siteniz için ne gerektiğini birlikte netleştirelim.",
      text: "İşinizi anlatın; size uygun kapsamı ve teklifi hazırlayalım.",
      label: "Teklif al",
    },
    serviceName: "Antalya Web Tasarım",
    serviceDescription:
      "Antalya'da kurumsal web sitesi, e-ticaret sitesi ve mobil uygulama tasarımı; gerektiğinde özel yazılım.",
  },
  {
    slug: "antalya-kurumsal-kimlik",
    title: "Antalya Kurumsal Kimlik Tasarımı",
    description:
      "Antalya'da kurumsal kimlik tasarımı: logo, renk, tipografi, kartvizit, antetli kâğıt ve kullanım kılavuzu. 20 yıllık tecrübe. Teklif alın.",
    h1: "Antalya Kurumsal Kimlik Tasarımı",
    intro: [
      "Kurumsal kimlik yalnızca bir logo değil. Müşterinin markanızla kartvizitte, tabelada, Instagram'da ve faturada aynı şekilde karşılaşmasını sağlayan bir sistem.",
      "Antalya'da turizm, gayrimenkul, sağlık ve hizmet sektörlerinde rekabet yoğun. Aynı sokakta benzer işi yapan onlarca işletme varken tutarlı bir kimlik, sizi ayırt edilebilir yapar. Kimliği moda değil, işletmenizin karakteri belirlemeli.",
    ],
    sections: [
      {
        id: "kapsam",
        title: "Kurumsal kimlik çalışmasında neler var?",
        blocks: [
          {
            kind: "ul",
            items: [
              "Logo ve varyasyonları (yatay, dikey, tek renk, küçük boyut işareti)",
              "Renk paleti (CMYK, RGB/HEX, gerekiyorsa Pantone)",
              "Tipografi ve kullanım hiyerarşisi",
              "Görsel dil: fotoğraf tarzı, ikon, desen",
              "Kurumsal evrak: kartvizit, antetli kâğıt, zarf, fatura, e-posta imzası",
              "Dijital uygulamalar: sosyal medya şablonları, profil ve kapak görselleri",
              "Kullanım kılavuzu",
            ],
          },
          {
            kind: "p",
            text: "Kimliğin ne olduğunu ayrıntılı anlattığımız yazı: [Kurumsal Kimlik Nedir?](/blog/kurumsal-kimlik-nedir)",
          },
        ],
      },
      {
        id: "surec",
        title: "Süreç",
        blocks: [
          {
            kind: "ol",
            items: [
              "**Tanışma ve brief**",
              "**Araştırma:** Sektör ve rakipler",
              "**Konsept:** Farklı yönlerde öneriler",
              "**Geliştirme:** Renk, tipografi, uygulamalar",
              "**Teslim:** Dosyalar ve kullanım kılavuzu",
            ],
          },
        ],
      },
      {
        id: "kimler-icin",
        title: "Kimler için?",
        blocks: [
          {
            kind: "p",
            text: "Yeni açılan işletmeler, logosu var ama tutarlılığı olmayan markalar, şube veya hizmet büyüten firmalar ve eski kimliğini yenilemek isteyenler. Yenileme her zaman sıfırdan başlamak demek değildir; bazen sadeleştirmek ve kuralları netleştirmek yeter.",
          },
        ],
      },
      {
        id: "calismalar",
        title: "Çalışmalarımızdan",
        blocks: [
          {
            kind: "p",
            text: "Mavi Akdeniz Alüminyum & PVC, Realty World Poyraz Gayrimenkul ve Suufle için hazırladığımız kimlikleri [portfolyoda](/portfolyo) görebilirsiniz.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Kurumsal kimlik ile logo arasındaki fark nedir?",
        a: "Logo kimliğin bir parçasıdır. Kimlik; renk, yazı karakteri, görsel dil, evrak ve kullanım kurallarını da kapsar.",
      },
      {
        q: "Antalya'da kurumsal kimlik fiyatı neye göre belirlenir?",
        a: "İşin hacmine ve niteliğine göre değişir: yalnızca logo ve kartvizit mi, tam evrak ve kılavuz mu? Size özel teklif hazırlıyoruz.",
      },
      {
        q: "Ne kadar sürer?",
        a: "Kapsama göre değişir; brief aşamasında net bir takvim paylaşıyoruz.",
      },
      {
        q: "Kılavuz teslim edilir mi?",
        a: "Evet, kural ve kullanım örnekleriyle birlikte.",
      },
    ],
    cta: {
      title: "Markanız için kimlik kuralım.",
      text: "İşinizi anlatın; kapsamı birlikte belirleyelim.",
      label: "Teklif al",
    },
    serviceName: "Antalya Kurumsal Kimlik Tasarımı",
    serviceDescription:
      "Antalya'da logo, renk, tipografi, kurumsal evrak ve kullanım kılavuzunu kapsayan kurumsal kimlik tasarımı.",
  },
  {
    slug: "antalya-logo-tasarim",
    title: "Antalya Logo Tasarımı: Özgün ve Baskıya Hazır",
    description:
      "Antalya'da özgün logo tasarımı. Her boyutta okunan, baskı ve dijitale hazır dosyalarla teslim. Portfolyoyu inceleyin, teklif alın.",
    h1: "Antalya Logo Tasarımı",
    intro: [
      "Logo, markanızın en küçük ama en çok görülen parçası. Tabelada büyük, profil fotoğrafında minicik, kartvizitte tek renk görünebilmeli.",
      "Antalya'da farklı sektörlerden işletmeler için logo tasarlıyoruz. Trend izlemek yerine işletmenin karakterine bakıyoruz, çünkü bugünün modası birkaç yılda eskiyebilir.",
    ],
    sections: [
      {
        id: "teslim",
        title: "Logo çalışmasında ne alıyorsunuz?",
        blocks: [
          {
            kind: "ul",
            items: [
              "Ana logo ve yatay/dikey varyasyonları",
              "Tek renk ve ters renk versiyonları",
              "Küçük boyut (favicon, profil görseli) için sadeleştirilmiş işaret",
              "Renk değerleri: CMYK, RGB/HEX",
              "Baskı ve dijital kullanıma hazır dosya formatları",
            ],
          },
        ],
      },
      {
        id: "kriterler",
        title: "Logo tasarlarken baktığımız şeyler",
        blocks: [
          {
            kind: "ul",
            items: [
              "**Okunabilirlik:** Küçültünce de çalışmalı.",
              "**Ayırt edilebilirlik:** Rakiplerinizden farklı görünmeli.",
              "**Kullanım alanı:** Tabela, kaşe, ambalaj, sosyal medya.",
              "**Uzun ömür:** Modaya değil, markaya dayanmalı.",
            ],
          },
        ],
      },
      {
        id: "kimlik",
        title: "Sadece logo mu, kimlik mi?",
        blocks: [
          {
            kind: "p",
            text: "Logo tek başına yetmez; kartvizit, evrak ve sosyal medya aynı dili konuşmalı. İkisini birlikte de yapabilirsiniz: [Antalya kurumsal kimlik tasarımı](/antalya-kurumsal-kimlik).",
          },
        ],
      },
      {
        id: "calismalar",
        title: "Çalışmalarımızdan",
        blocks: [
          {
            kind: "p",
            text: "Zenges, Aggik ve Emor için hazırladığımız logoları [portfolyoda](/portfolyo) görebilirsiniz.",
          },
        ],
      },
    ],
    faq: [
      {
        q: "Antalya'da logo tasarımı kaç TL?",
        a: "İşin hacmine ve niteliğine göre değişir (yalnızca logo mu, varyasyon ve kılavuz da mı). İhtiyacınızı dinledikten sonra size özel teklif veriyoruz.",
      },
      {
        q: "Kaç alternatif sunuyorsunuz?",
        a: "Konsept ve revizyon kapsamı, işin niteliğine göre teklifte belirlenir.",
      },
      {
        q: "Logo ne kadar sürede hazır olur?",
        a: "Kapsama göre değişir; brief aşamasında net bir takvim paylaşıyoruz.",
      },
      {
        q: "Logonun haklarını alıyor muyum?",
        a: "Kullanım hakları ve dosya teslimi teklifte yazılı olarak netleştirilir.",
      },
    ],
    cta: {
      title: "Logonuzu birlikte çizelim.",
      text: "Markanızı anlatın; size uygun yönü birlikte bulalım.",
      label: "Teklif al",
    },
    serviceName: "Antalya Logo Tasarımı",
    serviceDescription:
      "Antalya'da özgün, her boyutta okunan, baskı ve dijital kullanıma hazır logo tasarımı.",
  },
];

export function getAntalyaPage(slug: string): AntalyaPage {
  const page = ANTALYA_PAGES.find((entry) => entry.slug === slug);
  if (!page) throw new Error(`Antalya sayfası bulunamadı: ${slug}`);
  return page;
}
