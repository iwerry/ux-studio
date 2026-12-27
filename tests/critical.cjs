const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ reducedMotion: "reduce" });
    const base = process.argv[2] || pathToFileURL(process.cwd() + "/docs/index.html").href;
    await page.goto(base + "?lang=en&command=init");
    await page.locator('#after [data-value="2"]').click();
    await page.locator('#after [data-value="5"]').click();
    assert.match(await page.innerText("#after"), /Booking confirmed/);
    assert.match(await page.innerText("#after"), /11:30/);

    await page.selectOption(".controls select", "audit");
    await page.locator("#after button").focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("#after input").evaluate(el => el === document.activeElement), true);
    await page.locator("#after input").fill("ana@example.com");
    await page.locator("#after button").click();
    assert.match(await page.innerText("#after"), /Sent/);

    await page.selectOption(".controls select", "harden");
    await page.locator("#after button").click();
    assert.match(await page.innerText("#after"), /Confirming/);
    await page.locator("#after button").click();
    assert.match(await page.innerText("#after"), /Payment confirmed/);

    await page.selectOption(".controls select", "extract");
    const pending = page.waitForEvent("download");
    await page.locator("#after [data-value=download]").click();
    const download = await pending;
    const tokens = JSON.parse(fs.readFileSync(await download.path(), "utf8"));
    assert.equal(tokens.tokens.action, "#102d30");

    await page.selectOption(".controls select", "live");
    await page.locator("#after input").fill("<script>sample</script>");
    assert.equal(await page.innerText("#after h3"), "<script>sample</script>");
    assert.equal(await page.locator("#after script").count(), 0);

    await page.selectOption(".controls select", "sound");
    await page.locator("#after .enable-sound").check();
    await page.locator("#after button").click();
    await page.waitForTimeout(250);
    assert.match(await page.innerText("#after"), /12 files exported/);
    assert.equal(await page.evaluate(() => audio.state), "running");

    await page.selectOption(".controls select", "canvas-3d");
    assert.equal(await page.locator("#after canvas").evaluate(c => c.getContext("webgl").isEnabled(c.getContext("webgl").DEPTH_TEST)), true);
    await page.selectOption("#language", "es");
    await page.waitForLoadState();
    assert.equal(await page.inputValue(".controls select"), "canvas-3d");
    console.log("Booking, keyboard validation, payment recovery, token export, text safety, audio context, WebGL depth and language continuity passed.");
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
