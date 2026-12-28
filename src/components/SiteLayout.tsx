import Link from "next/link";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import {
  ecosystem,
  frenchCompany,
  getMessages,
  type Company,
  type Locale,
} from "@/content";
import { frenchApproved, siteOrigin } from "@/lib";
import { MobileNavigation } from "./MobileNavigation";
import { PrimaryNavigation } from "./PrimaryNavigation";

export function resolveLocale(_company: Company, value: string): Locale {
  if (value !== "en" && value !== "fr") notFound();
  setRequestLocale(value);
  return value;
}

export function localizedCompany(company: Company, locale: Locale) {
  return locale === "fr" ? frenchCompany(company) : company;
}

export async function SiteLayout({
  company,
  locale: value,
  children,
}: {
  company: Company;
  locale: string;
  children: React.ReactNode;
}) {
  const locale = resolveLocale(company, value);
  setRequestLocale(locale);
  const local = localizedCompany(company, locale);
  const t = getMessages(locale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    url: siteOrigin(company),
    description: local.description,
    areaServed: "Europe",
  };
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body data-brand={company.id}>
        <NextIntlClientProvider locale={locale} messages={t}>
          <a className="skip-link" href="#main">
            {t.skip}
          </a>
          {locale === "fr" && !frenchApproved() && (
            <div className="review-notice">{t.frenchReview}</div>
          )}
          <header className="site-header">
            <div className="container header-inner">
              <Link
                className="brand"
                href={`/${locale}`}
                aria-label={`${company.name} ${locale === "fr" ? "accueil" : "home"}`}
              >
                <span className="brand-symbol" aria-hidden="true">
                  a
                </span>
                {company.name}
                <span className="brand-period">.</span>
              </Link>
              <PrimaryNavigation company={local} locale={locale} />
              <div className="header-actions">
                <div
                  className="language-switch"
                  aria-label={locale === "fr" ? "Langue" : "Language"}
                >
                  <a
                    lang="en"
                    href="/en"
                    aria-current={locale === "en" ? "true" : undefined}
                  >
                    EN
                  </a>
                  <span>/</span>
                  <a
                    lang="fr"
                    href="/fr"
                    aria-current={locale === "fr" ? "true" : undefined}
                  >
                    FR
                  </a>
                </div>
                <Link
                  className="button button-small"
                  href={`/${locale}/contact`}
                >
                  {t.contact}
                </Link>
              </div>
              <MobileNavigation company={local} locale={locale} />
            </div>
          </header>
          <main id="main" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <div className="container">
              <div className="footer-top">
                <div>
                  <Link className="brand" href={`/${locale}`}>
                    {company.name}
                    <span className="brand-period">.</span>
                  </Link>
                  <p>{t.footerLine}</p>
                  <span className="eyebrow">{local.country}</span>
                </div>
                <div>
                  <h2>{t.company}</h2>
                  {["about", "industries", "resources"].map((slug) => (
                    <Link key={slug} href={`/${locale}/${slug}`}>
                      {local.pages.find((page) => page.slug === slug)?.eyebrow}
                    </Link>
                  ))}
                </div>
                <div>
                  <h2>{t.connect}</h2>
                  <Link href={`/${locale}/contact`}>{t.contact}</Link>
                  <Link href={`/${locale}/partners`}>
                    {
                      local.pages.find((page) => page.slug === "partners")
                        ?.eyebrow
                    }
                  </Link>
                </div>
                <div>
                  <h2>{t.ecosystem}</h2>
                  {ecosystem.map((item) => (
                    <a key={item.id} href={item.domain}>
                      {item.name}
                      <span className="footer-country">
                        {item.country.split(" · ")[0]}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="footer-bottom">
                <span>
                  © {new Date().getFullYear()} {company.name}. {t.rights}
                </span>
                <Link href={`/${locale}/privacy`}>{t.privacy}</Link>
                <span>{local.country}</span>
              </div>
            </div>
          </footer>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
            }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
