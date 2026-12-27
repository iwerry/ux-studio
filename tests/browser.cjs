const { chromium } = require("playwright-core");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
fs.mkdirSync("test-results", { recursive: true });
const commands = JSON.parse(fs.readFileSync("ux-studio/commands.json"));
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [1280, 375]) {
      for (const lang of ["en", "es", "pt"]) {
        const page = await browser.newPage({
          viewport: { width, height: 900 },
          reducedMotion: "reduce",
        });
        const errors = [];
        page.on("pageerror", (e) => errors.push(e.message));
        const base =
          process.argv[2] ||
          pathToFileURL(process.cwd() + "/docs/index.html").href;
        await page.goto(base + "?lang=" + lang);
        await page.waitForSelector("#tabs button");
        assert.equal(
          await page.locator("#tabs button").count(),
          commands.length,
        );
        assert.equal(
          await page.getAttribute("html", "lang"),
          { en: "en-US", es: "es-ES", pt: "pt-BR" }[lang],
        );
        for (const c of commands) {
          await page.selectOption(".controls select", c.name);
          assert(
            (await page.innerText("#prompt")).startsWith(
              "$ux-studio " + c.name + " ",
            ),
          );
          assert(
            await page.evaluate(
              () => document.documentElement.scrollWidth <= innerWidth,
            ),
            c.name + " viewport overflow",
          );
          for (const side of ["before", "after"]) {
            const surface = page.locator("#" + side + " article");
            const action = surface.locator("button").first();
            const prior = await surface.innerHTML();
            if (c.name === "live" && side === "after") {
              await surface.locator("input").fill("Test title");
              assert.equal(
                await surface.locator("h3").innerText(),
                "Test title",
              );
            } else {
              // Choose a different option for choice-based demos.
              const buttons = surface.locator("button");
              const count = await buttons.count();
              const target = count > 1 ? buttons.nth(1) : action;
              if (["document", "extract"].includes(c.name)) {
                const download = surface.locator("[data-value=download]");
                const promise = page.waitForEvent("download");
                await download.click();
                assert((await promise).suggestedFilename().startsWith(c.name));
              } else if (c.name === "auditar" || c.name === "audit") {
                await action.click();
                if (side === "after")
                  assert.equal(
                    await surface.locator("input").getAttribute("aria-invalid"),
                    "true",
                  );
              } else {
                await target.click();
                assert.notEqual(
                  await surface.innerHTML(),
                  prior,
                  c.name + " " + side + " no state change",
                );
              }
            }
          }
          await page.click("#reset");
        }
        await page.fill("#search", "canvas");
        assert.equal(await page.locator("#tabs button:visible").count(), 2);
        await page.fill("#search", "no-match-xyz");
        assert(await page.locator("#no-results").isVisible());
        await page.fill("#search", "");
        await page.selectOption(".controls select", "create");
        await page.screenshot({
          path: "test-results/" + lang + "-" + width + ".png",
          fullPage: true,
        });
        await page.reload();
        assert.equal(await page.inputValue(".controls select"), "create");
        await page.selectOption("#language", lang === "en" ? "es" : "en");
        await page.waitForLoadState();
        assert.equal(
          await page.inputValue("#language"),
          lang === "en" ? "es" : "en",
        );
        assert.deepEqual(errors, []);
        console.log(lang, width, "35 commands passed");
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
