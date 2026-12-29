import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, isPolicy, policyUpdated, type Company } from "@/content";
import { metadata } from "@/lib";
import { ContactSection } from "./ContactSection";
import { PolicyLink } from "./policy/PolicyLink";
import { PolicyText } from "./policy/PolicyText";
import { ProductDirectory } from "./ProductDirectory";
import { ContactDetails } from "./ring/ContactDetails";
import { Icon, type IconName } from "./ring/Icon";
import { hasArt, PageArt, pageTones } from "./ring/PageArt";
import {
  CallToAction,
  FitSection,
  GroupSection,
  SplitSection,
} from "./ring/Sections";
import { localizedCompany, resolveLocale } from "./SiteLayout";

/** One icon for each section of a page, in order. */
const sectionIcons: Record<string, IconName[]> = {
  solutions: ["compass", "link", "chart"],
  technology: ["code", "spark", "cloud"],
  industries: ["people", "briefcase", "phone", "chart"],
  about: ["globe", "layers", "shield"],
  partners: ["briefcase", "link", "voice"],
};

export function pageMetadata(company: Company, value: string, slug: string) {
  const locale = resolveLocale(company, value);
  const local = localizedCompany(company, locale);
  const t = getMessages(locale);
  const page = local.pages.find((item) => item.slug === slug);
  if (!page && !["products", "contact"].includes(slug)) notFound();
  return metadata(
    company,
    locale,
    page?.title ?? (slug === "products" ? t.portfolio : t.contactTitle),
    page?.intro ?? (slug === "products" ? t.portfolioIntro : t.contactIntro),
    slug,
  );
}

export function ContentPage({
  company,
  locale: value,
  slug,
}: {
  company: Company;
  locale: string;
  slug: string;
}) {
  const locale = resolveLocale(company, value);
  const local = localizedCompany(company, locale);
  const t = getMessages(locale);
  const page = local.pages.find((item) => item.slug === slug);
  if (!page && !["products", "contact"].includes(slug)) notFound();
  const title =
    page?.title ?? (slug === "products" ? t.portfolioTitle : t.contactTitle);
  const intro =
    page?.intro ?? (slug === "products" ? t.portfolioIntro : t.contactIntro);
  const tone = hasArt(slug) ? pageTones[slug] : undefined;
  const icons = sectionIcons[slug];
  return (
    <>
      <section className={`page-hero tone-${tone ?? "none"}`}>
        <div className="container page-hero-grid">
          <div>
            <Link className="breadcrumb" href={`/${locale}`}>
              <Icon name="arrow" />
              {t.back}
            </Link>
            <h1>{title}</h1>
            <p className="lead">{intro}</p>
            {isPolicy(slug) && (
              <p className="policy-updated">
                {t.updated} {policyUpdated[locale]}
              </p>
            )}
          </div>
          {hasArt(slug) && <PageArt slug={slug} locale={locale} />}
        </div>
      </section>
      {slug === "products" ? (
        <section className="container section">
          <ProductDirectory locale={locale} brand={company.id} />
          <p className="small-note">{t.contactNote}</p>
        </section>
      ) : slug === "contact" ? (
        <section className="container section contact-grid">
          <ContactSection brand={company.id} locale={locale} />
          <aside>
            <h2>{company.name}</h2>
            <p>{local.description}</p>
            <ContactDetails locale={locale} />
            <p>{t.contactNote}</p>
            <PolicyLink className="text-link" policy="privacy" locale={locale}>
              {t.privacy}
              <Icon name="arrow" />
            </PolicyLink>
          </aside>
        </section>
      ) : icons ? (
        <section className="container section">
          <div className={`panels panels-${page!.sections.length}`}>
            {page!.sections.map((item, index) => (
              <article id={`section-${index}`} key={item.title}>
                <span className={`panel-icon tone-${tone}`}>
                  <Icon name={icons[index]} />
                </span>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
                {item.items && (
                  <ul className="checklist">
                    {item.items.map((text) => (
                      <li key={text}>
                        <Icon name="check" />
                        {text}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section className="container section editorial">
          <nav aria-label={t.onThisPage}>
            {page!.sections.map((item, index) => (
              <a href={`#section-${index}`} key={item.title}>
                {item.title}
              </a>
            ))}
          </nav>
          <div>
            {page!.sections.map((item, index) => (
              <article id={`section-${index}`} key={item.title}>
                <h2>
                  {isPolicy(slug) ? `${index + 1}. ${item.title}` : item.title}
                </h2>
                {isPolicy(slug) ? (
                  <PolicyText section={item} />
                ) : (
                  <p>{item.body}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
      {(slug === "solutions" || slug === "industries") && (
        <SplitSection locale={locale} />
      )}
      {slug === "technology" && <FitSection locale={locale} link={false} />}
      {slug === "about" && <GroupSection locale={locale} />}
      {slug !== "contact" && !isPolicy(slug) && (
        <CallToAction locale={locale} />
      )}
    </>
  );
}
