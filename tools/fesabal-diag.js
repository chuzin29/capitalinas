// Diagnóstico: abre cada widget público de FESABAL, guarda el texto que muestra y las respuestas de datos que recibe.
const { chromium } = require("playwright"); const fs = require("fs");
(async () => {
  const urls = JSON.parse(fs.readFileSync("tools/fesabal-urls.json", "utf8")); fs.mkdirSync("diag", { recursive: true });
  const b = await chromium.launch(); const out = [];
  for (let i = 0; i < urls.length; i++) {
    const pg = await b.newPage(), net = [];
    pg.on("response", async r => { try { const ct = r.headers()["content-type"] || ""; if (/json/.test(ct)) net.push({ url: r.url().slice(0, 300), status: r.status(), body: (await r.text()).slice(0, 60000) }); } catch (e) {} });
    try { await pg.goto(urls[i].url, { waitUntil: "networkidle", timeout: 60000 }); await pg.waitForTimeout(4000); } catch (e) { out.push({ i, err: String(e) }); }
    const text = await pg.evaluate(() => document.body.innerText).catch(() => "");
    fs.writeFileSync(`diag/${i}.json`, JSON.stringify({ cfg: urls[i].cfg, text: text.slice(0, 8000), net }, null, 1));
    out.push({ i, cfg: urls[i].cfg, chars: text.length, calls: net.length }); await pg.close();
  }
  fs.writeFileSync("diag/_resumen.json", JSON.stringify(out, null, 1)); await b.close();
})();
