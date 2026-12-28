import { ContentPage, pageMetadata } from "@/components";
import { companies } from "@/content";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  return pageMetadata(companies.aryvart, locale, slug);
}
export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  return (
    <ContentPage company={companies.aryvart} locale={locale} slug={slug} />
  );
}

export function generateStaticParams() {
  return [
    ...companies.aryvart.pages.map((page) => page.slug),
    "products",
    "contact",
  ].map((slug) => ({ slug }));
}
