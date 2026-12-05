import type { Metadata } from "next";

import { formatBlogDate } from "@/app/content/blog";
import { KVKK_INTRO, KVKK_SECTIONS, KVKK_UPDATED } from "@/app/content/kvkk";
import { socialMetadata } from "@/app/lib/socialMetadata";

const TITLE = "KVKK Aydınlatma Metni ve Gizlilik Politikası";
const DESCRIPTION =
  "tanyasan.com'da kişisel verilerin nasıl işlendiği: iletişim formu, hizmet sağlayıcılar, çerezler, saklama süresi ve KVKK kapsamındaki haklarınız.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...socialMetadata({ title: TITLE, description: DESCRIPTION, path: "/kvkk" }),
};

/**
 * /kvkk — aydınlatma metni. Metin app/content/kvkk.ts'te (tek kaynak,
 * Markdown sürümüyle paylaşılıyor). Düzen /hakkimda'nın sakin ritmi:
 * ink başlık bandı → tek açık yüzey, bölümler `.service-grid` ile.
 *
 * layout.tsx zaten <main id="icerik"> sağlıyor — burada ikinci bir <main>
 * AÇILMAZ.
 */
export default function KvkkPage() {
  return (
    <>
      <section className="surface-ink surface-ink-deep px-(--spacing-gutter) pb-(--spacing-section-tight) pt-[calc(var(--nav-h)+var(--spacing-section))]">
        <div className="mx-auto max-w-(--container-page)">
          <p className="eyebrow text-accent-auto mb-6">Gizlilik</p>
          <h1
            className="font-display text-strong"
            style={{
              fontSize: "var(--text-display-xl)",
              lineHeight: "var(--text-display-xl--line-height)",
              letterSpacing: "var(--text-display-xl--letter-spacing)",
              fontWeight: "var(--text-display-xl--font-weight)",
            }}
          >
            KVKK AYDINLATMA METNİ
          </h1>
          <p className="text-lead text-muted mt-8 max-w-(--container-prose)">{KVKK_INTRO}</p>
          <p className="eyebrow text-muted mt-6">
            Son güncelleme: <time dateTime={KVKK_UPDATED}>{formatBlogDate(KVKK_UPDATED)}</time>
          </p>
        </div>
      </section>

      <section className="surface-paper px-(--spacing-gutter) py-(--spacing-section)">
        <div className="mx-auto max-w-(--container-page)">
          {KVKK_SECTIONS.map((section, index) => (
            <article key={section.id} id={section.id} className="about-section service-grid">
              <div className="service-head">
                <p className="eyebrow text-accent-auto">
                  {String(index + 1).padStart(2, "0")} /{" "}
                  {String(KVKK_SECTIONS.length).padStart(2, "0")}
                </p>
                <h2 className="service-title font-display text-strong">
                  {section.title.toLocaleUpperCase("tr-TR")}
                </h2>
              </div>

              <div className="max-w-(--container-prose)">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraph} className={paragraphIndex === 0 ? "" : "mt-6"}>
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="mt-6 list-disc space-y-2 pl-6">
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
