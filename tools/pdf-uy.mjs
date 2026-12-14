// Uyga vazifa PDF'larini yaratadi: node tools/pdf-uy.mjs [1 2 3 ...]
// Natija: pdf/uy-vazifa-NN.pdf (1-qism: masalalar, oxirida: javoblar kaliti).
// Microsoft Edge yoki Google Chrome'ning headless rejimidan foydalanadi.
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const { STAGES, READY } = await import(pathToFileURL(join(ROOT, "data.js")).href);
const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
];
const browser = BROWSERS.find(existsSync);
if (!browser) throw new Error("Edge yoki Chrome topilmadi");

const nice = a => esc(a).replace(/\*/g, " · ").replace(/\^(-?\d+)/g, "<sup>$1</sup>").replace(/;/g, "; ");
const pad = n => String(n).padStart(2, "0");
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const ALL = STAGES.flatMap(s => s.ls.map(l => ({ ...l, s: s.i, sname: s.name })));
const list = process.argv.slice(2).map(Number);
const todo = (list.length ? list : [...READY]).sort((a, b) => a - b);

mkdirSync(join(ROOT, "pdf"), { recursive: true });
const tmp = join(ROOT, "pdf", ".tmp");
mkdirSync(tmp, { recursive: true });

const css = `
@page{size:A4;margin:16mm 15mm 18mm}
*{box-sizing:border-box}
body{font-family:"Segoe UI",Nunito,Arial,sans-serif;color:#121a33;font-size:12.5pt;line-height:1.45;margin:0}
.head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #1f3fbf;padding-bottom:8px;margin-bottom:10px}
.head .k{font-size:10pt;font-weight:700;color:#1f3fbf;text-transform:uppercase;letter-spacing:1px}
.head h1{font-size:19pt;margin:2px 0 0;line-height:1.15}
.logo{width:44px;height:44px;border-radius:10px;background:#1f3fbf;color:#fff;font-weight:900;font-size:26px;display:grid;place-items:center;flex:none}
.who{display:flex;gap:18px;margin:6px 0 12px;font-size:11pt}
.who span{flex:1;border-bottom:1px solid #9aa4c4;padding-bottom:2px}
.note{background:#eef2fd;border-left:4px solid #2f55e0;padding:7px 10px;font-size:10.5pt;margin-bottom:12px;border-radius:4px}
ol.hw{list-style:none;padding:0;margin:0;counter-reset:q}
ol.hw>li{counter-increment:q;position:relative;padding:6px 0 8px 38px;border-bottom:1px dashed #d7def0;break-inside:avoid}
ol.hw>li::before{content:counter(q);position:absolute;left:0;top:6px;width:26px;height:26px;border-radius:7px;background:#eef2fd;color:#2f55e0;font-weight:800;font-size:11pt;display:grid;place-items:center}
.line{margin-top:6px;border-bottom:1px solid #b8c0da;height:22px;width:60%}
.sec{font-size:13pt;font-weight:800;margin:14px 0 6px;color:#1f3fbf}
.key{break-before:page}
.key h2{font-size:17pt;margin:0 0 4px}
table{border-collapse:collapse;width:100%;font-size:11pt}
td,th{border:1px solid #c9d1ea;padding:5px 7px;vertical-align:top;text-align:left}
th{background:#eef2fd}
td.n{width:34px;text-align:center;font-weight:800;color:#2f55e0}
.foot{margin-top:10px;font-size:9.5pt;color:#4d5878}
svg:not(.katex *){max-width:100%;height:auto;max-height:180px;color:#121a33}
table.tbl{width:auto;margin:6px 0}
.katex{font-size:1.02em}
details{display:block}
`;

for (const n of todo) {
  const meta = ALL[n - 1];
  const L = (await import(pathToFileURL(join(ROOT, "lessons", `L${pad(n)}.js`)).href)).default;
  const hw = L.homework;
  const items = hw.map(h => `<li>${h.q}<div class="line"></div></li>`).join("");
  const key = hw.map((h, i) => `<tr><td class="n">${i + 1}</td><td><b>${nice(h.a[0])}</b>${h.a.length > 1 ? ` <span style="color:#4d5878">(yoki: ${h.a.slice(1).map(nice).join(" | ")})</span>` : ""}${h.hint ? `<div style="color:#4d5878;font-size:10pt;margin-top:2px">Yordam: ${h.hint}</div>` : ""}</td></tr>`).join("");
  const html = `<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>${n}-dars uyga vazifa</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/contrib/auto-render.min.js"></script>
<style>:root{--blue2:#2f55e0;--red:#e0303f;--soft:#eef2fd;--line:#d7def0;--ink:#121a33;--mut:#4d5878;--sky:#2f55e0;--yel:#b8860b;--grn:#0f8a78}${css}</style></head><body>
<div class="head"><div><div class="k">${meta.s + 1}-bosqich · ${n}-dars · Uyga vazifa</div><h1>${esc(L.title)}</h1></div><div class="logo">∑</div></div>
<div class="who"><span>Ism-familiya:</span><span>Sana:</span><span>Natija: ____ / ${hw.length}</span></div>
<div class="note">${hw.length} ta masala va misol, osondan qiyinga. Javobni har bir masala ostidagi chiziqqa yozing. Yechimni daftarda bajaring. ★ belgili masalalar — qiyinroq.</div>
<ol class="hw">${items}</ol>
<section class="key"><div class="head"><div><div class="k">${n}-dars · Faqat o'qituvchi uchun</div><h2>Javoblar kaliti</h2></div><div class="logo">∑</div></div>
<table><tr><th>№</th><th>Javob</th></tr>${key}</table>
<p class="foot">Matematika 6–7-sinf kursi · ${esc(meta.src)}</p></section>
<script>renderMathInElement(document.body,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});document.querySelectorAll('details').forEach(d=>d.open=true);</script>
</body></html>`;
  const src = join(tmp, `uy-${pad(n)}.html`);
  writeFileSync(src, html);
  const out = join(ROOT, "pdf", `uy-vazifa-${pad(n)}.pdf`);
  execFileSync(browser, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--run-all-compositor-stages-before-draw",
    "--virtual-time-budget=15000", `--print-to-pdf=${out}`, pathToFileURL(src).href,
  ], { stdio: "ignore" });
  console.log(`${n}-dars → pdf/uy-vazifa-${pad(n)}.pdf (${hw.length} ta masala)`);
}
if (!process.env.KEEP) rmSync(tmp, { recursive: true, force: true });
