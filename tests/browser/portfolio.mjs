import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { chromium, webkit, devices } from "playwright-core";

const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4781";

for (const [engine, device] of [[chromium, "Pixel 7"], [webkit, "iPhone 13"]]) {
  let browser;
  before(async () => { browser = await engine.launch(); });
  after(async () => { await browser?.close(); });

  async function visit(path, action) {
    const context = await browser.newContext({ ...devices[device], locale: "en-US", reducedMotion: "reduce" });
    try {
      const page = await context.newPage();
      page.setDefaultTimeout(10000);
      await page.goto(base + path, { waitUntil: "domcontentloaded" });
      await page.locator(".flip:enabled").waitFor({ state: "attached" });
      await action(page);
    } finally {
      await context.close();
    }
  }

  for (const lang of ["es", "en"]) {
    const other = lang === "es" ? "en" : "es";
    const path = "/" + lang + "/cv";
    test(device + " static CV without JavaScript " + lang, async () => {
      const context = await browser.newContext({ ...devices[device], javaScriptEnabled: false });
      try {
        const page = await context.newPage();
        await page.goto(base + path);
        await page.reload();
        assert.equal(await page.locator("main h1").count(), 1);
        assert.match(await page.locator("main").innerText(), /ImaCash/);
        assert.equal(await page.locator("iframe, object, embed, a[href^='tel:']").count(), 0);
        assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://joan-portfolio-alpha.vercel.app" + path);
        const ids = ["lexora", "planora", "data-fuel", "fitprompt"];
        assert.deepEqual(await page.locator("h3 a").evaluateAll(links => links.map(a => a.pathname + a.hash)),
          ids.map(id => "/" + lang + "#" + id));
        await page.locator("nav a[hreflang]").first().click();
        await page.waitForURL(base + "/" + other + "/cv");
        await page.locator("nav > a").click();
        await page.waitForURL(base + "/" + other);
      } finally {
        await context.close();
      }
    });

    test(device + " web CV and official PDF " + lang, () => visit("/" + lang, async page => {
      const requests = [];
      page.context().on("request", r => { if (r.url().includes(".pdf")) requests.push(r.url()); });
      await page.locator(".flip").tap();
      const revealed = await page.locator(".vocab").innerText();
      for (const area of [".intro", "#contact"]) {
        const link = page.locator(area + ' a[href="' + path + '"]');
        await link.scrollIntoViewIfNeeded();
        const y = await page.evaluate(() => scrollY);
        const [cv] = await Promise.all([page.waitForEvent("popup"), link.click()]);
        await cv.waitForURL(base + path);
        await cv.locator("main h1").waitFor();
        assert.equal(await cv.evaluate(() => window.opener), null);
        assert.deepEqual(requests, []);
        if (area === ".intro") {
          for (const width of [320, 390, 768, 1024, 1440]) {
            await cv.setViewportSize({ width, height: 900 });
            assert.ok(await cv.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
          }
          await cv.locator("nav .lang-toggle").click();
          await cv.waitForURL(base + "/" + other + "/cv");
          await cv.locator("nav .lang-toggle").click();
          await cv.waitForURL(base + path);
        }
        await cv.close();
        assert.ok(Math.abs(await page.evaluate(() => scrollY) - y) < 3);
        assert.equal(await page.locator(".vocab").innerText(), revealed);
      }
      async function download(tab, link, locale) {
        const pdf = "/cv/joan-vicent-oliver-rosell-cv-" + locale + ".pdf";
        assert.equal(await link.getAttribute("href"), pdf);
        const [file] = await Promise.all([tab.waitForEvent("download"), link.click()]);
        assert.equal(file.suggestedFilename(), "Joan_Vicent_Oliver_Rosell_CV_" + locale.toUpperCase() + ".pdf");
        assert.ok((await readFile(await file.path())).equals(await readFile("public" + pdf)));
      }
      await download(page, page.locator(".intro a[download]"), lang);
      for (const locale of [lang, other]) {
        await download(page, page.locator('#contact a[download][hreflang="' + locale + '"]'), locale);
      }
      await page.goto(base + path);
      await download(page, page.locator("nav a[download]"), lang);
    }));
  }

  test(device + " gallery, browser history and focus", () => visit("/", async page => {
    await page.locator('main a[href="#projects"]').first().tap();
    await page.locator('#projects nav a[href="#data-fuel"]').tap();
    const card = page.locator("#data-fuel");
    const opener = card.locator(".gallery-frame[aria-haspopup=dialog]");
    const picker = card.locator(".gallery > select");
    await picker.waitFor();
    const darkModeIndex = await picker.getByRole("option", { name: /Dark mode$/ }).getAttribute("value");
    const screenshotCount = await picker.locator("option").count();
    const indexAfter = (offset) => String((Number(darkModeIndex) + offset) % screenshotCount);
    await picker.selectOption(darkModeIndex);
    const preview = card.locator("picture img");
    await preview.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector("#data-fuel picture img").currentSrc.includes("/project-previews/"));
    assert.equal(await page.evaluate(() => performance.getEntriesByType("resource").some(r => r.name.endsWith("/data-fuel/06-dark.png"))), false);
    await opener.scrollIntoViewIfNeeded();
    const scrollBefore = await page.evaluate(() => scrollY);
    const documentStart = await page.evaluate(() => performance.timeOrigin);
    await opener.tap();
    const dialog = page.locator("dialog[open]");
    await dialog.locator("img").evaluate(img => img.decode());
    assert.match(await dialog.locator("img").getAttribute("src"), /06-dark\.png$/);
    await dialog.getByRole("button", { name: "Next screenshot" }).tap();
    assert.equal(await picker.inputValue(), indexAfter(1));
    await page.keyboard.press("ArrowRight");
    assert.equal(await picker.inputValue(), indexAfter(2));
    await page.goBack();
    await dialog.waitFor({ state: "hidden" });
    assert.equal(new URL(page.url()).hash, "#data-fuel");
    assert.equal(await picker.inputValue(), indexAfter(2));
    await page.waitForFunction(() => document.activeElement?.getAttribute("aria-haspopup") === "dialog");
    assert.ok(Math.abs(await page.evaluate(() => scrollY) - scrollBefore) < 8, "Back restores the gallery scroll position");
    await page.goForward();
    await dialog.waitFor();
    assert.equal(await page.evaluate(() => performance.timeOrigin), documentStart, "Forward retains the document");
    assert.equal(await picker.inputValue(), indexAfter(2));
    await dialog.getByRole("button", { name: "Previous screenshot" }).tap();
    await dialog.getByRole("button", { name: "Close screenshot" }).tap();
    await dialog.waitFor({ state: "hidden" });
    await opener.tap();
    await dialog.waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForURL("**/#data-fuel");
    const otherTrigger = card.locator(".gallery-controls [aria-haspopup=dialog]");
    await otherTrigger.tap();
    await dialog.waitFor();
    await dialog.getByRole("button", { name: "Zoom in" }).tap();
    await dialog.locator(".zoomed img").evaluate(img => img.decode());
    assert.ok(await dialog.locator(".zoomed").evaluate(el => el.scrollWidth > el.clientWidth));
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.activeElement?.closest(".gallery-controls"));
    await page.goBack();
    await page.waitForURL("**/#projects");
    await page.goto(base + "/en#gallery-data-fuel");
    await page.locator("dialog[open]").getByRole("button", { name: "Close screenshot" }).tap();
    await page.waitForURL("**/en#data-fuel");
    await page.waitForFunction(() => document.activeElement?.getAttribute("aria-haspopup") === "dialog");
  }));

  test(device + " shareable Spanish and project index return", () => visit("/es#planora", async page => {
    const html = await (await page.request.get(base + "/es")).text();
    assert.match(html, /<html[^>]+lang="es"/);
    assert.match(html, /<title>[^<]*Desarrollador/);
    const article = page.locator("#planora");
    await article.locator(".gallery").waitFor();
    const indexIds = await page.locator('#projects nav a[id^="index-"]').evaluateAll((links) => links.map((link) => link.id).sort());
    const returnIds = await page.locator('article a[href^="#index-"]').evaluateAll((links) => links.map((link) => link.hash.slice(1)).sort());
    assert.deepEqual(returnIds, indexIds);
    const back = article.getByRole("link", { name: "Volver al índice de proyectos" });
    await back.tap();
    await page.waitForFunction(() => document.activeElement?.getAttribute("href") === "#planora");
    await page.keyboard.press("Enter");
    await page.locator("header.site-header").getByRole("link", {name:"Cambiar idioma a inglés"}).tap();
    await page.waitForURL("**/en#planora");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
  }));

  test(device + " Lexora deck imports are independent of my personal English level", () => visit("/es#lexora", async page => {
    for (const lang of ["es", "en"]) {
      if (lang === "en") await page.goto(base + "/en#lexora");
      // The gallery mounts above the summary after the fragment is resolved.
      await page.locator("#lexora .gallery").waitFor();
      const details = page.locator("#lexora details");
      await details.locator("summary").click();
      await details.locator("li").first().waitFor();
      const text = await details.innerText();
      assert.doesNotMatch(text, /\bB1\b/i);
      assert.match(text, lang === "es" ? /idioma y el nivel/i : /language and level/i);
      assert.match(text, /TXT.*CSV/);
      assert.match(await page.locator("#education").innerText(), /\bB1\b/);
    }
  }));

  for (const [locale, imagina, alzimatic] of [
    ["es", "Desarrollador full stack (DAW)", "Desarrollador de software (DAM)"],
    ["en", "Full-stack developer intern", "Software development intern"],
  ]) {
    test(device + " visible internship roles and locations in " + locale, () => visit("/" + locale + "#experience", async page => {
      const section = page.locator("#experience");
      for (const label of [imagina, "Sueca, Valencia", alzimatic, "Alzira, Valencia"]) {
        const field = section.getByText(label, { exact: true });
        assert.ok(await field.isVisible(), label);
        assert.ok((await field.boundingBox()).width > 1, label + " must not be screen-reader only");
      }
    }));
  }

  test(device + " compact navigation dismissal", () => visit("/", async page => {
    const menu = page.locator("button[aria-controls=mobile-navigation]");
    await menu.tap();
    await page.locator("#mobile-navigation a").last().focus();
    await page.keyboard.press("Tab");
    await page.waitForFunction(() => document.querySelector("button[aria-controls=mobile-navigation]").getAttribute("aria-expanded") === "false");
    await menu.tap();
    await page.locator("#mobile-navigation a").first().focus();
    await page.keyboard.press("Escape");
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
    assert.ok(await menu.evaluate(el => el === document.activeElement));
    await menu.tap();
    await page.locator("#mobile-navigation a").first().focus();
    await page.locator("#mobile-navigation a").first().evaluate(el => el.blur());
    assert.equal(await menu.getAttribute("aria-expanded"), "false");
  }));

  test(device + " language switch keeps the linked project in a desktop grid", () => visit("/en#data-detective", async page => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.locator("#data-detective").evaluate(el => el.scrollIntoView());
    const activeLanguage = page.locator(".lang-active");
    await activeLanguage.waitFor();
    assert.equal(await activeLanguage.innerText(), "EN");
    assert.equal(await activeLanguage.evaluate(el => el.closest("a")), null);
    assert.equal(await page.locator("a.lang-toggle").innerText(), "ES");
    await page.locator("header.site-header").getByRole("link", { name: "Switch language to Spanish" }).click();
    await page.waitForURL("**/es#data-detective");
  }));

  // WebKit can acknowledge a viewport change before a mobile page has reflowed.
  async function resize(page, width, height) {
    await page.setViewportSize({ width, height });
    await page.waitForFunction(w => matchMedia("(width: " + w + "px)").matches, width);
    await page.evaluate(() => new Promise(resolve => {
      requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
    }));
  }

  test(device + " responsive index and all nine case studies", () => visit("/es#projects", async page => {
    const links = page.locator("#projects nav a");
    const names = await links.evaluateAll(items => items.map(link => link.id.slice(6)));
    assert.deepEqual(names, ["lexora", "planora", "data-fuel", "fitprompt", "data-detective", "minigame-hub", "book-piece", "brain-craft", "media-batch-converter"]);
    assert.equal(await page.locator("#productivity-apps a").getAttribute("href"), "#lexora");
    assert.equal(await page.locator("#developer-tools a").getAttribute("href"), "#media-batch-converter");
    const widths = [320, 375, 640, 641, 768, 844, 896, 897, 1024, 1280, 1440];
    for (const width of widths) {
      await resize(page, width, 840);
      const firstRow = await links.evaluateAll(items => items.filter(link => link.offsetTop === items[0].offsetTop).length);
      assert.equal(firstRow, width <= 640 ? 1 : width <= 896 ? 2 : 3, "Project columns at " + width);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), "Overflow at " + width);
    }
    const counts = [18, 14, 18, 30, 19, 22, 20, 19, 7];
    for (const [i, id] of names.entries()) {
      await resize(page, 375, 812);
      await links.nth(i).click();
      const card = page.locator("#" + id);
      const picker = card.locator(".gallery > select");
      await picker.waitFor();
      assert.equal(await picker.locator("option").count(), counts[i]);
      assert.equal(await page.locator("article:visible").count(), 1);
      const next = card.locator(".next-case");
      assert.equal(await next.getAttribute("href"), "#" + names[(i + 1) % names.length]);
      await next.locator("img").evaluate(img => img.decode());
      await card.locator(".gallery-frame img").evaluate(img => img.decode());
      assert.equal(await card.locator(".tour button").count(), 3);
      await card.locator(".tour button").last().click();
      await card.locator(".gallery-frame img").evaluate(img => img.decode());
      assert.equal(await card.locator(".tour button").last().getAttribute("aria-pressed"), "true");
      for (const width of [320, 768, 1440]) {
        await resize(page, width, 900);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id + " overflows at " + width);
      }
      await card.locator("a[href^='#index-']").click();
      await links.nth(i).waitFor();
    }
  }));

  test(device + " Lexora teaches the other language and retains the personal English level", () => visit("/es", async page => {
    const terms = { es: "un billete de ida y vuelta", en: "a return ticket" };
    for (const [locale, study, language] of [["es", "en", "Inglés"], ["en", "es", "Spanish"]]) {
      if (locale === "en") await page.goto(base + "/en");
      const sample = page.locator("figure.sample");
      await sample.locator(".flip:enabled").waitFor();
      assert.equal(await sample.locator("figcaption > span").textContent(), language);
      const prompt = sample.locator(".vocab > span");
      assert.equal(await prompt.getAttribute("lang"), study);
      assert.equal(await prompt.innerText(), terms[study]);
      await sample.locator(".flip").tap();
      const answer = sample.locator(".meaning");
      assert.equal(await answer.evaluate(el => el.firstChild.textContent), terms[locale]);
      assert.equal(await answer.locator("span").getAttribute("lang"), study);
      assert.match(await answer.locator("span").innerText(), study === "es" ? /a Brighton, por favor/ : /to Brighton, please/);
      await sample.locator(".flip").tap();
      assert.equal(await prompt.innerText(), terms[study]);
      assert.doesNotMatch(await sample.textContent(), /\bB1\b/i);
      assert.match(await page.locator("#education").innerText(), /\bB1\b/);
      assert.match(await sample.locator("a[target]").getAttribute("href"), new RegExp("/" + locale + "/demo$"));
    }
  }));

  test(device + " share a case and continue to the next project", () => visit("/es?source=example#lexora", async page => {
    // Stub clipboard access so the suite never overwrites a user's clipboard.
    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
        writeText: async text => { window.copiedUrl = text; },
      } });
    });
    const copy = page.locator("#lexora .project-share button");
    await copy.tap();
    await page.getByText("Enlace copiado", {exact: true}).waitFor();
    assert.equal(await page.evaluate(() => window.copiedUrl), "https://joan-portfolio-alpha.vercel.app/es#lexora");
    await page.locator("#lexora .next-case").tap();
    await page.waitForURL("**#planora");
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
    await page.locator("#planora .project-share button").tap();
    const fallback = page.locator("#planora .project-share input");
    await fallback.waitFor();
    assert.equal(await fallback.inputValue(), "https://joan-portfolio-alpha.vercel.app/es#planora");
    assert.ok(await fallback.evaluate(el => el.selectionEnd - el.selectionStart === el.value.length));
  }));

  test(device + " touch gestures change full-screen images only when unzoomed", () => visit("/en#gallery-lexora", async page => {
    const viewer = page.locator("dialog[open]");
    const frame = viewer.locator(".viewer-image");
    const picker = viewer.locator("select");
    await frame.waitFor();
    const initial = Number(await picker.inputValue());
    const swipe = async (x, y) => frame.evaluate((el, [x, y]) => {
      const touch = (type, touches, changedTouches) => {
        const event = new Event(type, {bubbles: true});
        Object.assign(event, { touches, changedTouches });
        el.dispatchEvent(event);
      };
      touch("touchstart", [{ clientX: 180, clientY: 400 }], []);
      touch("touchend", [], [{ clientX: x, clientY: y }]);
    }, [x, y]);
    await swipe(110, 150);
    assert.equal(Number(await picker.inputValue()), initial);
    await swipe(75, 405);
    assert.equal(Number(await picker.inputValue()), initial + 1);
    await swipe(285, 395);
    assert.equal(Number(await picker.inputValue()), initial);
    await viewer.getByRole("button", { name: "Zoom in" }).tap();
    await viewer.locator(".zoomed").waitFor();
    await swipe(75, 405);
    assert.equal(Number(await picker.inputValue()), initial);
  }));

  test(device + " sample, downloads, theme and calculator", () => visit("/es", async page => {
    await page.locator(".flip").tap();
    assert.match(await page.locator(".vocab").innerText(), /un billete de ida y vuelta/);
    await page.locator(".flip").tap();
    assert.equal(await page.locator(".vocab").innerText(), "a return ticket");
    assert.equal(await page.locator(".intro a[download]").getAttribute("href"), "/cv/joan-vicent-oliver-rosell-cv-es.pdf");
    assert.equal(await page.locator("#contact a[download]").count(), 2);
    const theme = () => page.locator("html").evaluate(el => el.classList.contains("dark"));
    const start = await theme();
    await page.getByRole("button", {name: "Cambiar tema claro / oscuro"}).click();
    assert.notEqual(await theme(), start);
    await page.locator("#index-data-fuel").click();
    await page.locator("#data-fuel .gallery").waitFor();
    await page.locator("#distance").press("Home");
    assert.match(await page.locator("output").innerText(), /gasolinera A/);
    await page.locator("#distance").press("End");
    assert.match(await page.locator("output").innerText(), /gasolinera B/);
    await page.locator("#distance").press("ArrowLeft");
    assert.equal(await page.locator("#distance").inputValue(), "14.8");
  }));
}
