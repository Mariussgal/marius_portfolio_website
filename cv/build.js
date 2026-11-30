// Renders cv/cv-en.html and cv/cv-fr.html to the PDFs served by the site.
// Usage: npm run cv
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const targets = [
  { html: 'cv-en.html', pdf: '../public/cv-marius-gal.pdf' },
  { html: 'cv-fr.html', pdf: '../public/cv-marius-gal-fr.pdf' },
];

async function main() {
  let chromium;
  try {
    ({ chromium } = require('playwright'));
  } catch {
    console.error(
      'Playwright is not installed. Either run:\n' +
        '  npm i -D playwright && npx playwright install chromium\n' +
        'or open cv/cv-en.html and cv/cv-fr.html in Chrome and print to PDF\n' +
        '(A4, margins: none, background graphics: on).'
    );
    process.exit(1);
  }

  const browser = await chromium.launch();
  let overflowed = false;

  for (const { html, pdf } of targets) {
    const page = await browser.newPage();
    await page.goto(pathToFileURL(path.join(__dirname, html)).href);
    await page.evaluate(() => document.fonts.ready);

    // The sheet is a fixed A4 box: anything past its bottom edge would be cut.
    const extra = await page.evaluate(() => {
      const sheet = document.querySelector('.page');
      return sheet.scrollHeight - sheet.clientHeight;
    });
    if (extra > 1) {
      overflowed = true;
      console.warn(`${html}: content overflows the page by ${extra}px, shorten it.`);
    }

    const out = path.join(__dirname, pdf);
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    console.log(`${html} -> ${path.relative(process.cwd(), out)}`);
    await page.close();
  }

  await browser.close();
  if (overflowed) process.exit(1);
}

main();
