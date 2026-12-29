const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({
      locale: "pt-BR",
      reducedMotion: "reduce",
    });
    const base =
      process.argv[2] || pathToFileURL(process.cwd() + "/docs/index.html").href;
    await page.goto(base);
    assert.equal(await page.getAttribute("html", "lang"), "en-US");
    await page.selectOption("#language", "es");
    await page.waitForLoadState();
    await page.goto(base);
    assert.equal(await page.getAttribute("html", "lang"), "es-ES");
    await page.goto(base + "?lang=en");
    assert.equal(await page.getAttribute("html", "lang"), "en-US");
    console.log("English default, saved selection and explicit URL verified.");
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
