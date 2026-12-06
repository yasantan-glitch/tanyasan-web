import Link from "next/link";
import type { ReactNode } from "react";

import { NAV_CTA } from "@/app/components/nav/navLinks";
import JsonLd from "@/app/components/seo/JsonLd";
import type { AntalyaBlock, AntalyaPage } from "@/app/content/antalyaPages";
import { BUSINESS_ID, SITE_URL } from "@/app/content/site";
import { breadcrumbNode } from "@/app/lib/schema";

/**
 * Satır içi biçim çözücü: **kalın** ve [metin](/yol). İçerik dosyası
 * (antalyaPages.ts) düz string tuttuğu için JSX orada yazılmıyor; iç
 * bağlantılar next/link, dış bağlantılar düz <a>.
 */
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (link) {
      const [, label, href] = link;
      return href.startsWith("/") ? (
        <Link key={index} href={href}>
          {label}
        </Link>
      ) : (
        <a key={index} href={href}>
          {label}
        </a>
      );
    }
    return part;
  });
}

function Block({ block }: { block: AntalyaBlock }) {
  if (block.kind === "p") return <p>{renderInline(block.text)}</p>;
  const Tag = block.kind === "ol" ? "ol" : "ul";
  return (
    <Tag>
      {block.items.map((item) => (
        <li key={item}>{renderInline(item)}</li>
      ))}
    </Tag>
  );
}

/**
 * "Antalya + hizmet" açılış sayfalarının ortak düzeni. Başlık bandı /iletisim
 * ve /hizmetler ile, gövde /hakkimda ile (service-grid: solda yapışkan başlık,
 * sağda metin), kapanış blog sonundaki .blog-endcap ile aynı kalıp.
 *
 * layout.tsx zaten <main id="icerik"> sağlıyor — burada ikinci bir <main>
 * AÇILMAZ.
 */
export default function AntalyaServicePage({ page }: { page: AntalyaPage }) {
  const path = `/${page.slug}`;
  const url = `${SITE_URL}${path}`;

  const sections = [
    ...page.sections.map((section) => ({ ...section, faq: false })),
    { id: "sss", title: "Sık sorulan sorular", blocks: [] as AntalyaBlock[], faq: true },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#hizmet`,
        name: page.serviceName,
        serviceType: page.serviceName,
        url,
        description: page.serviceDescription,
        provider: { "@id": BUSINESS_ID },
        areaServed: { "@type": "City", name: "Antalya" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#sss`,
        mainEntity: page.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      breadcrumbNode([{ name: page.h1, path }]),
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* Başlık bandı. Nav bu sayfalarda baştan solid ve position: fixed;
          üst boşluğa nav yüksekliği elle eklenir (diğer sayfalarla aynı). */}
      <section className="surface-ink surface-ink-deep px-(--spacing-gutter) pb-(--spacing-section-tight) pt-[calc(var(--nav-h)+var(--spacing-section))]">
        <div className="mx-auto max-w-(--container-page)">
          <nav aria-label="Konum" className="mb-6">
            <ol className="blog-breadcrumb eyebrow">
              <li>
                <Link href="/">Anasayfa</Link>
              </li>
              <li aria-current="page">{page.h1}</li>
            </ol>
          </nav>
          <h1
            className="font-display text-strong"
            style={{
              fontSize: "var(--text-display-2xl)",
              lineHeight: "var(--text-display-2xl--line-height)",
              letterSpacing: "var(--text-display-2xl--letter-spacing)",
              fontWeight: "var(--text-display-2xl--font-weight)",
            }}
          >
            {page.h1.toLocaleUpperCase("tr-TR")}
          </h1>
          {page.intro.map((paragraph, index) => (
            <p
              key={paragraph}
              className={`max-w-(--container-prose) ${
                index === 0 ? "text-lead text-muted mt-8" : "text-muted mt-6"
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="surface-paper px-(--spacing-gutter) py-(--spacing-section)">
        <div className="mx-auto max-w-(--container-page)">
          {sections.map((section, index) => (
            <article key={section.id} id={section.id} className="about-section service-grid">
              <div className="service-head">
                <p className="eyebrow text-accent-auto">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(sections.length).padStart(2, "0")}
                </p>
                <h2 className="service-title font-display text-strong">{section.title}</h2>
              </div>

              <div className="blog-prose text-body">
                {section.faq
                  ? page.faq.map((item) => (
                      <div key={item.q}>
                        <h3>{item.q}</h3>
                        <p>{item.a}</p>
                      </div>
                    ))
                  : section.blocks.map((block, blockIndex) => (
                      <Block key={blockIndex} block={block} />
                    ))}
              </div>
            </article>
          ))}

          <div className="blog-endcap">
            <p className="font-display text-strong blog-endcap-title">{page.cta.title}</p>
            <p className="text-muted mt-3">{page.cta.text}</p>
            <div className="blog-endcap-actions">
              <Link href={NAV_CTA.href} className="btn btn-ink eyebrow">
                {page.cta.label} →
              </Link>
              <Link href="/hizmetler" className="btn btn-ghost eyebrow">
                Tüm hizmetler
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
