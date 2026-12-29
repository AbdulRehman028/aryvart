import { afterEach, it, expect, vi } from "vitest";
import { company } from "../../src/content/companies";
import { siteOrigin, metadata, makeSitemap } from "../../src/lib/seo";

afterEach(() => vi.unstubAllEnvs());

it("uses the Aryvart canonical origin", () => {
  vi.stubEnv("SITE_URL", "");
  expect(siteOrigin(company)).toBe("https://aryvart.com");
  expect(
    metadata(company, "en", "Title", "Description").alternates?.canonical,
  ).toBe("https://aryvart.com/en");
});

it("normalizes operator configuration and rejects non-HTTP origins", () => {
  vi.stubEnv("SITE_URL", "https://preview.example/path");
  expect(siteOrigin(company)).toBe("https://preview.example");
  vi.stubEnv("SITE_URL", "javascript:alert(1)");
  expect(() => siteOrigin(company)).toThrow();
});

it("excludes unapproved French content from search discovery", () => {
  vi.stubEnv("SITE_URL", "");
  vi.stubEnv("ARYVART_FRENCH_APPROVED", "false");
  expect(metadata(company, "fr", "Titre", "Description").robots).toMatchObject({
    index: false,
    follow: false,
  });
  const urls = makeSitemap(company).map((entry) => entry.url);
  expect(urls).toHaveLength(11);
  expect(urls.some((url) => url.includes("/fr"))).toBe(false);
});

it("publishes approved French URLs and alternates when approved", () => {
  vi.stubEnv("SITE_URL", "");
  vi.stubEnv("ARYVART_FRENCH_APPROVED", "true");
  expect(metadata(company, "fr", "Titre", "Description").robots).toMatchObject({
    index: true,
    follow: true,
  });
  const urls = makeSitemap(company).map((entry) => entry.url);
  expect(urls).toHaveLength(22);
  expect(new Set(urls).size).toBe(22);
  expect(urls.some((url) => url.includes("/fr"))).toBe(true);
});
