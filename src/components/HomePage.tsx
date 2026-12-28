import Link from "next/link";
import { DeliveryNetwork, Reveal } from "@/animations";
import { getMessages, type Company, type Locale } from "@/content";
import { metadata } from "@/lib";
import { localizedCompany, resolveLocale } from "./SiteLayout";
import { ProductDirectory } from "./ProductDirectory";

export function homeMetadata(company: Company, value: string) {
  const locale = resolveLocale(company, value);
  const local = localizedCompany(company, locale);
  return metadata(
    company,
    locale,
    `${local.headline} ${local.emphasis}`,
    local.description,
  );
}

export function CallToAction({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow">{t.contact}</p>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaBody}</p>
        </div>
        <Link className="button" href={`/${locale}/contact`}>
          {t.contact}
        </Link>
      </div>
    </section>
  );
}

export function HomePage({
  company,
  locale: value,
}: {
  company: Company;
  locale: string;
}) {
  const locale = resolveLocale(company, value);
  const local = localizedCompany(company, locale);
  const t = getMessages(locale);
  return (
    <>
      <section className="hero hero-aryvart">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="region-rule" />
              {local.country}
            </p>
            <h1>
              {local.headline}
              <br />
              <em>{local.emphasis}</em>
            </h1>
            <p className="hero-description">{local.description}</p>
            <div className="hero-actions">
              <Link className="button" href={`/${locale}/solutions`}>
                {local.primary}
              </Link>
              <Link className="text-link" href={`/${locale}/resources`}>
                {local.secondary}
              </Link>
            </div>
            <p className="hero-footnote">{local.region}</p>
          </div>
          <div className="hero-art">
            <div className="art-overline">{t.networkLabel}</div>
            <DeliveryNetwork locale={locale} color="#527c61" />
            <div className="art-caption">
              <span>{t.networkCaption}</span>
              <span className="art-asterisk" aria-hidden="true">
                ✳
              </span>
            </div>
          </div>
        </div>
        <div className="hero-ribbon">
          <div className="container">
            <span>
              {locale === "fr"
                ? "Une approche réfléchie. Un impact concret."
                : "Thoughtful technology. Tangible possibility."}
            </span>
            <span>
              {locale === "fr"
                ? "IA / LOGICIELS / ENTREPRISE"
                : "AI / SOFTWARE / ENTERPRISE"}
            </span>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-space">
        <div className="container">
          <Reveal>
            <div className="section-heading">
              <p className="eyebrow">{t.expertise}</p>
              <h2>{t.capabilities}</h2>
              <p>
                {locale === "fr"
                  ? "Une vision claire du besoin. Une démarche adaptée à votre entreprise."
                  : "A clear view of the challenge. A considered approach to what comes next."}
              </p>
            </div>
          </Reveal>
          <div className="capability-list">
            {local.capabilities.map((item, index) => (
              <Reveal key={item.title}>
                <Link className="capability" href={`/${locale}/${item.href}`}>
                  <span className="capability-icon" aria-hidden="true">
                    {["✳", "⌘", "◎"][index]}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="capability-link">{t.explore}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-section section-space">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">{t.portfolio}</p>
            <h2>{t.portfolioTitle}</h2>
            <p>{t.portfolioIntro}</p>
          </div>
          <ProductDirectory locale={locale} preview />
          <Link className="button button-outline" href={`/${locale}/products`}>
            {t.allProducts}
          </Link>
        </div>
      </section>

      <section className="approach-section section-space">
        <div className="container approach-grid">
          <div>
            <p className="eyebrow">{t.approach}</p>
            <h2>{t.approachTitle}</h2>
            <Link className="text-link" href={`/${locale}/solutions`}>
              {t.read}
            </Link>
          </div>
          <div className="approach-steps">
            {t.approachSteps.map((step) => (
              <article key={step.title}>
                <span className="step-dot" aria-hidden="true" />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CallToAction locale={locale} />
    </>
  );
}
