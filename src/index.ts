import puppeteer from "puppeteer";
import fs from "fs";
import path from "path";

const htmlPath = path.resolve(__dirname, "example.html");

let html: string;
try {
  html = fs.readFileSync(htmlPath, "utf-8");
} catch (err) {
  console.error(`Error reading HTML file at ${htmlPath}:`, err);
  process.exit(1);
}

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  await page.setViewport({ 
    width: 1200, 
    height: 800,
    deviceScaleFactor: 1,
  });

  // Ensure page uses screen media so CSS for screen (e.g. flex layouts)
  // is applied when generating the PDF (print media may alter layout).
  await page.emulateMediaType("screen");

  // Wait for network to be idle so external resources finish loading.
  await page.setContent(html, { waitUntil: "networkidle0" });

  await page.evaluateHandle('document.fonts.ready');

  // Inject CSS fixes to make PDF rendering match screen layout
  // (force flex layouts and prevent image overlap).
  await page.addStyleTag({
    content: `
      /* Preserve colors in print */
      * { -webkit-print-color-adjust: exact; box-sizing: border-box; }
      /* Ensure images scale and don't overlap */
      img { max-width: 100% !important; height: auto !important; display: block !important; }
      /* Force common layout containers to use flex like on screen */
      .two-col, .detailed-energy-block, .battery__container, .dei-left, .dei-right, .col {
        // display: flex !important;
        flex-direction: row !important;
        gap: 24px !important;
      }
    `,
  });

  await page.pdf({
    path: "dashboard.pdf",
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
  });

  console.log('PDF saved to dashboard.pdf');

  // Keep the process alive so the browser doesn't close immediately.
  // Press Enter in the terminal to close the browser and exit.
  console.log('Press Enter to close the browser and exit...');
  process.stdin.resume();
  process.stdin.setEncoding('utf8');
  process.stdin.once('data', async () => {
    await browser.close();
    process.exit(0);
  });
})();
