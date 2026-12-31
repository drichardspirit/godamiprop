import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: process.env.BROWSER || "msedge",
});
try {
  const p = await browser.newPage();
  p.setDefaultTimeout(6000);
  p.on("pageerror", console.error);
  const go = async (path) => {
    await p.goto("http://127.0.0.1:3012/" + path);
    await p.waitForSelector("main article");
    await p.evaluate(() => document.fonts.ready);
  };
  for (const width of [1440, 1024, 768, 390, 320]) {
    await p.setViewportSize({ width, height: 850 });
    await go("");
    const check = async () =>
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        width + " " + p.url(),
      );
    await check();
    if (width === 1440 || width === 390)
      await p.screenshot({ path: ".next/" + width + ".jpg", fullPage: true });
    assert.equal(
      await p
        .locator(".hero .wrap")
        .evaluate((e) => getComputedStyle(e).animationName),
      "rise",
    );
    if (width < 850) {
      await p.click(".burger");
      assert.equal(
        await p
          .locator("dialog")
          .evaluate((e) => getComputedStyle(e).animationName),
        "slide",
      );
      await p.keyboard.press("Escape");
      await p.waitForSelector("dialog", { state: "hidden" });
      assert(
        await p
          .locator(".burger")
          .evaluate((e) => e === document.activeElement),
      );
    } else {
      await p.locator(".art").first().hover();
      await p.waitForFunction(() =>
        getComputedStyle(document.querySelector(".art")).transform.endsWith(
          ", -5)",
        ),
      );
    }
    await p.selectOption("[name=type]", "Land");
    await p.selectOption("[name=budget]", "10");
    await p.click(".search .btn");
    await p.waitForSelector("[role=status]");
    assert.equal(await p.locator(".cards a").count(), 1);
    await check();
    await p.click(".cards a");
    await p.click(".choices button:nth-child(2)");
    await p.getByText("₦10,000,000", { exact: true }).waitFor();
    await check();
    await p.click(".actions .btn");
    await p.waitForSelector("[name=size]");
    assert.equal(await p.inputValue("[name=size]"), "250");
    await check();
    console.log(width, "passed");
  }
  await p.emulateMedia({ reducedMotion: "reduce" });
  await go("");
  assert.equal(
    await p
      .locator(".hero .wrap")
      .evaluate((e) => getComputedStyle(e).animationName),
    "none",
  );
  for (const path of [
    "rent",
    "land",
    "about",
    "projects",
    "projects/omnia-prime",
    "projects/salama-grande",
  ]) {
    await go(path);
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
  }
  console.log("reduced motion and routes passed");
} finally {
  await browser.close();
}
