import puppeteer from "puppeteer";
// Or import puppeteer from 'puppeteer-core';

// Launch the browser and open a new blank page.
const browser = await puppeteer.launch();
const page = await browser.newPage();

// Navigate the page to a URL.
await page.goto(
  "https://www.reddit.com/r/argentina/comments/1ryh8ly/la_esposa_de_adorni_compr%C3%B3_en_2024_la_casa_en_el/",
);

// Set screen size.
await page.setViewport({ width: 1080, height: 1024 });

/* // Open the search menu using the keyboard.
await page.keyboard.press("/");

// Type into search box using accessible input name.
await page.locator("::-p-aria(Search)").fill("automate beyond recorder");

// Wait and click on first result.
await page.locator(".devsite-result-item-link").click();
 */
// Locate the full title with a unique string.

const textSelector = await page
  .locator(
    "::-p-text(La esposa de Adorni compró en 2024 la casa en el country de Exaltación de la Cruz señalada por la diputada Pagano)",
  )
  .waitHandle();

console.log(textSelector);

const fullTitle = await textSelector?.evaluate((el) => el.textContent);

// Print the full title.
console.log('The title of this blog post is "%s".', fullTitle);

await browser.close();
