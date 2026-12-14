import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { form } from "@/content/contact";
import { hero } from "@/content/home";
import { services } from "@/content/services";
import { seo, type PagePath } from "@/content/seo";
import { consultation, nav, notFound, ui, whatsapp } from "@/content/site";

const pages = ["/", "/solutions", "/industries", "/about", "/contact", "/privacy", "/terms"];

// Clicks before React has hydrated do nothing, so wait until React has attached to the header (a client
// component). Not "networkidle": Chrome can hold repeated background prefetches open for ~30 s on a revisit.
async function open(page: Page, path: string) {
  await page.goto(path);
  await page.waitForFunction(() => Object.keys(document.querySelector("header") ?? {}).some((k) => k.startsWith("__react")));
}

test("1. Home: hero heading and both buttons visible at 360x640", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await open(page, "/");
  const main = page.locator("main");
  await expect(main.getByRole("heading", { level: 1, name: hero.heading })).toBeInViewport();
  await expect(main.getByRole("link", { name: consultation.label }).first()).toBeInViewport();
  await expect(main.getByRole("link", { name: whatsapp.label }).first()).toBeInViewport();
});

test("2. Mobile menu opens, links work, Escape closes it", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await open(page, "/");
  const menuButton = page.getByRole("button", { name: ui.openMenu });
  const menu = page.getByRole("dialog");

  await menuButton.click();
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(menuButton).toBeFocused();

  await menuButton.click();
  await menu.getByRole("link", { name: "Solutions" }).click();
  await expect(page).toHaveURL("/solutions");
  await expect(menu).toBeHidden();
});

test("3. Every nav link reaches its page with the right title", async ({ page }) => {
  for (const item of nav) {
    await open(page, "/");
    // Phones use the menu; desktop uses the header nav.
    const menuButton = page.getByRole("button", { name: ui.openMenu });
    const onPhone = await menuButton.isVisible();
    if (onPhone) await menuButton.click();
    const scope = onPhone ? page.getByRole("dialog") : page.getByRole("navigation", { name: ui.mainNav });
    await scope.getByRole("link", { name: item.label, exact: true }).click();
    await expect(page).toHaveURL(item.href);
    await expect(page).toHaveTitle(seo[item.href as PagePath].title);
  }
});

test.describe("4. Contact form", () => {
  test("submit empty shows field errors and focuses the first one", async ({ page }) => {
    let sent = false;
    await page.route("**/api/contact", (route) => ((sent = true), route.fulfill({ json: { ok: true } })));
    await open(page, "/contact");
    await page.getByRole("button", { name: form.submit }).click();

    for (const [field, message] of Object.entries({
      name: form.errors.name,
      businessName: form.errors.businessName,
      phone: form.errors.phone,
      industry: form.errors.industry,
      service: form.errors.service,
      consent: form.errors.consent,
    })) {
      await expect(page.locator(`#${field}-error`)).toHaveText(message);
    }
    await expect(page.getByLabel(form.fields.name)).toBeFocused();
    await expect(page.getByLabel(form.fields.name)).toHaveAccessibleDescription(form.errors.name);
    expect(sent).toBe(false);
  });

  async function fill(page: Page) {
    await page.getByLabel(form.fields.name).fill("Test User");
    await page.getByLabel(form.fields.businessName).fill("Test Salon");
    await page.getByLabel(form.fields.phone).fill("98765 43210");
    await page.getByLabel(form.fields.industry).selectOption("salon");
    await page.getByLabel(form.fields.service).selectOption("automation");
    await page.getByRole("checkbox").check();
  }

  test("valid form shows the success message", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ json: { ok: true } }));
    await open(page, "/contact");
    await fill(page);
    const [request] = await Promise.all([page.waitForRequest("**/api/contact"), page.getByRole("button", { name: form.submit }).click()]);
    expect(request.postDataJSON()).toMatchObject({ name: "Test User", phone: "98765 43210", consent: true, company: "" });
    await expect(page.getByText(form.success)).toBeVisible();
    await expect(page.getByRole("link", { name: whatsapp.label }).first()).toBeVisible();
  });

  test("server failure shows the error with WhatsApp and keeps the typed data", async ({ page }) => {
    await page.route("**/api/contact", (route) => route.fulfill({ status: 500, json: { ok: false, error: "server" } }));
    await open(page, "/contact");
    await fill(page);
    await page.getByRole("button", { name: form.submit }).click();
    await expect(page.getByText(form.error)).toBeVisible();
    await expect(page.getByLabel(form.fields.name)).toHaveValue("Test User");
  });
});

test("5. /contact?industry=dental preselects Dental clinics", async ({ page }) => {
  await open(page, "/contact?industry=dental");
  await expect(page.getByLabel(form.fields.industry).locator("option:checked")).toHaveText("Dental clinics");
});

test("5b. Solutions has one anchored section per service, and its button preselects the service", async ({ page }) => {
  expect(services.map((s) => s.id)).toEqual(["website", "mobile-apps", "custom-software", "marketing-seo", "automation", "customer-experience"]);
  await open(page, "/solutions#mobile-apps");
  for (const s of services) await expect(page.locator(`section#${s.id}`).getByRole("heading", { level: 2, name: s.title })).toBeAttached();
  await page.locator("section#mobile-apps").getByRole("link", { name: consultation.label }).click();
  await expect(page.getByLabel(form.fields.service).locator("option:checked")).toHaveText(services[1].title);
});

test("6. WhatsApp button links to wa.me with the prefilled text", async ({ page }) => {
  await open(page, "/");
  const href = await page.getByRole("link", { name: whatsapp.floatingLabel }).last().getAttribute("href");
  expect(href).toMatch(/^https:\/\/wa\.me\//);
  expect(href).toContain(encodeURIComponent(whatsapp.prefill));
});

test("7. Unknown URL shows the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: notFound.title })).toBeVisible();
  await expect(page.locator("main").getByRole("link", { name: notFound.home.label })).toHaveAttribute("href", "/");
  await expect(page.locator("main").getByRole("link", { name: consultation.label })).toHaveAttribute("href", "/contact");
});

for (const path of pages) {
  test(`8. axe finds no serious or critical issues on ${path}`, async ({ page }) => {
    await open(page, path);
    // nextjs-portal is the dev-only Next.js overlay, not part of the site.
    const { violations } = await new AxeBuilder({ page }).exclude("nextjs-portal").analyze();
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`)).toEqual([]);
  });

  test(`9. ${path} has one h1, a canonical URL and valid JSON-LD`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute("href", new RegExp(`${path === "/" ? "/?" : path}$`));
    const jsonld = await page.locator('script[type="application/ld+json"]').allTextContents();
    expect(jsonld).toHaveLength(1);
    expect(JSON.parse(jsonld[0])["@graph"].length).toBeGreaterThan(0);
  });
}
