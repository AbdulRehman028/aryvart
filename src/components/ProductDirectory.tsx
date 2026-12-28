"use client";
import Link from "next/link";
import { useState } from "react";
import {
  frenchProducts,
  getHome,
  getMessages,
  products,
  productSites,
  type Brand,
  type Locale,
} from "@/content";
import { Icon } from "./ring/Icon";
import { ProductArt } from "./ring/ProductArt";

const tones: Record<string, string> = {
  "Easy Interviewer": "magenta",
  "Email Validation": "yellow",
  "AI Sales Calling": "orange",
  "AI Receptionist": "blue",
};

export function ProductDirectory({
  locale,
  preview = false,
  brand = "aryvart",
}: {
  locale: Locale;
  preview?: boolean;
  brand?: Brand;
}) {
  void brand;
  const t = getMessages(locale);
  const home = getHome(locale);
  const [filter, setFilter] = useState("all");
  const data = locale === "fr" ? frenchProducts : products;
  const filters = [
    ["all", t.filterAll],
    ["ai", t.filterAI],
    ["business", t.filterBusiness],
    ["marketplace", t.filterMarketplace],
  ];
  return (
    <div className="product-directory">
      {!preview && (
        <div className="filters" role="group" aria-label={t.portfolio}>
          {filters.map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={filter === value}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="posters">
        {data
          .filter((item) => filter === "all" || item.group === filter)
          .slice(0, preview ? 4 : undefined)
          .map((product) => {
            const tone = tones[product.name];
            const site = productSites[product.name];
            return (
              <article
                className={`poster tone-${tone ?? "plain"}`}
                key={product.name}
              >
                <ProductArt name={product.name} locale={locale} />
                <div className="poster-copy">
                  <p className="poster-kind">
                    {product.category}
                    {product.status === "In development" && (
                      <span className="development">{t.development}</span>
                    )}
                  </p>
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <div className="poster-links">
                    <Link
                      href={`/${locale}/contact?interest=products&product=${encodeURIComponent(product.name)}`}
                    >
                      {t.productRequest}
                      <span className="sr-only">: {product.name}</span>
                    </Link>
                    {site && (
                      <a href={site}>
                        {home.products.visit}
                        <span className="sr-only">: {product.name}</span>
                        <Icon name="out" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
      </div>
    </div>
  );
}
