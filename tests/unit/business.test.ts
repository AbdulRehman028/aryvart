import { describe, it, expect } from "vitest";
import { company } from "../../src/content/companies";
import { frenchCompany } from "../../src/content/french";
import { products } from "../../src/content/products";
import { validateEnquiry } from "../../src/lib/enquiries";

const enquiry = {
  name: "Alex Martin",
  email: "alex@example.com",
  company: "Example Company",
  interest: "products",
  message: "We would like to explore AI software solutions for Europe.",
  consent: true,
};

describe("Aryvart commercial boundaries", () => {
  it("includes its complete editorial routes without staffing pages", () => {
    const slugs = company.pages.map((page) => page.slug);
    expect(slugs).toEqual([
      "solutions",
      "technology",
      "industries",
      "about",
      "partners",
      "resources",
      "privacy",
      "terms",
    ]);
    expect(frenchCompany(company).pages.map((page) => page.slug)).toEqual(
      slugs,
    );
    expect(
      company.pages.some((page) =>
        /staffing|hire-|engagement-models/.test(page.slug),
      ),
    ).toBe(false);
  });

  it("marks unfinished software and separates the marketplace", () => {
    expect(
      products
        .filter((product) => product.status === "In development")
        .map((product) => product.name),
    ).toEqual(["CRM", "ERP & Accounting"]);
    expect(products.find((product) => product.name === "BestKaam")?.group).toBe(
      "marketplace",
    );
  });
});

describe("Enquiry validation", () => {
  it("accepts a complete Aryvart enquiry", () =>
    expect(validateEnquiry(enquiry, "aryvart")).toMatchObject({
      email: "alex@example.com",
    }));

  it.each([
    { email: "invalid" },
    { consent: false },
    { message: "short" },
    { website: "spam" },
    { interest: "staffing" },
    { interest: "careers" },
    { interest: "unknown" },
    { email: "a@example.com\r\nBcc:x@example.com" },
  ])("rejects invalid or unsupported input %j", (change) =>
    expect(validateEnquiry({ ...enquiry, ...change }, "aryvart")).toBeNull(),
  );
});
