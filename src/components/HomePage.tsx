import Link from "next/link";
import {
  frenchProducts,
  getHome,
  getMessages,
  products,
  type Company,
} from "@/content";
import { metadata } from "@/lib";
import { localizedCompany, resolveLocale } from "./SiteLayout";
import { ProductDirectory } from "./ProductDirectory";
import { HeroRing } from "./ring/HeroRing";
import {
  ApproachSection,
  CallToAction,
  FitSection,
  NotesSection,
  SplitSection,
} from "./ring/Sections";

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
  const home = getHome(locale);
  const others = (locale === "fr" ? frenchProducts : products).slice(4);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{local.country}</p>
            <h1>
              {local.headline}
              <br />
              {local.emphasis}
            </h1>
            <p className="lead">{local.description}</p>
            <div className="actions">
              <Link className="button" href={`/${locale}/contact`}>
                {t.contact}
              </Link>
              <Link
                className="button button-outline"
                href={`/${locale}/solutions`}
              >
                {local.primary}
              </Link>
            </div>
          </div>
          <HeroRing locale={locale} />
        </div>
      </section>

      <section className="section products-section">
        <div className="container">
          <div className="section-heading">
            <h2>{home.products.title}</h2>
            <p>{home.products.intro}</p>
          </div>
          <ProductDirectory locale={locale} preview />
          <div className="others">
            <h3>{home.products.more}</h3>
            <ul>
              {others.map((item) => (
                <li key={item.name}>
                  <b>{item.name}</b>
                  <span>
                    {item.category}
                    {item.status === "In development" &&
                      `, ${t.development.toLowerCase()}`}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              className="button button-outline"
              href={`/${locale}/products`}
            >
              {t.allProducts}
            </Link>
          </div>
        </div>
      </section>

      <SplitSection locale={locale} />
      <FitSection locale={locale} />
      <ApproachSection locale={locale} />
      <NotesSection company={local} locale={locale} />
      <CallToAction locale={locale} />
    </>
  );
}
