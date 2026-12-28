"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import type { Brand, Locale } from "@/content";
import { planMessage } from "@/lib/plan";
import { ContactForm } from "./ContactForm";
function QueryForm({ brand, locale }: { brand: Brand; locale: Locale }) {
  const query = useSearchParams();
  return (
    <ContactForm
      key={query.toString()}
      brand={brand}
      locale={locale}
      initialInterest={query.get("interest") ?? ""}
      plan={planMessage(locale, query.get("plan") ?? "")}
      product={(query.get("product") ?? "").slice(0, 100)}
    />
  );
}
export function ContactSection(props: { brand: Brand; locale: Locale }) {
  return (
    <Suspense fallback={<ContactForm {...props} loading />}>
      <QueryForm {...props} />
    </Suspense>
  );
}
