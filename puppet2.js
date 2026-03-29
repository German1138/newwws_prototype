"use strict";

import puppeteer from "puppeteer";

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(
    "https://www.lanacion.com.ar/politica/quien-es-la-mujer-de-adorni-licenciada-en-administracion-de-empresas-y-especialista-en-coach-nid11032026/",
    {
      waitUntil: "networkidle2",
    },
  );

  /* const paragraphs = await page
    .locator(() => {
      const paragraphs = document.querySelectorAll("main");
      console.log("👍👍", paragraphs);

      if (paragraphs.length >= 3) {
        return [...paragraphs].map((p) => p.textContent);
      }
    })
    .wait();
  console.log(paragraphs); */

  /* 
  let pageTitle = await page.title();
  let contents = await page.content();

  console.log("👍👍", pageTitle);
  console.log("❤❤❤", contents); */

  let element =
    "#cuerpo__nota > div > div.col-deskxl-10.offset-deskxl-1.col-desksm-11 > div > div";

  let article = await page.evaluate((sel) => {
    return document.querySelector(sel).innerText;
  }, element);

  console.log(article);

  await browser.close();
})();
