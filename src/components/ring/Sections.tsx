import Image from "next/image";
import Link from "next/link";
import {
  ecosystem,
  getHome,
  getMessages,
  type Company,
  type Locale,
} from "@/content";
import { Icon } from "./Icon";
import { NextStop } from "./PageArt";
import { RingMark } from "./RingMark";
import { SplitBoard } from "./SplitBoard";

const platforms = [
  ["salesforce", "Salesforce"],
  ["microsoft", "Microsoft"],
  ["sap", "SAP"],
  ["aws", "Amazon Web Services"],
  ["zoho", "Zoho"],
  ["adobe", "Adobe"],
] as const;

export function SplitSection({ locale }: { locale: Locale }) {
  const { split } = getHome(locale);
  return (
    <section className="split-section">
      <div className="container">
        <div className="section-heading">
          <h2>
            {split.title} <em>{split.accent}</em>
          </h2>
          <p>{split.intro}</p>
        </div>
        <SplitBoard locale={locale} />
      </div>
    </section>
  );
}

export function FitSection({
  locale,
  link = true,
}: {
  locale: Locale;
  link?: boolean;
}) {
  const { fit } = getHome(locale);
  return (
    <section className="section fit-section">
      <div className="container fit">
        <div>
          <h2>{fit.title}</h2>
          <p>{fit.body}</p>
          {link && (
            <Link className="text-link" href={`/${locale}/technology`}>
              {fit.link}
              <Icon name="arrow" />
            </Link>
          )}
        </div>
        <div className="fit-logos">
          <ul>
            {platforms.map(([file, name]) => (
              <li key={file}>
                <Image
                  src={`/images/platforms/${file}.png`}
                  width={104}
                  height={74}
                  alt={name}
                />
              </li>
            ))}
          </ul>
          <p>{fit.note}</p>
        </div>
      </div>
    </section>
  );
}

export function ApproachSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="section approach-section">
      <div className="container">
        <h2>{getHome(locale).approach.title}</h2>
        <ol className="approach">
          {t.approachSteps.map((step, index) => (
            <li key={step.title}>
              <span className="approach-ring">
                <RingMark shown={(index + 1) * 2} />
                <Icon name={(["people", "compass", "check"] as const)[index]} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function NotesSection({
  company,
  locale,
}: {
  company: Company;
  locale: Locale;
}) {
  const { notes } = getHome(locale);
  const items = company.pages.find((page) => page.slug === "resources")!;
  return (
    <section className="section notes-section">
      <div className="container notes">
        <div>
          <h2>{notes.title}</h2>
          <p>{notes.body}</p>
          <Link className="text-link" href={`/${locale}/resources`}>
            {notes.link}
            <Icon name="arrow" />
          </Link>
        </div>
        <div className="notes-list">
          {items.sections.map((item, index) => (
            <Link
              key={item.title}
              href={`/${locale}/resources#section-${index}`}
            >
              <h3>{item.title}</h3>
              <span>
                {notes.read}
                <Icon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GroupSection({ locale }: { locale: Locale }) {
  const { about, countries } = getHome(locale);
  return (
    <section className="section group-section">
      <div className="container">
        <h2>{about.title}</h2>
        <ul className="group">
          {ecosystem.map((item, index) => (
            <li key={item.id} className={`group-${item.id}`}>
              <span>{countries[index]}</span>
              <h3>{item.name}</h3>
              <p>{about.roles[index]}</p>
              {item.id !== "aryvart" && (
                <a className="text-link" href={item.domain}>
                  {new URL(item.domain).hostname}
                  <Icon name="arrow" />
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CallToAction({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return (
    <section className="cta-section">
      <div className="container cta">
        <div>
          <h2>{t.ctaTitle}</h2>
          <p>{t.ctaBody}</p>
          <Link className="button button-yellow" href={`/${locale}/contact`}>
            {t.contact}
          </Link>
        </div>
        <NextStop locale={locale} />
      </div>
    </section>
  );
}
