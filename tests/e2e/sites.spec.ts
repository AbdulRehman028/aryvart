import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { company } from "../../src/content/companies";
import { qaOrigin } from "./origins";

const origin = qaOrigin();

test("Aryvart: desktop, content, SEO and accessibility", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${origin}/en`);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    company.headline,
  );
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    `${company.domain}/en`,
  );
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.screenshot({
    path: `test-results/${company.id}-${testInfo.project.name}-desktop.png`,
    fullPage: true,
  });
  for (const slug of [
    ...company.pages.map((item) => item.slug),
    "products",
    "contact",
  ]) {
    const response = await page.goto(`${origin}/en/${slug}`);
    expect(response?.status(), slug).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
  expect((await page.goto(`${origin}/en/staffing`))?.status()).toBe(404);
  expect((await page.goto(`${origin}/es`))?.status()).toBe(404);
  expect(errors).toEqual([]);
});

test("Aryvart: mobile navigation and enquiry", async ({ page }, testInfo) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${origin}/en`);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `test-results/${company.id}-${testInfo.project.name}-mobile.png`,
    fullPage: true,
  });
  await page.locator(".mobile-menu summary").click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Let’s talk" })
    .click();
  await page.getByLabel("Your name").fill("Alex Martin");
  await page.getByLabel("Work email").fill("alex@example.com");
  await page.getByLabel("Company", { exact: true }).fill("Example Company");
  await page.getByRole("combobox", { name: "I’m interested in" }).click();
  await page.getByRole("option", { name: "Product enquiry" }).click();
  await page
    .getByLabel("What would you like to explore?")
    .fill("We would like to discuss an AI software project.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "not available yet",
  );
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations,
  ).toEqual([]);
});

test("Aryvart French is complete, switchable and excluded from indexing pending review", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  await page.getByRole("link", { name: "FR", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "L’intelligence",
  );
  await expect(page.locator("meta[name=robots]")).toHaveCount(1);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.goto(`${origin}/fr/contact`);
  await expect(page.getByLabel("Votre nom")).toBeVisible();
});
