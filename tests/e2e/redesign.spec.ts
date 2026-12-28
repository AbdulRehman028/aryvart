import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { company } from "../../src/content/companies";
import { qaOrigin } from "./origins";

const origin = qaOrigin();
const slugs = [
  ...company.pages.map((page) => page.slug),
  "products",
  "contact",
];

test("Choosing a job in the hero changes the ring's message and stops the tour", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  const jobs = page.getByRole("group", { name: /products can look after/ });
  await jobs.getByRole("button", { name: "Reception" }).click();
  await expect(page.locator(".moment")).toContainText("The call, answered");
  await page.waitForTimeout(5600);
  await expect(jobs.getByRole("button", { name: "Reception" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("The hero fills common desktop screens without cutting off its content", async ({
  page,
}) => {
  for (const [width, height] of [
    [1280, 720],
    [1585, 765],
    [1920, 1000],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto(`${origin}/en`);
    const hero = (await page.locator(".hero").boundingBox())!;
    expect(
      Math.abs(hero.y + hero.height - height),
      `${width}x${height}`,
    ).toBeLessThanOrEqual(2);
  }
});

test("Visitors can split a workflow by keyboard and send it to the form", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  await page.getByRole("button", { name: "Reception" }).last().click();
  const task = page.getByRole("button", { name: /Reply to common questions/ });
  await task.focus();
  await page.keyboard.press("Enter");
  await expect(task).toBeFocused();
  await expect(task).toContainText("Move to AI");
  await expect(page.getByText("2 for AI, 4 for your people")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Take over when a caller asks/ }),
  ).toHaveCount(0);
  await page.getByRole("link", { name: "Discuss this split" }).click();
  const message = page.getByLabel("What would you like to explore?");
  await expect(message).toHaveValue(
    /Your people keep\n- Reply to common questions/,
  );
  await expect(
    page.getByRole("combobox", { name: "I’m interested in" }),
  ).toHaveText("AI solutions");
});

test("Reduced motion keeps the still ring and stops every loop", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`${origin}/en`);
  await expect(page.locator(".hero .ring3d-still")).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

for (const locale of ["en", "fr"])
  test(`Every ${locale} page fits small screens and has no accessibility violations`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const slug of ["", ...slugs]) {
      await page.setViewportSize({ width: 320, height: 800 });
      await page.goto(`${origin}/${locale}/${slug}`);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${locale}/${slug} overflows`,
      ).toBe(true);
      await page.setViewportSize({ width: 1280, height: 800 });
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze()
        ).violations.map((item) => [
          item.id,
          item.nodes.map((node) => node.target),
        ]),
        `${locale}/${slug}`,
      ).toEqual([]);
    }
  });

test("The area dropdown works by keyboard and asks for a missing choice", async ({
  page,
}) => {
  await page.goto(`${origin}/en/contact`);
  const area = page.getByRole("combobox", { name: "I’m interested in" });
  await page.getByLabel("Your name").fill("Alex Martin");
  await page.getByLabel("Work email").fill("alex@example.com");
  await page.getByLabel("Company", { exact: true }).fill("Example Company");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByText("Please select an area.")).toBeVisible();
  await expect(area).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("listbox")).toBeVisible();
  expect(
    (await new AxeBuilder({ page }).include(".contact-form").analyze())
      .violations,
  ).toEqual([]);
  await page.keyboard.press("End");
  await page.keyboard.press("Tab");
  await expect(area).toHaveText("Partnerships");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(page.getByText("Please select an area.")).toHaveCount(0);
  await area.press("Enter");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toBeHidden();
  await expect(area).toBeFocused();
});

test("The footer gives the address and a working email link", async ({
  page,
}) => {
  await page.goto(`${origin}/en`);
  const footer = page.getByRole("contentinfo");
  await expect(footer).toContainText("44, rue de Terre Neuve");
  await expect(
    footer.getByRole("link", { name: "contact@aryvart.com" }),
  ).toHaveAttribute("href", "mailto:contact@aryvart.com");
});

test("The moving frame fits each email address in turn", async ({ page }) => {
  await page.goto(`${origin}/en/products`);
  for (const width of [390, 800, 1585]) {
    await page.setViewportSize({ width, height: 800 });
    const gaps = await page.evaluate(() => {
      const frame = document.querySelector(".email-frame")!;
      const [motion] = frame.getAnimations();
      motion.pause();
      return [...document.querySelectorAll(".email-row")].map((row, index) => {
        motion.currentTime = index * 2500 + 1200;
        const a = row.getBoundingClientRect();
        const b = frame.getBoundingClientRect();
        return [a.x - b.x, a.y - b.y, b.right - a.right, b.bottom - a.bottom];
      });
    });
    expect(gaps).toHaveLength(4);
    for (const gap of gaps.flat())
      expect(Math.abs(gap - 6), `${width}px`).toBeLessThan(0.6);
  }
});

test("3D stays on the homepage", async ({ page }) => {
  for (const slug of slugs) {
    await page.goto(`${origin}/en/${slug}`);
    await expect(page.locator("canvas, .ring3d")).toHaveCount(0);
  }
});

test("Links open the top of the next page", async ({ page }) => {
  await page.goto(`${origin}/en`);
  await page
    .getByRole("contentinfo")
    .getByRole("link", { name: "About Aryvart" })
    .click();
  await expect(page).toHaveURL(/\/en\/about$/);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
