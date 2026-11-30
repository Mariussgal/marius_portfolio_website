## Deployement info

The website has been deployed at: https://marius-gal.xyz/

## Run yourself

First, run the development server:

```bash
(p)npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Resume

The two PDFs served by the site (`public/cv-marius-gal.pdf` in English, `public/cv-marius-gal-fr.pdf` in French) are generated from `cv/cv-en.html` and `cv/cv-fr.html`. Edit the HTML, then run:

```bash
npm run cv
```

This needs Playwright (`npm i -D playwright && npx playwright install chromium`). Without it, open the HTML file in Chrome and print it to PDF (A4, no margins, background graphics on).

## Learn More

To learn more about this stack, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs)
