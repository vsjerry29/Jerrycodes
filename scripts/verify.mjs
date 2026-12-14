import { chromium } from "playwright";
import axe from "axe-core";
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";

const origin = process.env.JERRY_ORIGIN || "http://localhost:3010";
const out = process.env.JERRY_CAPTURE_DIR || "docs/verification";
const sizes = [[1920,1080],[1900,908],[1440,900],[1366,768],[1280,800],[1024,768],[768,1024],[430,932],[390,844],[360,800]];
const keySizes = new Set([1440,1366,768,390]);
const sourceProjects = JSON.parse(await readFile(new URL("../app/projects.json", import.meta.url), "utf8"));
const projectPaths = sourceProjects.map(({ name }) => "/work/" + name.split(" — ")[0].toLowerCase().replaceAll(" ", "-"));
const routes = ["/", "/work", "/studio", "/services", "/contact", "/privacy", "/not-found-preview", ...projectPaths,
  ...["creative-web-design", "web-development", "immersive-3d", "e-commerce-development", "custom-web-applications"].map((slug) => "/services/" + slug)];
await mkdir(out, { recursive: true });

const browser = await chromium.launch({ channel: process.env.JERRY_BROWSER || "chrome" });
try {
  for (const [width, height] of sizes) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce", isMobile: width < 681, hasTouch: width < 681 });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const route of keySizes.has(width) ? routes : ["/"]) {
      const result = await page.goto(origin + route, { waitUntil: "networkidle" });
      assert.equal(result.status(), route === "/not-found-preview" ? 404 : 200, route);
      await page.evaluate(() => document.fonts.ready);
      const layout = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth,
        h1: document.querySelectorAll("main h1").length,
        headings: [...document.querySelectorAll("main h1, main h2, main h3")].filter((h) => h.scrollWidth > h.clientWidth + 1).map((h) => h.textContent),
        fonts: [...document.fonts].filter((font) => font.status === "loaded").length,
      }));
      assert.equal(layout.overflow, false, width + " " + route);
      assert.equal(layout.h1, 1, route);
      assert.deepEqual(layout.headings, [], width + " " + route);
      assert.ok(layout.fonts >= 2);
      if (keySizes.has(width)) {
        await page.addScriptTag({ content: axe.source });
        const violations = await page.evaluate(async () => (await window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
        })).violations.map(({id,nodes}) => [id,nodes.map(({target}) => target)]));
        assert.deepEqual(violations, [], width + " " + route + " " + JSON.stringify(violations));
      }
      if (route === "/") {
        await page.locator(".spatial-image img:visible").evaluateAll((images) => Promise.all(images.map((image) => image.decode())));
        await page.screenshot({ path: out + "/" + width + "x" + height + ".jpg", quality: 85 });
      } else {
        await page.screenshot({ path: out + "/" + width + "-" + route.slice(1).replaceAll("/", "-") + ".jpg", quality: 82 });
      }
      if (width === 390 && route === "/services") {
        const details = page.locator(".edition-service-disclosures details");
        await details.nth(2).locator("summary").tap();
        assert.ok(await details.nth(2).locator("img").isVisible());
        await details.nth(3).locator("summary").tap();
        assert.equal(await details.nth(2).locator("img").isVisible(), false);
        await details.nth(3).getByRole("link", { name: "Explore e-commerce development" }).tap();
        await page.waitForURL("**/services/e-commerce-development");
      }
    }
    assert.deepEqual(errors, []);
    console.log(width + "x" + height + ": layout passed");
    await page.close();
  }

  const motion = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await motion.goto(origin, { waitUntil: "networkidle" });
  await motion.keyboard.press("Tab");
  assert.equal(await motion.evaluate(() => document.activeElement.className), "skip");
  const heading = await motion.locator(".spatial-copy h1").boundingBox();
  const panelTransforms = () => motion.locator(".spatial-pointer").evaluateAll((panels) => panels.map((panel) => getComputedStyle(panel).transform));
  const particleFrame = () => motion.locator(".spatial-dust").evaluate((canvas) => canvas.toDataURL());
  const resting = await panelTransforms();
  const particlesBefore = await particleFrame();
  await motion.waitForFunction((before) => document.querySelector(".spatial-dust").toDataURL() !== before, particlesBefore);
  assert.deepEqual(await panelTransforms(), resting, "only the particles animate without pointer input");
  await motion.mouse.move(106, 232);
  await motion.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector(".spatial-pointer")).transform).m41) > 1);
  for (const [x, y] of [[1300, 710], [180, 680], [1290, 135]]) await motion.mouse.move(x, y);
  await motion.waitForFunction(() => {
    const matrices = [...document.querySelectorAll(".spatial-pointer")].map((item) => new DOMMatrix(getComputedStyle(item).transform));
    const reach = matrices.map((m) => Math.hypot(m.m41, m.m42));
    return Math.max(...reach) - Math.min(...reach) > 8 && matrices.some((m) => Math.abs(m.m13) > .03 && Math.abs(m.m23) > .02 && Math.abs(Math.hypot(m.m11, m.m12, m.m13) - 1) > .003);
  });
  assert.deepEqual(await motion.locator(".spatial-copy h1").boundingBox(), heading, "the hero headline stayed stationary");
  await motion.waitForTimeout(1500);
  const held = await panelTransforms();
  assert.notDeepEqual(held, resting);
  await motion.waitForTimeout(450);
  assert.deepEqual(await panelTransforms(), held, "planes settle and hold when the pointer stops");
  await motion.mouse.move(1260, 630, { steps: 4 });
  await motion.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector(".spatial-pointer")).transform).m41) > 1);
  await motion.mouse.move(1460, 400);
  await motion.waitForFunction(() => Math.abs(new DOMMatrix(getComputedStyle(document.querySelector(".spatial-pointer")).transform).m41) < .5);
  await motion.evaluate(() => scrollTo(0, 260));
  await motion.waitForFunction(() => scrollY >= 200);
  await motion.evaluate(() => scrollTo(0, 0));
  await motion.waitForFunction(() => scrollY < 1);
  await motion.getByRole("button", { name: "Menu", exact: true }).click();
  await motion.getByRole("dialog").waitFor();
  assert.equal(await motion.evaluate(() => document.activeElement.textContent), "Close menu");
  await motion.keyboard.press("Escape");
  await motion.getByRole("dialog").waitFor({state:"hidden"});
  await motion.getByRole("button", { name: "Menu", exact: true }).click();
  await motion.getByRole("dialog").getByRole("link", { name: "Work" }).click();
  await motion.waitForURL("**/work");
  await motion.goto(origin, { waitUntil: "networkidle" });
  const serviceLinks = motion.locator(".edition-service-list a");
  assert.equal(await serviceLinks.count(), 5);
  await serviceLinks.nth(2).hover();
  assert.equal(await serviceLinks.nth(2).getAttribute("data-previewed"), "true");
  await serviceLinks.nth(4).focus();
  assert.equal(await serviceLinks.nth(4).getAttribute("data-previewed"), "true");
  await motion.keyboard.press("Enter");
  await motion.waitForURL("**/services/custom-web-applications");
  await motion.goto(origin + "/services/digital-platforms");
  await motion.waitForURL("**/services/custom-web-applications");

  await motion.goto(origin + "/work", { waitUntil: "networkidle" });
  const projects = await motion.locator(".project-link").evaluateAll((links) => links.map((link) => link.href));
  assert.equal(projects.length, 10);
  for (const project of projects) {
    assert.equal((await motion.goto(project)).status(), 200);
    const site = motion.getByRole("link", { name: "Open live site" });
    assert.ok((await site.getAttribute("href")).startsWith("https://"));
    const media = await motion.evaluate(async () => {
      const images = [...document.querySelectorAll("main img")];
      for (const image of images) image.loading = "eager";
      await Promise.all(images.map((image) => image.decode()));
      return images.length;
    });
    assert.equal(media, 3);
  }

  const bad = await motion.request.post(origin + "/api/enquiry", { data: { name: "" } });
  assert.equal(bad.status(), 422);
  const bot = await motion.request.post(origin + "/api/enquiry", { data: { company: "bot" } });
  assert.equal(bot.status(), 422);
  if (process.env.JERRY_TEST_UNCONFIGURED === "1") {
    await motion.goto(origin + "/contact");
    await motion.getByLabel("Name", { exact: true }).fill("Browser Test");
    await motion.getByLabel("Email", { exact: true }).fill("browser-test@example.invalid");
    await motion.getByLabel("Project description").fill("Testing the response when delivery is unavailable.");
    await motion.getByRole("button", { name: "Send enquiry" }).click();
    await motion.getByRole("status").filter({ hasText: "unavailable" }).waitFor();
  }
  console.log("Hero input, keyboard menu, service previews and navigation, ten project routes, and enquiry validation passed.");
} finally {
  await browser.close();
}
