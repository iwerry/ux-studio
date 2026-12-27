const { chromium } = require("playwright-core");
const fs = require("node:fs");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  fs.mkdirSync("test-results", { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(
    require("node:url").pathToFileURL(process.cwd() + "/docs/index.html").href +
      "?lang=en",
  );
  await page.addScriptTag({ path: require.resolve("axe-core") });
  const results = [];
  for (const command of JSON.parse(
    fs.readFileSync("ux-studio/commands.json"),
  ).map((c) => c.name)) {
    await page.selectOption(".controls select", command);
    const report = await page.evaluate(
      async () =>
        await axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"],
          },
        }),
    );
    results.push({
      command,
      violations: report.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.map((n) => n.target),
      })),
    });
  }
  fs.writeFileSync("test-results/axe.json", JSON.stringify(results, null, 2));
  await page.selectOption(".controls select", "canvas-3d");
  await page.locator("#stage").screenshot({ path: "test-results/webgl.png" });
  await page.screenshot({ path: "test-results/website.png", fullPage: true });
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.screenshot({ path: "test-results/social.png" });
  await page
    .locator(".brand i")
    .screenshot({ path: "test-results/favicon.png" });
  const goals = await page.evaluate(() =>
    demos.map((d) => ({ name: d.name, goal: t(d.goal) })),
  );
  fs.writeFileSync("test-results/goals.json", JSON.stringify(goals));
  console.log(JSON.stringify(results));
  if (results.some((r) => r.violations.length)) process.exitCode = 1;
  await browser.close();
})();
