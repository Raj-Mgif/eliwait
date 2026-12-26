import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { form } from "@/content/contact";
import { hero } from "@/content/home";
import { services } from "@/content/services";
import { seo, type PagePath } from "@/content/seo";
import { consultation, nav, notFound, ui, whatsapp } from "@/content/site";
import { featured, feedback, showWorkPage, testimonials, workHero } from "@/content/work";

const pages = ["/", "/solutions", "/industries", ...(showWorkPage ? ["/work"] : []), "/about", "/contact", "/privacy", "/terms"];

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
  // The header's entrance animation must not trap the menu inside the header.
  expect((await menu.boundingBox())!.height).toBe(740);
  // Focus stays inside the open menu: back from the first item goes to the last, forward from the last to the first.
  await menu.getByRole("link").first().focus();
  await page.keyboard.press("Shift+Tab");
  await expect(menu.getByRole("link", { name: consultation.label })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu.getByRole("link").first()).toBeFocused();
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
  // The section stops just under the 72 px sticky header, not behind it or far below it.
  await expect.poll(async () => Math.round((await page.locator("section#mobile-apps").boundingBox())!.y)).toBe(88);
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

test.describe("11. Home hero", () => {
  test("the headline reads as one sentence", async ({ page }) => {
    await open(page, "/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Websites, apps and digital solutions that grow your business");
  });

  test("the mosaic is hidden from screen readers, can't be focused, and loops without a seam", async ({ page }) => {
    await open(page, "/");
    const mosaic = page.getByTestId("hero-mosaic");
    await expect(mosaic).toHaveAttribute("aria-hidden", "true");
    await expect(mosaic.locator("a, button, input, select, textarea, summary, [tabindex]")).toHaveCount(0);
    // Half of each track must be exactly one set of five tiles, or the loop jumps.
    const tracks = await mosaic.locator(".hero-track").evaluateAll((els) =>
      els.map((el) => {
        const top = (i: number) => el.children[i].getBoundingClientRect().top;
        return { tiles: el.children.length, gap: Math.abs(top(5) - top(0) - el.getBoundingClientRect().height / 2) };
      }),
    );
    expect(tracks).toHaveLength(3);
    for (const t of tracks) {
      expect(t.tiles).toBe(10);
      expect(t.gap).toBeLessThan(0.1);
    }
  });

  test("no sideways scroll at 360 px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await open(page, "/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });

  test("with reduced motion everything is visible at once and the columns stand still", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const main = page.locator("main");
    for (const el of [
      page.locator("header"),
      main.getByRole("heading", { level: 1 }),
      main.getByRole("link", { name: consultation.label }).first(),
      main.getByRole("link", { name: whatsapp.label }).first(),
    ]) {
      await expect(el).toBeInViewport();
      await expect(el).toHaveCSS("opacity", "1");
    }
    const animated = await page
      .locator("header, header *, main section:first-of-type *")
      .evaluateAll((els) => els.filter((el) => getComputedStyle(el).animationName !== "none").map((el) => el.className));
    expect(animated).toEqual([]);
  });

  test("the columns move, and stop on hover", async ({ page, isMobile }) => {
    test.skip(isMobile, "no hover on touch");
    await open(page, "/");
    const tracks = page.locator(".hero-track");
    const get = (key: "animationName" | "animationPlayState") => tracks.evaluateAll((els, k) => els.map((el) => getComputedStyle(el)[k]), key);
    expect(await get("animationName")).toEqual(["colDown", "colUp", "colDown"]);
    const box = (await page.getByTestId("hero-mosaic").boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => get("animationPlayState")).toEqual(["paused", "paused", "paused"]);
  });
});

test("10a. While Our work is hidden, /work is a 404 and isn't linked or in the sitemap", async ({ page, request }) => {
  test.skip(showWorkPage, "Our work is switched on");
  expect((await page.goto("/work"))!.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: notFound.title })).toBeVisible();
  await expect(page.locator('a[href="/work"]')).toHaveCount(0);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("/work");
});

test.describe("10. Our work", () => {
  test.skip(!showWorkPage, "Our work is hidden (showWorkPage in content/work.ts)");
  const track = (page: Page) => page.getByTestId("feedback-track");
  const style = (page: Page, key: "animationName" | "animationPlayState") => track(page).evaluate((el, k) => getComputedStyle(el)[k], key);

  test("loads at 360 px with the project and each feedback card once, and no sideways page scroll", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await open(page, "/work");
    await expect(page.getByRole("heading", { level: 1, name: workHero.heading })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: featured.title })).toBeVisible();
    await expect(page.getByRole("link", { name: "Visit project" })).toHaveCount(0);
    await expect(page.getByRole("blockquote")).toHaveCount(testimonials.length);
    await expect(track(page).locator("ul[aria-hidden=true]")).toBeHidden();
    await expect(page.getByText(feedback.swipeHint)).toBeVisible();
    expect(await style(page, "animationName")).toBe("none");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
  });

  test("the nav link is current on /work", async ({ page }) => {
    await open(page, "/work");
    const menuButton = page.getByRole("button", { name: ui.openMenu });
    if (await menuButton.isVisible()) await menuButton.click();
    await expect(page.getByRole("navigation", { name: ui.mainNav }).getByRole("link", { name: "Our work" })).toHaveAttribute("aria-current", "page");
  });

  test("links in the duplicate cards can't be focused", async ({ page }) => {
    await open(page, "/work");
    const links = track(page).locator("ul[aria-hidden=true] a");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("tabindex", "-1");
  });

  test("the row moves on desktop and stops on hover", async ({ page, isMobile }) => {
    test.skip(isMobile, "touch devices get the swipe list");
    await open(page, "/work");
    expect(await style(page, "animationName")).toBe("marquee");
    expect(await style(page, "animationPlayState")).toBe("running");
    // Not hover(): Playwright waits for the element to stop moving first.
    const row = track(page).locator("..");
    await row.scrollIntoViewIfNeeded();
    const box = (await row.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect.poll(() => style(page, "animationPlayState")).toBe("paused");
    await page.mouse.move(0, 0);
    await expect.poll(() => style(page, "animationPlayState")).toBe("running");
  });

  test("keyboard focus stops the row with the focused button on screen", async ({ page, isMobile }) => {
    test.skip(isMobile, "touch devices get the swipe list");
    await open(page, "/work");
    await page.locator("main").getByRole("link", { name: consultation.label }).last().focus();
    await page.keyboard.press("Tab");
    const button = track(page).locator("ul").first().getByRole("link", { name: feedback.closing.cta.label });
    await expect(button).toBeFocused();
    await expect(button).toBeInViewport({ ratio: 1 });
    expect(await style(page, "animationPlayState")).toBe("paused");
  });

  test("reduced motion gives a still, scrollable list", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await open(page, "/work");
    expect(await style(page, "animationName")).toBe("none");
    await expect(track(page).locator("ul[aria-hidden=true]")).toBeHidden();
    const row = track(page).locator("..");
    expect(await row.evaluate((el) => el.scrollWidth > el.clientWidth && getComputedStyle(el).overflowX === "auto")).toBe(true);
  });
});

for (const path of pages) {
  test(`8. axe finds no serious or critical issues on ${path}`, async ({ page }) => {
    // Check the finished page: mid-fade text (the entrance) would read as low contrast.
    await page.emulateMedia({ reducedMotion: "reduce" });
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
