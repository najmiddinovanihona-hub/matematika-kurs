import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, initializeAuth, inMemoryPersistence, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut, onAuthStateChanged, deleteUser,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, collection, onSnapshot,
  arrayUnion, arrayRemove, serverTimestamp, deleteField, query, orderBy, limit,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FIREBASE_CONFIG, ADMIN_NAME, EMAIL_DOMAIN } from "./config.js";
import { STAGES, TOTAL, READY, PASS } from "./data.js?v=14";

const VER = "19";
const $ = id => document.getElementById(id);
const views = ["boot", "login", "student", "admin"];
const show = v => views.forEach(x => ($(x).hidden = x !== v));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().replace(/[ʻʼ‘’`]/g, "'");
const pad = x => String(x).padStart(2, "0");
const fmt = d => d ? `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}` : "—";
const fmtD = d => d ? `${pad(d.getDate())}.${pad(d.getMonth() + 1)}` : "";
const ago = d => {
  if (!d) return "hali kirmagan";
  const m = Math.round((Date.now() - d.getTime()) / 60000);
  if (m < 2) return "hozirgina";
  if (m < 60) return `${m} daqiqa oldin`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} soat oldin`;
  return `${Math.round(h / 24)} kun oldin`;
};
const WD = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
const dur = ms => {
  const m = Math.round(ms / 60000);
  if (m < 1) return "1 daqiqadan kam";
  if (m < 60) return `${m} daqiqa`;
  return `${Math.floor(m / 60)} soat${m % 60 ? " " + (m % 60) + " daqiqa" : ""}`;
};
const ONLINE_MS = 3 * 60000;   // belgi har 60 s da keladi; 3 daqiqa kelmasa — chiqib ketgan
function devName() {
  const ua = navigator.userAgent;
  const type = /iPad|Tablet/i.test(ua) ? "Planshet" : /Mobi|Android|iPhone/i.test(ua) ? "Telefon" : "Kompyuter";
  const os = /Android/i.test(ua) ? "Android" : /iPhone|iPad|iOS/i.test(ua) ? "iOS" : /Windows/i.test(ua) ? "Windows" : /Mac OS/i.test(ua) ? "Mac" : /Linux/i.test(ua) ? "Linux" : "";
  const br = /YaBrowser/i.test(ua) ? "Yandex" : /Edg\//i.test(ua) ? "Edge" : /OPR\//i.test(ua) ? "Opera" : /Firefox/i.test(ua) ? "Firefox" : /Chrome/i.test(ua) ? "Chrome" : /Safari/i.test(ua) ? "Safari" : "";
  return [type, os, br].filter(Boolean).join(" · ");
}
const toDate = t => (t && t.toDate ? t.toDate() : t instanceof Date ? t : null);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SUP = { "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9" };
const normA = s => String(s ?? "").toLowerCase()
  .replace(/[ʻʼ‘’`]/g, "'")
  .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^" + [...m].map(c => SUP[c]).join(""))
  .replace(/\s+/g, "").replace(/,/g, ".").replace(/[·×∙]/g, "*").replace(/[−–]/g, "-")
  .replace(/\.+$/, "");
// ----- Javobni aqlli tekshirish: bir xil qiymatning turli yozilishlari to'g'ri hisoblanadi -----
// 3/4 = 0,75 = 6/8 ; 11/4 = 2 3/4 = 2,75 ; "x = 5" = 5 ; "12 sm" = 12 ; 2^3*5 = 5*2^3 = 2*2*2*5 ; ha = xa ; yo'q = yoq
const YES = new Set(["ha", "xa", "haa", "ha'", "bor", "yes"]);
const NO = new Set(["yoq", "yo'q", "yuq", "yo'k", "yok", "emas", "yo'q'", "no"]);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
function cleanAns(raw) {
  let s = String(raw ?? "").toLowerCase().trim()
    .replace(/[ʻʼ‘’`´]/g, "'")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => "^" + [...m].map(c => SUP[c]).join(""))
    .replace(/[·×∙⋅]/g, "*").replace(/[−–—]/g, "-").replace(/÷/g, ":").replace(/π|\\pi/g, "pi")
    .replace(/^(javob|j)\s*[:\-]\s*/, "")
    .replace(/^[a-z]\s*=\s*/, "")           // x = 5 → 5
    .replace(/[.;!]+$/, "").trim();
  return s;
}
// Oddiy son ko'rinishlari: 12 | -3 | 2,5 | 3/4 | 2 3/4 | 25% | 12 sm (birlik tashlanadi). Natija: [surat, maxraj] yoki null
function numVal(raw) {
  let s = cleanAns(raw).replace(/\s*(sm|cm|mm|dm|km|m|kg|g|t|l|ml|so'm|som|sum|ta|kun|soat|daqiqa|minut|min|sekund|sek|s|h|uzel|yil|oy|marta|qism|qadam|bet|litr|metr|gramm|tonna|°|daraja|gradus|%)(\^?[23])?(\/[a-z']+)?$/i, "").trim();
  s = s.replace(/(\d)\s+(?=\d{3}(\D|$))/g, "$1");  // 1 000 → 1000
  let m;
  if ((m = s.match(/^(-?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/))) { const d = +m[4]; if (!d) return null; return [(m[1] ? -1 : 1) * (+m[2] * d + +m[3]), d]; }
  s = s.replace(/\s+/g, "");
  if ((m = s.match(/^(-?\d+)\/(-?\d+)$/))) { const d = +m[2]; if (!d) return null; return [+m[1], d]; }
  if ((m = s.match(/^(-?)(\d*)[.,](\d+)$/)) && (m[2] || m[3])) { const d = 10 ** m[3].length; return [(m[1] ? -1 : 1) * (+(m[2] || 0) * d + +m[3]), d]; }
  if ((m = s.match(/^-?\d+$/))) return [+s, 1];
  return null;
}
const sameNum = (a, b) => a && b && a[0] * b[1] === b[0] * a[1];
// Ko'paytuvchilar: 2^3*3*5^2 → {2:3,3:1,5:2}
function factors(raw) {
  const s = cleanAns(raw).replace(/\s+/g, "").replace(/(\d)x(?=\d)/g, "$1*");
  if (!/^\d+(\^\d+)?(\*\d+(\^\d+)?)+$|^\d+\^\d+$/.test(s)) return null;
  const f = {};
  for (const t of s.split("*")) { const [b, e = "1"] = t.split("^"); f[b] = (f[b] || 0) + +e; }
  return JSON.stringify(Object.keys(f).sort((a, b) => a - b).map(k => [k, f[k]]));
}
const plain = s => cleanAns(s).replace(/\s+/g, "").replace(/'/g, "").replace(/,/g, ".");
// Nisbat: 3:4 = 6:8 = 1,5:2 (proporsional bo'lsa to'g'ri)
function ratio(raw) {
  const p = cleanAns(raw).replace(/\s+/g, "").split(":");
  if (p.length < 2) return null;
  const v = p.map(numVal);
  return v.every(x => x && x[0] > 0) ? v.map(x => x[0] / x[1]) : null;
}
function oneMatch(given, exp) {
  // Soat vaqti (11:40): nisbat emas — soat va minut aynan mos kelishi kerak (11.40, 11 40 ham)
  const te = TIMEQ && cleanAns(exp).match(/^(\d{1,2}):(\d{2})$/);
  if (te) { const tg = cleanAns(given).match(/^(\d{1,2})\s*[:.\s]\s*(\d{2})$/); return !!tg && +tg[1] === +te[1] && +tg[2] === +te[2]; }
  const re = ratio(exp);
  if (re) { const rg = ratio(given); if (rg && rg.length === re.length && rg.every((x, i) => Math.abs(x * re[0] - re[i] * rg[0]) < 1e-9 * Math.max(1, x * re[0]))) return true; }
  const e = numVal(exp);
  if (e) {
    const g = numVal(given);
    if (sameNum(g, e) || plain(given) === plain(exp)) return true;
    // Yaxlitlangan javob (33,3): aniqroq yozilgan 33,33 yoki 100/3 ham to'g'ri
    const dm = plain(exp).match(/^-?\d+\.(\d+)$/);
    if (dm && g) {
      const d = dm[1].length, gd = (plain(given).match(/\.(\d+)$/) || [, ""])[1].length;
      if ((gd > d || /\//.test(given)) && Math.abs(Math.round(g[0] / g[1] * 10 ** d) - Math.round(e[0] / e[1] * 10 ** d)) === 0) return true;
    }
    const rg = ratio(given);   // 3:8 kasr o'rnida yozilsa ham (3/8)
    return !!rg && rg.length === 2 && Math.abs(rg[0] / rg[1] - e[0] / e[1]) < 1e-9;
  }
  const fe = factors(exp);
  if (fe) return factors(given) === fe;
  const pe = plain(exp), pg = plain(given);
  if (YES.has(pe) || YES.has(cleanAns(exp))) return YES.has(pg) || YES.has(cleanAns(given));
  if (NO.has(pe) || NO.has(cleanAns(exp))) return NO.has(pg) || NO.has(cleanAns(given));
  // Ko'paytma qavsi bo'lsa — 2(x+3), (x+1)(x-2) — qavslar saqlanadi: 2x+3 xato bo'lib qolishi kerak
  const rx = /[a-z0-9)]\(|\)[a-z0-9(]|^-\(/.test(pe) ? /[^a-z0-9:<>=+\-*\/^.()]/g : /[^a-z0-9:<>=+\-*\/^.]/g;
  const nz = t => t.replace(rx, "").replace(/\*(?=\()|(?<=\))\*/g, "");
  return pg === pe || nz(pg) === nz(pe);
}
let TIMEQ = false, ORDQ = false;   // savol soat vaqtini so'rasa (nisbat emas)
function checkAns(given, accepted, q = "") {
  TIMEQ = /soat|vaqt/i.test(q) && !/nisbat/i.test(q);
  ORDQ = /gradus;minut|gradus va minut|tartib/i.test(q);   // javob tartibi muhim bo'lgan savollar
  if (!String(given ?? "").trim()) return false;
  for (const exp of accepted) {
    if (oneMatch(given, exp)) return true;
    if (exp.includes(";")) {          // ro'yxat: ; , yoki bo'shliq bilan ajratilgan bo'lishi mumkin
      const ex = exp.split(";");
      const g = String(given).trim();
      const parts = (g.includes(";") ? g.split(";") : g.split(/[,\s]+/)).map(x => x.trim()).filter(Boolean);
      if (parts.length !== ex.length) continue;
      if (ORDQ) { if (ex.every((x, i) => oneMatch(parts[i], x))) return true; continue; }   // tartib muhim
      const used = new Set();
      const ok = ex.every(x => { const j = parts.findIndex((p, k) => !used.has(k) && oneMatch(p, x)); if (j < 0) return false; used.add(j); return true; });
      if (ok) return true;
    }
  }
  return false;
}
let toastT;
const toast = t => { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (el.hidden = true), 4000); };
const math = el => {
  const go = () => window.renderMathInElement && window.renderMathInElement(el, {
    delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
    throwOnError: false,
  });
  if (window.renderMathInElement) go(); else window.addEventListener("load", go, { once: true });
};

// "Ali Valiyev" → ali.valiyev@example.com ; lotin bo'lmagan ismlar → hex
function toEmail(name) {
  const s = name.trim().toLowerCase().replace(/[ʻʼ‘’'`]/g, "").normalize("NFKD").replace(/[̀-ͯ]/g, "");
  let local = s.replace(/[^a-z0-9]+/g, ".").replace(/^\.+|\.+$/g, "");
  if (!local || /[^\x00-\x7f]/.test(s)) {
    local = "u" + [...new TextEncoder().encode(s)].map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 60);
  }
  return `${local}@${EMAIL_DOMAIN}`;
}
const ADMIN_EMAIL = toEmail(ADMIN_NAME);
// Ism uchun qo'shimcha (zaxira) email — eski hisob qolib ketgan bo'lsa ishlatiladi
const aliasKey = name => toEmail(name).split("@")[0];

const authMsg = e => {
  const c = e?.code || "";
  if (/invalid-credential|wrong-password|user-not-found|invalid-email/.test(c)) return "Ism yoki kod noto'g'ri.";
  if (/too-many-requests/.test(c)) return "Juda ko'p urinish. Bir necha daqiqadan keyin qayta urining.";
  if (/network/.test(c)) return "Internet aloqasi yo'q.";
  if (/email-already-in-use/.test(c)) return "Bu ismli o'quvchi allaqachon bor.";
  if (/weak-password/.test(c)) return "Kod kamida 6 belgidan iborat bo'lsin.";
  if (/operation-not-allowed/.test(c)) return "Firebase'da Email/Password kirish usuli yoqilmagan.";
  if (/permission-denied/.test(c)) return "Ruxsat yo'q (firestore.rules ni tekshiring).";
  return "Xatolik: " + (c || e?.message || "noma'lum");
};

// ---------- Darslar, qulflar ----------
const ALL = STAGES.flatMap(s => s.ls.map(l => ({ ...l, s: s.i })));
const LES = n => ALL[n - 1];
const firstOf = s => STAGES[s].ls[0].n;
const lastOf = s => STAGES[s].ls[STAGES[s].ls.length - 1].n;
const stageReady = s => STAGES[s].ls.every(l => READY.has(l.n));
const emptyU = () => ({ done: new Set(), at: {}, tests: {}, stage: {}, hw: {}, steps: {} });
const HW_PASS = 70; // testni ochish uchun uyga vazifadan kerakli foiz
const LC = {};
const NC = {};
const getNotes = n => (NC[n] ??= import(`./lessons/D${pad(n)}.js?v=${VER}`).then(m => m.default).catch(e => { delete NC[n]; throw e; }));
const getLesson = n => (LC[n] ??= import(`./lessons/L${pad(n)}.js?v=${VER}`).then(m => m.default));

const LOCK = `<svg class="lock" viewBox="0 0 24 24" aria-label="Yopiq"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`;

function makeAccess(U, admin) {
  const stagePassed = s => (U.stage[s]?.best ?? 0) >= PASS;
  const lessonOpen = n => {
    if (admin) return true;
    if (n === 1) return true;
    if (!U.done.has(n - 1)) return false;
    const l = LES(n);
    return firstOf(l.s) === n ? stagePassed(l.s - 1) : true;
  };
  const stageOpen = s => admin || STAGES[s].ls.every(l => U.done.has(l.n));
  const status = n => !READY.has(n) ? "soon" : U.done.has(n) ? "done" : lessonOpen(n) ? "open" : "lock";
  const next = () => {
    for (const s of STAGES) {
      for (const l of s.ls) if (!U.done.has(l.n)) return READY.has(l.n) && lessonOpen(l.n) ? `dars-${l.n}` : null;
      if (!stagePassed(s.i)) return stageReady(s.i) ? `bosqich-${s.i + 1}-test` : null;
    }
    return null;
  };
  return { stagePassed, lessonOpen, stageOpen, status, next };
}

// ---------- Dars rejasi ro'yxati ----------
// ctx: {U, admin, q, cls, onlyLeft, open:Set, pfx, mode:'link'|'check'}
function planHTML(ctx) {
  const U = ctx.U, A = makeAccess(U, ctx.admin);
  let html = "";
  for (const s of STAGES) {
    const ls = s.ls.filter(l =>
      (ctx.cls === "all" || l.lvl === ctx.cls) &&
      (!ctx.q || norm(l.t).includes(ctx.q) || norm(s.name).includes(ctx.q)) &&
      (!ctx.onlyLeft || !U.done.has(l.n)));
    if (!ls.length) continue;
    const dc = s.ls.filter(l => U.done.has(l.n)).length;
    const a = s.ls[0].n, b = s.ls[s.ls.length - 1].n;
    const hi = t => {
      const e = esc(t); if (!ctx.q) return e;
      const i = norm(t).indexOf(ctx.q); if (i < 0) return e;
      return esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + ctx.q.length)) + "</mark>" + esc(t.slice(i + ctx.q.length));
    };
    const rows = ls.map(l => {
      const d = U.done.has(l.n), at = U.at[l.n], t = U.tests[l.n], h = U.hw[l.n];
      const info = `${ctx.mode === "check" ? esc(l.src) : ""}<span class="tag">${l.lvl}</span>${t ? `<span class="tag sc">Test: ${t.best}%</span>` : ""}${h && ctx.mode === "check" ? `<span class="tag">Uy: ${h.score}/${h.total}</span>` : ""}${d && at ? `<span class="when" title="${fmt(at)}">✓ ${fmtD(at)}</span>` : ""}`;
      const body = `<span class="n">${l.n}</span><div><span class="t">${hi(l.t)}</span><span class="s">${info}</span></div>`;
      if (ctx.mode === "check") {
        return `<li class="${d ? "done" : ""}"><div class="lrow">${body}<label title="O'tildi"><input type="checkbox" data-n="${l.n}" ${d ? "checked" : ""} aria-label="${l.n}-dars o'tildi"></label></div></li>`;
      }
      const st = A.status(l.n);
      const right = { done: `<span class="badge ok">✓${t ? " " + t.best + "%" : ""}</span>`, open: `<span class="badge go">${t ? "Davom etish" : "Boshlash"} →</span>`, lock: LOCK, soon: `<span class="badge">Tez orada</span>` }[st];
      return st === "done" || st === "open"
        ? `<li class="${st}"><a class="lrow" href="#dars-${l.n}">${body}${right}</a></li>`
        : `<li class="${st}"><div class="lrow">${body}${right}</div></li>`;
    }).join("");
    const sp = U.stage[s.i], ready = stageReady(s.i), sopen = ready && A.stageOpen(s.i);
    const sright = sp ? `<span class="badge ${sp.best >= PASS ? "ok" : "bad"}">${sp.best >= PASS ? "✓ " : ""}${sp.best}%</span>`
      : ctx.mode === "check" ? "" : sopen ? `<span class="badge go">Boshlash →</span>` : ready ? LOCK : `<span class="badge">Tez orada</span>`;
    const sbody = `<span class="n">✓</span><div><span class="t">Bosqich testi</span><span class="s">Shu bosqichdagi barcha dars testlari qaytadan · o'tish uchun ${PASS}%</span></div>${sright}`;
    const srow = ctx.mode === "link" && sopen ? `<a class="lrow" href="#bosqich-${s.i + 1}-test">${sbody}</a>` : `<div class="lrow">${sbody}</div>`;
    html += `<details class="stage${s.i >= 10 ? " hardst" : ""}" data-s="${s.i}" id="${ctx.pfx}${s.i}" ${ctx.open.has(s.i) || ctx.q ? "open" : ""}>
<summary><div class="num">${s.i + 1}</div><div><h3>${hi(s.name)}</h3><div class="meta">${a === b ? a : a + "–" + b}-darslar · ${s.ls.length} ta dars</div></div><div class="cnt${dc === s.ls.length ? " full" : ""}"><span class="cv">${dc}/${s.ls.length}</span><span class="arr">▾</span></div></summary>
<ol>${rows}<li class="test">${srow}</li></ol></details>`;
  }
  return html || `<div class="empty">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</div>`;
}
const stageDone = (done, s) => s.ls.filter(l => done.has(l.n)).length;
const curStage = done => { const s = STAGES.find(s => stageDone(done, s) < s.ls.length); return s ? s.i : STAGES.length - 1; };

const readUser = snap => {
  const v = snap.data({ serverTimestamps: "estimate" }) || {};
  const at = {};
  for (const [k, t] of Object.entries(v.doneAt || {})) at[k] = toDate(t);
  const fix = o => Object.fromEntries(Object.entries(o || {}).map(([k, x]) => [k, { ...x, at: toDate(x?.at) }]));
  return {
    id: snap.id, name: v.name || "", done: new Set(v.done || []), at,
    tests: fix(v.tests), stage: fix(v.stage), hw: fix(v.hw), steps: v.steps || {},
    lastSeen: toDate(v.lastSeen), createdAt: toDate(v.createdAt), off: v.off === true,
  };
};
const toggleData = (n, on, withSeen) => {
  const d = { done: on ? arrayUnion(n) : arrayRemove(n), [`doneAt.${n}`]: on ? serverTimestamp() : deleteField() };
  if (withSeen) d.lastSeen = serverTimestamp();
  return d;
};

// ---------- Ishga tushirish ----------

if (!FIREBASE_CONFIG.apiKey) {
  show("login");
  $("nocfg").hidden = false;
  $("lbtn").disabled = true;
} else {
  start();
}

function start() {
  const app = initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(app);
  const db = initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
  let unsubs = [];
  const stopAll = () => { unsubs.forEach(u => u()); unsubs = []; };

  // ----- Kirish -----
  $("lf").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("lname").value.trim(), code = $("lcode").value;
    $("lerr").textContent = "";
    if (!name || !code) { $("lerr").textContent = "Ism va kodni kiriting."; return; }
    $("lbtn").disabled = true; $("lbtn").textContent = "Kirilmoqda…";
    try {
      try { await signInWithEmailAndPassword(auth, toEmail(name), code); }
      catch (err) {
        if (!/invalid-credential|wrong-password|user-not-found/.test(err?.code || "")) throw err;
        const a = await getDoc(doc(db, "alias", aliasKey(name))).catch(() => null);
        if (!a?.exists()) throw err;
        await signInWithEmailAndPassword(auth, a.data().email, code);
      }
      $("lcode").value = "";
    }
    catch (err) { $("lerr").textContent = authMsg(err); }
    finally { $("lbtn").disabled = false; $("lbtn").textContent = "Kirish"; }
  });
  document.querySelectorAll("[data-out]").forEach(b => b.addEventListener("click", async () => {
    if (S.uid && !S.admin && auth.currentUser) await Promise.race([updateDoc(userRef(), { lastSeen: serverTimestamp(), off: true }).catch(() => {}), new Promise(r => setTimeout(r, 1500))]);
    stopAll(); signOut(auth); history.replaceState(null, "", location.pathname);
  }));

  onAuthStateChanged(auth, user => {
    stopAll();
    if (!user) { show("login"); return; }
    if (user.email === ADMIN_EMAIL) startAdmin(); else startStudent(user);
  });

  // =========================================================
  //  O'QUVCHI (va admin "kurs sahifasi" rejimi)
  // =========================================================
  const S = { U: emptyU(), admin: false, q: "", cls: "all", onlyLeft: false, open: new Set([0]), pfx: "st", first: true, uid: null };
  const acc = () => makeAccess(S.U, S.admin);
  const userRef = () => doc(db, "users", S.uid);
  const plan = $("plan"), stairs = $("stairs");

  stairs.insertAdjacentHTML("beforeend", STAGES.map(s =>
    `<button class="${s.i >= 10 ? "hard" : ""}" style="height:${18 + s.i * 82 / 13}%" data-go="${s.i}" aria-label="${s.i + 1}-bosqich: ${esc(s.name)}" title="${s.i + 1}-bosqich: ${esc(s.name)}"><i></i><span>${s.i + 1}</span></button>`).join(""));
  const goStage = i => {
    S.open.add(i);
    let d = $("st" + i);
    if (!d) { S.q = ""; $("q").value = ""; S.onlyLeft = false; $("left").checked = false; renderS(); d = $("st" + i); }
    if (d) { d.open = true; d.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }
  };
  stairs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) goStage(+b.dataset.go); });
  $("hgo").addEventListener("click", e => {
    e.preventDefault();
    const nx = acc().next();
    if (nx && !S.admin) setHash(nx); else goStage(S.admin ? 0 : curStage(S.U.done));
  });

  function heroS() {
    const c = S.U.done.size;
    $("dn").textContent = c; $("bi").style.width = (c / TOTAL * 100) + "%";
    $("hdone").textContent = c; $("hpct").textContent = Math.round(c / TOTAL * 100) + "%";
    $("hstage").textContent = curStage(S.U.done) + 1;
    $("hgo").textContent = S.admin ? "Dars rejasini ko'rish" : c ? "Davom ettirish" : "Boshlash";
    $("hnums").hidden = S.admin;
    $("prog").hidden = S.admin;
    $("toAdmin").hidden = !S.admin;
    stairs.querySelectorAll("button").forEach(b => {
      const s = STAGES[+b.dataset.go], f = stageDone(S.U.done, s) / s.ls.length;
      b.querySelector("i").style.height = (f * 100) + "%";
    });
  }
  function renderS() { plan.innerHTML = planHTML({ ...S, mode: "link" }); heroS(); }
  plan.addEventListener("toggle", e => {
    const d = e.target; if (d.tagName !== "DETAILS" || S.q) return;
    d.open ? S.open.add(+d.dataset.s) : S.open.delete(+d.dataset.s);
  }, true);
  let tm;
  $("q").addEventListener("input", e => { clearTimeout(tm); tm = setTimeout(() => { S.q = norm(e.target.value.trim()); renderS(); }, 120); });
  $("cls").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    S.cls = b.dataset.c; for (const x of e.currentTarget.children) x.classList.toggle("on", x === b); renderS();
  });
  $("left").addEventListener("change", e => { S.onlyLeft = e.target.checked; renderS(); });

  const links = [...document.querySelectorAll("#student nav a")];
  const navObs = new IntersectionObserver(es => {
    for (const en of es) if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
  }, { rootMargin: "-40% 0px -55% 0px" });
  ["bosh", "dars-rejasi"].forEach(id => navObs.observe($(id)));

  // ----- Marshrut (#dars-3, #bosqich-1-test, #dars-rejasi) -----
  const setHash = h => { if (location.hash === "#" + h) route(); else location.hash = h; };
  const showSub = w => { $("home").hidden = w !== "home"; $("lesson").hidden = w !== "lesson"; };
  function route() {
    if ($("student").hidden) return;
    const h = decodeURIComponent(location.hash.slice(1));
    let m;
    if ((m = h.match(/^dars-(\d+)$/))) return openLesson(+m[1]);
    if ((m = h.match(/^bosqich-(\d+)-test$/))) return openStage(+m[1] - 1);
    CUR = null;
    showSub("home"); renderS();
    const el = h && $(h);
    if (el) el.scrollIntoView(); else if (!h) scrollTo(0, 0);
  }
  addEventListener("hashchange", route);

  // ----- Dars sahifasi -----
  let CUR = null; // {kind:'l', n, L, tab} | {kind:'s', s}
  const TABS = ["nazariya", "sinf", "uy", "test"];
  // Dars ichidagi tartib: nazariya → sinf ishi → uyga vazifa (kamida HW_PASS%) → test (90%) → keyingi dars
  const hwPct = n => { const h = S.U.hw[n]; return h?.total ? Math.round(100 * h.score / h.total) : 0; };
  const stepsDone = n => +(S.U.steps?.[n] || 0);
  function tabOpen(n, t) {
    if (S.admin || S.U.done.has(n) || t === "nazariya") return true;
    if (t === "sinf") return stepsDone(n) >= 1;
    if (t === "uy") return stepsDone(n) >= 2;
    return stepsDone(n) >= 2 && hwPct(n) >= HW_PASS;
  }
  const lockMsg = () => !CUR ? "" : stepsDone(CUR.n) < 1 ? "Avval nazariyani oxirigacha o'qing va pastdagi tugmani bosing."
    : stepsDone(CUR.n) < 2 ? "Avval sinf ishini bajaring va pastdagi tugmani bosing."
    : `Test uyga vazifadan kamida ${HW_PASS}% to'g'ri javob olgandan keyin ochiladi.`;
  const firstOpenTab = n => S.admin || S.U.done.has(n) ? "nazariya" : [...TABS].reverse().find(t => tabOpen(n, t)) || "nazariya";
  function goTab(t) {
    if (!tabOpen(CUR.n, t)) { toast(lockMsg(t)); return; }
    CUR.tab = t; renderTab();
    $("ltabs").scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
  }
  function markStep(n, k) {
    if (S.admin || stepsDone(n) >= k) return;
    S.U.steps = { ...S.U.steps, [n]: k };
    try { updateDoc(userRef(), { [`steps.${n}`]: k, lastSeen: serverTimestamp() }).catch(err => toast(navigator.onLine ? authMsg(err) : "Internet yo'q — keyin saqlanadi.")); } catch { /* saqlanmasa ham davom etamiz */ }
  }
  $("ltabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b || !CUR || CUR.kind !== "l") return;
    goTab(b.dataset.t);
  });
  const lbody = $("lbody");
  const nextBtn = (t, label) => `<div class="next"><button class="btn" data-goto="${t}">${label}</button></div>`;
  lbody.addEventListener("click", e => {
    const g = e.target.closest("[data-goto]");
    if (!g || CUR?.kind !== "l") return;
    if (g.dataset.step) markStep(CUR.n, +g.dataset.step);
    goTab(g.dataset.goto);
  });

  // ----- Daftarga ko'chirish -----
  const nb = $("nb");
  $("nbBtn").addEventListener("click", async () => {
    if (CUR?.kind !== "l") return;
    const { n, L } = CUR;
    $("nbBody").innerHTML = `<p class="hint">Yuklanmoqda…</p>`;
    nb.showModal();
    try {
      const D = await getNotes(n);
      $("nbBody").innerHTML = `<div class="nbtop"><span>Sana: ______________</span><span>${n}-dars</span></div><h3 class="nbtitle">Mavzu: ${esc(L.title)}</h3>${D.notes}`;
      math($("nbBody"));
    } catch { $("nbBody").innerHTML = `<p>Bu dars uchun daftar sahifasi hali tayyorlanmagan.</p>`; }
  });
  $("nbClose").addEventListener("click", () => nb.close());
  nb.addEventListener("click", e => { if (e.target === nb) nb.close(); });
  $("nbPrint").addEventListener("click", () => {
    const w = open("", "_blank");
    if (!w) { toast("Brauzer yangi oynani to'sib qo'ydi."); return; }
    w.document.write(`<!doctype html><html lang="uz"><head><meta charset="utf-8"><title>${esc($("nbT").textContent)}</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.9/katex.min.css">
<link rel="stylesheet" href="${location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "")}style.css?v=${VER}">
</head><body class="nbprint"><div class="nbpage">${$("nbBody").innerHTML}</div><script>addEventListener("load",()=>setTimeout(()=>print(),400))<\/script></body></html>`);
    w.document.close();
  });

  async function openLesson(n) {
    const l = LES(n);
    if (!l) return setHash("dars-rejasi");
    if (!READY.has(n)) { toast("Bu dars tez orada qo'shiladi."); return setHash("dars-rejasi"); }
    if (!acc().lessonOpen(n)) { toast("Bu dars hali yopiq. Avval oldingi darsning testidan 90% oling."); return setHash("dars-rejasi"); }
    showSub("lesson");
    $("lmeta").textContent = `${l.s + 1}-bosqich · ${n}-dars · ${l.lvl} daraja`;
    $("ltitle").textContent = l.t; $("lgoals").innerHTML = ""; $("ltabs").hidden = false; $("lact").hidden = false; $("slBtn").href = `slides/S${pad(n)}.html`;
    lbody.innerHTML = `<div class="tintro"><div class="spin"></div>Dars yuklanmoqda…</div>`;
    $("lnav").innerHTML = "";
    if (!(CUR?.kind === "l" && CUR.n === n)) scrollTo(0, 0);
    let L;
    try { L = await getLesson(n); } catch (err) { lbody.innerHTML = `<div class="tintro"><p class="err">Darsni yuklab bo'lmadi. Internetni tekshirib, sahifani yangilang.</p></div>`; delete LC[n]; return; }
    if (location.hash !== `#dars-${n}`) return;
    const keepTab = CUR?.kind === "l" && CUR.n === n && tabOpen(n, CUR.tab) ? CUR.tab : firstOpenTab(n);
    CUR = { kind: "l", n, L, tab: keepTab };
    $("ltitle").textContent = L.title;
    $("lgoals").innerHTML = (L.goals || []).map(g => `<li>${esc(g)}</li>`).join("");
    math($("lgoals"));
    renderTab(); lessonNav();
  }

  function lessonNav() {
    const A = acc(), n = CUR.n, l = LES(n);
    const prev = n > 1 && READY.has(n - 1) ? `<a class="btn ghost" href="#dars-${n - 1}">← ${n - 1}-dars</a>` : `<span></span>`;
    let next;
    if (lastOf(l.s) === n) {
      next = stageReady(l.s) && A.stageOpen(l.s) ? `<a class="btn" href="#bosqich-${l.s + 1}-test">Bosqich testi →</a>` : `<span class="btn dis" title="Avval shu darsning testidan o'ting">Bosqich testi (yopiq)</span>`;
    } else {
      next = READY.has(n + 1) && A.lessonOpen(n + 1) ? `<a class="btn" href="#dars-${n + 1}">${n + 1}-dars →</a>` : `<span class="btn dis" title="Testdan ${PASS}% olgach ochiladi">${n + 1}-dars (yopiq)</span>`;
    }
    $("lnav").innerHTML = prev + next;
  }

  // Katta matnni bo'lib-bo'lib chiqarish: telefonda sahifa qotib qolmasligi uchun
  let chunkJob = 0;
  function appendChunks(target, parts) {
    const job = ++chunkJob;
    const step = () => {
      if (job !== chunkJob || !parts.length || !target.isConnected) return;
      const tmp = document.createElement("div");
      tmp.innerHTML = parts.shift();
      math(tmp);
      target.append(...tmp.childNodes);
      (window.requestIdleCallback ? requestIdleCallback(step, { timeout: 120 }) : setTimeout(step, 16));
    };
    setTimeout(step, 30);
  }
  function renderTabsState() {
    const { n, tab } = CUR;
    $("ltabs").querySelectorAll("button").forEach(b => { const op = tabOpen(n, b.dataset.t); b.classList.toggle("on", b.dataset.t === tab); b.classList.toggle("lock", !op); b.setAttribute("aria-disabled", !op); b.title = op ? "" : lockMsg(b.dataset.t); });
  }
  function renderTab() {
    const { L, n, tab } = CUR;
    chunkJob++;
    $("ltabs").querySelectorAll("button").forEach(b => { const on = b.dataset.t === tab, op = tabOpen(n, b.dataset.t); b.classList.toggle("on", on); b.classList.toggle("lock", !op); b.setAttribute("aria-selected", on); b.setAttribute("aria-disabled", !op); b.title = op ? "" : lockMsg(b.dataset.t); });
    if (tab === "nazariya") {
      const parts = L.theory.split(/(?=<h3[\s>])/);
      lbody.innerHTML = `<article class="theory">${parts.shift() + (parts.length ? parts.shift() : "")}</article>
<div class="next done-step"><p>Nazariyani diqqat bilan o'qib chiqdingizmi? Endi sinf ishiga o'ting.</p><button class="btn" data-goto="sinf" data-step="1">✓ O'qib chiqdim — Sinf ishiga o'tish →</button></div>`;
      math(lbody);
      appendChunks(lbody.querySelector(".theory"), parts);
      return;
    } else if (tab === "sinf") {
      lbody.innerHTML = `<div class="sec-h"><div><h2>Sinf ishi</h2><p>Avval o'zingiz yeching, keyin "Yechimni ko'rish" bilan solishtiring.</p></div></div>
${L.classwork.map((c, i) => `<div class="cw"><span class="qn">${i + 1}</span><div><div>${c.q}</div><details><summary>Yechimni ko'rish</summary><div class="sol">${c.steps}<p class="ans"><b>Javob:</b> ${c.a}</p></div></details></div></div>`).join("")}
<div class="next done-step"><p>Barcha topshiriqlarni daftaringizda yechib, yechimlar bilan solishtirdingizmi?</p><button class="btn" data-goto="uy" data-step="2">✓ Sinf ishini bajardim — Uyga vazifaga o'tish →</button></div>`;
    } else if (tab === "uy") {
      renderHW();
    } else {
      renderTestIntro();
    }
    math(lbody);
  }

  // ----- Uyga vazifa -----
  function renderHW() {
    const { L, n } = CUR;
    const saved = S.U.hw[n] || {};
    const sa = saved.a || {};
    lbody.innerHTML = `<div class="sec-h"><div><h2>Uyga vazifa</h2><p>${L.homework.length} ta masala va misol, osondan qiyinga. Avval daftaringizda ishlang, keyin javobni yozib <b>"Tekshirish"</b>ni bosing. Kasrni 3/4, o'nli kasrni 0,75 ko'rinishida yozish mumkin.</p></div></div>
<div class="hwgrid">${L.homework.map((h, i) => `<div class="hw" data-i="${i}"><span class="qn">${i + 1}</span><div class="hq">${h.q}</div>
<div class="hin"><input id="hw-${n}-${i}" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" aria-label="${i + 1}-masala javobi" placeholder="Javob" value="${esc(sa[i] ?? "")}"><button class="btn ghost hck" type="button" data-i="${i}">Tekshirish</button></div><p class="mk" aria-live="polite"></p>
${h.hint ? `<details class="hint"><summary>Yordam</summary><div>${h.hint}</div></details>` : ""}</div>`).join("")}</div>
<div class="hwbar"><span id="hwres">${saved.total ? `Oxirgi tekshiruv: <b>${saved.score}/${saved.total}</b> to'g'ri` : "Hali tekshirilmagan"}</span><button class="btn" id="hwcheck">Hammasini tekshirish</button></div>
<div class="next" id="hwnext">${hwNextHTML(n)}</div>`;
    if (saved.total) markHW(false);
    $("hwcheck").addEventListener("click", () => markHW(true));
    const grid = lbody.querySelector(".hwgrid");
    grid.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); markHW(true, +e.target.closest(".hw").dataset.i); } });
    grid.addEventListener("click", e => { const b = e.target.closest(".hck"); if (b) markHW(true, +b.dataset.i); });
    grid.addEventListener("input", e => { const c = e.target.closest(".hw"); if (c) { c.classList.remove("ok", "bad"); c.querySelector(".mk").textContent = ""; } });
  }
  function hwNextHTML(n) {
    if (tabOpen(n, "test")) return `<button class="btn" data-goto="test">Testga o'tish →</button>`;
    const need = Math.ceil(CUR.L.homework.length * HW_PASS / 100);
    return `<p class="hint">🔒 Test ochilishi uchun kamida <b>${need} ta</b> masala (${HW_PASS}%) to'g'ri yechilishi kerak. Hozir: <b>${S.U.hw[n]?.score || 0}</b>. Javoblarni tekshirgach natija saqlanadi.</p>`;
  }
  function markHW(save, only) {
    const { L, n } = CUR;
    let ok = 0, filled = 0; const answers = {};
    L.homework.forEach((h, i) => {
      const card = lbody.querySelector(`.hw[data-i="${i}"]`), v = $(`hw-${n}-${i}`).value;
      const show = only === undefined || only === i;
      if (show) { card.classList.remove("ok", "bad"); card.querySelector(".mk").textContent = ""; }
      if (!v.trim()) { if (show && only === i) card.querySelector(".mk").textContent = "Avval javobni yozing."; return; }
      filled++; answers[i] = v.trim();
      const right = checkAns(v, h.a, h.q);
      if (right) ok++;
      if (!show) return;
      card.classList.add(right ? "ok" : "bad");
      card.querySelector(".mk").textContent = right ? "✓ To'g'ri!" : "✗ Xato. Daftaringizda qaytadan ishlab ko'ring.";
    });
    const total = L.homework.length;
    $("hwres").innerHTML = `Natija: <b>${ok}/${total}</b> to'g'ri${filled < total ? ` · ${total - filled} ta bo'sh` : ""}`;
    if (!save) return;
    if (S.admin) { if (only === undefined) toast("Admin rejimi: natija saqlanmaydi."); return; }
    const wasOpen = tabOpen(n, "test");
    S.U.hw[n] = { a: answers, score: ok, total, at: new Date() };
    if ($("hwnext")) $("hwnext").innerHTML = hwNextHTML(n);
    if (!wasOpen && tabOpen(n, "test")) { renderTabsState(); toast(`Ajoyib! ${ok}/${total} to'g'ri — endi test ochildi.`); }
    updateDoc(userRef(), { [`hw.${n}`]: { a: answers, score: ok, total, at: serverTimestamp() }, lastSeen: serverTimestamp() })
      .then(() => { if (only === undefined) toast(`Saqlandi: ${ok}/${total} to'g'ri.`); })
      .catch(err => toast(navigator.onLine ? authMsg(err) : "Internet yo'q — keyin saqlanadi."));
  }

  // ----- Test -----
  function renderTestIntro() {
    const { L, n } = CUR;
    const t = S.U.tests[n];
    lbody.innerHTML = `<div class="tintro"><h2>${n}-dars testi</h2>
<p>${L.test.length} ta savol. Keyingi dars ochilishi uchun kamida <b>${PASS}%</b> to'g'ri javob kerak.</p>
${t ? `<div class="big ${t.best >= PASS ? "" : "r"}">${t.best}%</div><p>Eng yaxshi natija · urinishlar: ${t.tries}</p>` : ""}
<div class="row"><button class="btn" id="tstart">${t ? "Qayta topshirish" : "Testni boshlash"}</button><button class="btn ghost" data-goto="nazariya">Nazariyani takrorlash</button></div>
${S.admin ? `<p class="hint">Admin rejimi: natija saqlanmaydi.</p>` : ""}</div>`;
    $("tstart").addEventListener("click", () => runTest(L.test, {
      save: score => saveTest(n, score),
      after: passed => passed ? afterLessonPass(n) : "",
      retry: renderTestIntro,
    }));
  }
  function afterLessonPass(n) {
    const l = LES(n);
    if (lastOf(l.s) === n) return `<a class="btn" href="#bosqich-${l.s + 1}-test">Bosqich testiga o'tish →</a>`;
    return READY.has(n + 1) ? `<a class="btn" href="#dars-${n + 1}">${n + 1}-darsga o'tish →</a>` : `<a class="btn" href="#dars-rejasi">Dars rejasiga</a>`;
  }
  function saveTest(n, score) {
    if (S.admin) return Promise.resolve();
    const prev = S.U.tests[n] || {};
    const rec = { best: Math.max(prev.best || 0, score), last: score, tries: (prev.tries || 0) + 1 };
    const d = { [`tests.${n}`]: { ...rec, at: serverTimestamp() }, lastSeen: serverTimestamp() };
    S.U.tests[n] = { ...rec, at: new Date() };
    if (score >= PASS && !S.U.done.has(n)) {
      d.done = arrayUnion(n); d[`doneAt.${n}`] = serverTimestamp();
      S.U.done.add(n); S.U.at[n] = new Date();
    }
    return updateDoc(userRef(), d);
  }

  // Umumiy test dvigateli
  function runTest(questions, { save, after, retry }) {
    const items = shuffle(questions).map(x => ({ ...x, order: shuffle(x.o.map((_, k) => k)) }));
    lbody.innerHTML = `<form class="test" id="tf" novalidate>${items.map((x, i) => `<fieldset class="tq" data-i="${i}"><legend><div class="qhead"><span class="qn">${i + 1}</span><div>${x.q}</div></div></legend>
${x.order.map(k => `<label class="opt" data-k="${k}"><input type="radio" name="q${i}" value="${k}"><span>${x.o[k]}</span></label>`).join("")}
<div class="ex" hidden></div></fieldset>`).join("")}
<div class="tbar"><span id="tcount">0/${items.length} javob berildi</span><button class="btn" type="submit">Yakunlash</button></div></form>`;
    math(lbody);
    lbody.scrollIntoView({ behavior: "auto", block: "start" });
    const form = $("tf");
    const answered = () => items.filter((_, i) => form.querySelector(`input[name="q${i}"]:checked`)).length;
    form.addEventListener("change", () => { $("tcount").textContent = `${answered()}/${items.length} javob berildi`; });
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const missing = items.findIndex((_, i) => !form.querySelector(`input[name="q${i}"]:checked`));
      if (missing >= 0) {
        toast("Avval barcha savollarga javob bering.");
        form.querySelector(`.tq[data-i="${missing}"]`).scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
        return;
      }
      let ok = 0;
      items.forEach((x, i) => {
        const fs = form.querySelector(`.tq[data-i="${i}"]`);
        const ch = +form.querySelector(`input[name="q${i}"]:checked`).value;
        if (ch === x.c) ok++; else fs.classList.add("wrong");
        fs.querySelector(`.opt[data-k="${x.c}"]`).classList.add("ok");
        if (ch !== x.c) fs.querySelector(`.opt[data-k="${ch}"]`).classList.add("no");
        fs.querySelectorAll("input").forEach(inp => (inp.disabled = true));
        if (x.e) { const ex = fs.querySelector(".ex"); ex.innerHTML = `<b>Izoh:</b> ${x.e}`; ex.hidden = false; }
      });
      const score = Math.round(ok / items.length * 100), passed = score >= PASS;
      form.querySelector(".tbar").remove();
      const res = document.createElement("div");
      res.className = "tintro"; res.style.marginBottom = "16px";
      res.innerHTML = `<h2>${passed ? "Tabriklaymiz! Testdan o'tdingiz" : "Bu safar yetmadi"}</h2>
<div class="big ${passed ? "" : "r"}">${score}%</div><p>${ok} / ${items.length} to'g'ri javob · o'tish chegarasi ${PASS}%</p>
<p id="tsave">${S.admin ? "Admin rejimi: natija saqlanmaydi." : "Saqlanmoqda…"}</p>
<div class="row">${passed ? after(true) : ""}<button class="btn ${passed ? "ghost" : ""}" type="button" id="tretry">${passed ? "Yana bir bor topshirish" : "Qayta topshirish"}</button>${CUR?.kind === "l" ? `<button class="btn ghost" type="button" data-goto="nazariya">Nazariyaga qaytish</button>` : ""}</div>
${passed ? "" : `<p class="hint">Xato qilingan savollar qizil bilan belgilandi, pastda izohlarini o'qing.</p>`}`;
      lbody.prepend(res); math(res);
      res.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "start" });
      $("tretry").addEventListener("click", retry);
      if (!S.admin) {
        try { await save(score); $("tsave") && ($("tsave").textContent = "Natija saqlandi ✓"); }
        catch (err) { $("tsave") && ($("tsave").textContent = navigator.onLine ? authMsg(err) : "Internet yo'q — natija ulanish tiklanganda saqlanadi."); }
        if (CUR?.kind === "l") lessonNav();
      }
    });
  }

  // ----- Bosqich testi -----
  async function openStage(s) {
    const st = STAGES[s];
    if (!st) return setHash("dars-rejasi");
    if (!stageReady(s)) { toast("Bu bosqich darslari tez orada qo'shiladi."); return setHash("dars-rejasi"); }
    if (!acc().stageOpen(s)) { toast("Bosqich testi shu bosqichdagi barcha darslardan o'tgandan keyin ochiladi."); return setHash("dars-rejasi"); }
    showSub("lesson"); scrollTo(0, 0);
    $("lmeta").textContent = `${s + 1}-bosqich · ${st.ls[0].n}–${st.ls[st.ls.length - 1].n}-darslar`;
    $("ltitle").textContent = `Bosqich testi: ${st.name}`;
    $("lgoals").innerHTML = ""; $("ltabs").hidden = true; $("lact").hidden = true; $("lnav").innerHTML = "";
    lbody.innerHTML = `<div class="tintro"><div class="spin"></div>Savollar yuklanmoqda…</div>`;
    let Ls;
    try { Ls = await Promise.all(st.ls.map(l => getLesson(l.n))); } catch { lbody.innerHTML = `<div class="tintro"><p class="err">Yuklab bo'lmadi. Sahifani yangilang.</p></div>`; return; }
    CUR = { kind: "s", s };
    const qs = Ls.flatMap(L => L.test);
    const intro = () => {
      const r = S.U.stage[s];
      lbody.innerHTML = `<div class="tintro"><h2>${s + 1}-bosqich testi</h2>
<p>Shu bosqichdagi ${st.ls.length} ta darsning barcha testlari qaytadan: jami <b>${qs.length} ta savol</b>. Keyingi bosqich ochilishi uchun kamida <b>${PASS}%</b> kerak.</p>
${r ? `<div class="big ${r.best >= PASS ? "" : "r"}">${r.best}%</div><p>Eng yaxshi natija · urinishlar: ${r.tries}</p>` : ""}
<div class="row"><button class="btn" id="tstart">${r ? "Qayta topshirish" : "Testni boshlash"}</button><a class="btn ghost" href="#dars-rejasi">Dars rejasiga</a></div>
${S.admin ? `<p class="hint">Admin rejimi: natija saqlanmaydi.</p>` : ""}</div>`;
      $("tstart").addEventListener("click", () => runTest(qs, {
        save: score => {
          const prev = S.U.stage[s] || {};
          const rec = { best: Math.max(prev.best || 0, score), last: score, tries: (prev.tries || 0) + 1 };
          S.U.stage[s] = { ...rec, at: new Date() };
          return updateDoc(userRef(), { [`stage.${s}`]: { ...rec, at: serverTimestamp() }, lastSeen: serverTimestamp() });
        },
        after: () => STAGES[s + 1] && stageReady(s + 1) ? `<a class="btn" href="#dars-${firstOf(s + 1)}">${s + 2}-bosqichga o'tish →</a>` : `<a class="btn" href="#dars-rejasi">Dars rejasiga</a>`,
        retry: intro,
      }));
    };
    intro();
  }

  // ----- Admin: kurs sahifasi (hammasi ochiq, saqlanmaydi) -----
  $("toCourse").addEventListener("click", () => {
    S.admin = true; S.U = emptyU(); S.open = new Set([0]); CUR = null;
    $("sname").textContent = "";
    $("hello").textContent = "Kurs sahifasi";
    $("hsub").textContent = "Admin ko'rinishi: barcha darslar va testlar ochiq. Natijalar saqlanmaydi.";
    show("student"); setHash("bosh");
  });
  $("toAdmin").addEventListener("click", () => { show("admin"); history.replaceState(null, "", location.pathname); scrollTo(0, 0); });

  // ----- Kirishlarni yozib borish (har bir kirish: vaqt, davomiylik, qurilma) -----
  // Onlayn: o'quvchi sahifani ochib turganda har 60 soniyada belgi yuboradi; yopsa yoki boshqa ilovaga o'tsa darhol "off"
  const V = { ref: null, hb: null, hiddenAt: 0 };
  const HB = 60000;
  function startVisit() {
    if (V.ref || S.admin || !S.uid) return;
    V.ref = doc(collection(db, "users", S.uid, "visits"));
    setDoc(V.ref, { at: serverTimestamp(), last: serverTimestamp(), dev: devName() }).catch(() => { V.ref = null; });
    updateDoc(userRef(), { lastSeen: serverTimestamp(), off: false }).catch(() => {});
    clearInterval(V.hb); V.hb = setInterval(beat, HB);
  }
  function beat(off = false) {
    if (!V.ref || S.admin) return;
    updateDoc(V.ref, { last: serverTimestamp() }).catch(() => {});
    updateDoc(userRef(), { lastSeen: serverTimestamp(), off }).catch(() => {});
  }
  function stopVisit() { clearInterval(V.hb); V.ref = null; V.hiddenAt = 0; }
  document.addEventListener("visibilitychange", () => {
    if (!V.ref && !V.hiddenAt) return;
    if (document.hidden) { beat(true); clearInterval(V.hb); V.hiddenAt = Date.now(); return; }
    // 30 daqiqadan ko'p yopiq turgan bo'lsa — yangi kirish deb hisoblanadi
    if (V.hiddenAt && Date.now() - V.hiddenAt > 30 * 60000) { V.ref = null; V.hiddenAt = 0; startVisit(); }
    else if (V.ref) { V.hiddenAt = 0; beat(false); clearInterval(V.hb); V.hb = setInterval(beat, HB); }
  });
  addEventListener("pagehide", () => beat(true));

  function startStudent(user) {
    S.uid = user.uid; S.first = true; S.admin = false; S.U = emptyU();
    $("hsub").textContent = "Har bir dars: nazariya, sinf ishi, uyga vazifa va test. Testdan o'tsangiz keyingi dars ochiladi.";
    unsubs.push(onSnapshot(userRef(), snap => {
      if (!snap.exists()) {
        if (snap.metadata.fromCache) return;
        stopAll(); signOut(auth);
        $("lerr").textContent = "Profilingiz topilmadi. Admin bilan bog'laning.";
        return;
      }
      const u = readUser(snap);
      S.U = u;
      $("sname").textContent = u.name;
      $("hello").textContent = `Salom, ${u.name.split(" ")[0]}!`;
      if (S.first) {
        S.first = false; S.open = new Set([curStage(u.done)]);
        show("student"); route(); startVisit();
      } else if (!$("home").hidden) renderS();
      else if (CUR?.kind === "l") { lessonNav(); renderTabsState(); }
    }, err => { show("login"); $("lerr").textContent = authMsg(err); }));
    unsubs.push(stopVisit);
  }

  // =========================================================
  //  ADMIN PANEL
  // =========================================================
  const AD = { list: [], sel: null, open: new Set([0]), codes: {} };
  const SITE = location.origin + location.pathname.replace(/index\.html$/, "");
  const inviteText = (name, code) => `Assalomu alaykum, ${name}!
Matematika kursiga xush kelibsiz.

🔗 Sayt: ${SITE}
👤 Ism: ${name}
🔑 Kod: ${code || "(kodni alohida beraman)"}

Qanday kirish kerak:
1. Saytni telefon yoki kompyuterda oching.
2. "Ism" qatoriga ismingizni xuddi yuqoridagidek yozing.
3. "Kod" qatoriga kodni yozing va "Kirish" tugmasini bosing.

Har bir dars tartibi:
• Nazariya — diqqat bilan o'qing;
• Sinf ishi — o'zingiz yeching, keyin yechim bilan solishtiring;
• Uyga vazifa — javoblarni yozib "Tekshirish"ni bosing;
• Test — 10 ta savol. 90% va undan ko'p olsangiz, keyingi dars ochiladi.
Bosqich oxirida shu bosqichdagi barcha testlar qaytadan topshiriladi.

Natijalaringiz saqlanadi — istalgan qurilmadan davom ettirasiz.
Kodni hech kimga bermang.`;
  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); return true; }
    catch {
      const ta = document.createElement("textarea");
      ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;left:-9999px;top:0";
      document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch {}
      ta.remove(); return ok;
    }
  }
  function inviteHTML(u) {
    const code = AD.codes[u.id]?.code || "";
    const txt = inviteText(u.name, code);
    const tg = "https://t.me/share/url?url=" + encodeURIComponent(SITE) + "&text=" + encodeURIComponent(txt.replace(`🔗 Sayt: ${SITE}\n`, ""));
    return `<div class="invite${AD.fresh === u.id ? " fresh" : ""}">
<div class="ihead"><b>O'quvchiga yuborish uchun xabar</b><span>Link, ism, kod va yo'riqnoma — nusxa olib Telegram yoki SMS orqali yuboring.</span></div>
${code ? "" : `<form class="icode" id="icode"><label class="fld">Bu o'quvchining kodi saqlanmagan. Kodni kiriting — xabarga qo'shiladi:<input id="icodeIn" autocomplete="off" placeholder="masalan: 482915"></label><button class="btn ghost" type="submit">Saqlash</button></form>`}
<pre class="itext" id="itext">${esc(txt)}</pre>
<div class="ibtns"><button class="btn" type="button" id="icopy">📋 Nusxa olish</button><a class="btn ghost" id="itg" href="${tg}" target="_blank" rel="noopener">Telegram orqali yuborish</a><span class="istat" id="istat" role="status"></span></div>
</div>`;
  }
  const creator = initializeApp(FIREBASE_CONFIG, "creator");
  const creatorAuth = initializeAuth(creator, { persistence: inMemoryPersistence });

  const isOnline = u => !u.off && u.lastSeen && Date.now() - u.lastSeen.getTime() < ONLINE_MS;
  function renderList() {
    const el = $("slist");
    if (!AD.list.length) { el.innerHTML = `<p class="hint">Hali o'quvchi yo'q. Pastdan qo'shing.</p>`; return; }
    el.innerHTML = AD.list.map(u => {
      const p = Math.round(u.done.size / TOTAL * 100);
      return `<button data-id="${esc(u.id)}" class="${u.id === AD.sel ? "on" : ""}"><b>${esc(u.name)}</b><span class="pc">${p}%</span><div class="bar"><i style="width:${p}%"></i></div><small>${u.done.size}/${TOTAL} dars · ${isOnline(u) ? `<span class="online">● hozir saytda</span>` : ago(u.lastSeen)}</small></button>`;
    }).join("");
  }
  function renderDetail() {
    const el = $("detail");
    const u = AD.list.find(x => x.id === AD.sel);
    if (!u) { el.innerHTML = `<p class="hint">Chapdan o'quvchini tanlang yoki yangisini qo'shing.</p>`; return; }
    const lastN = Object.entries(u.at).filter(([, d]) => d).sort((a, b) => b[1] - a[1])[0];
    const lastL = lastN && LES(+lastN[0]);
    const p = Math.round(u.done.size / TOTAL * 100);
    const tv = Object.values(u.tests).map(t => t.best);
    const avg = tv.length ? Math.round(tv.reduce((a, b) => a + b, 0) / tv.length) : null;
    el.innerHTML = `<div class="dhead"><h3>${esc(u.name)}</h3><button class="btn ghost" id="del">O'chirish</button></div>
${inviteHTML(u)}
<div class="kpi">
<div><b class="r">${p}%</b><span>${u.done.size} / ${TOTAL} dars o'tildi</span></div>
<div><b>${curStage(u.done) + 1}</b><span>joriy bosqich</span></div>
<div><b>${avg == null ? "—" : avg + "%"}</b><span>testlar o'rtachasi (eng yaxshi natijalar)</span></div>
<div><b style="font-size:20px">${isOnline(u) ? `<span class="online">● Hozir saytda</span>` : ago(u.lastSeen)}</b><span>oxirgi faollik · ${fmt(u.lastSeen)}</span></div>
<div><b style="font-size:18px">${lastL ? esc(lastL.n + ". " + lastL.t) : "—"}</b><span>oxirgi o'tilgan dars${lastN ? " · " + fmt(lastN[1]) : ""}</span></div>
</div>
<div class="visits" id="visits"><p class="hint">Kirishlar yuklanmoqda…</p></div>
<div class="sbars">${STAGES.map(s => { const dc = stageDone(u.done, s), f = dc / s.ls.length * 100, r = u.stage[s.i]; return `<div class="sbar"><span>${s.i + 1}. ${esc(s.name)}${r ? ` · test ${r.best}%` : ""}</span><div class="bar"><i style="width:${f}%"></i></div><em>${dc}/${s.ls.length}</em></div>`; }).join("")}</div>
<p class="hint" style="margin-bottom:10px">Har bir darsda test (eng yaxshi natija) va uyga vazifa natijasi ko'rsatilgan. Belgilasangiz, dars o'quvchi uchun "o'tilgan" bo'ladi va keyingisi ochiladi.</p>
<div id="aplan">${planHTML({ U: u, admin: true, q: "", cls: "all", onlyLeft: false, open: AD.open, pfx: "as", mode: "check" })}</div>
<p class="hint">Hisob ${fmt(u.createdAt)} da yaratilgan.</p>`;
    watchVisits();
    $("icopy").addEventListener("click", async () => {
      const ok = await copyText(inviteText(u.name, AD.codes[u.id]?.code || ""));
      $("istat").textContent = ok ? "✓ Nusxa olindi — endi o'quvchiga yuboring" : "Nusxa olinmadi — matnni belgilab, qo'lda nusxa oling";
      if (!ok) getSelection().selectAllChildren($("itext"));
    });
    $("icode")?.addEventListener("submit", e => {
      e.preventDefault();
      const c = $("icodeIn").value.trim();
      if (!c) return;
      setDoc(doc(db, "codes", u.id), { code: c, name: u.name }).catch(err => alertBox(authMsg(err)));
    });
    const del = $("del");
    del.addEventListener("click", () => {
      if (!del.dataset.sure) {
        del.dataset.sure = 1; del.textContent = "Rostdan o'chirasizmi? Yana bosing"; del.classList.add("red"); del.style.color = "#fff";
        setTimeout(() => { if ($("del") === del) { delete del.dataset.sure; del.textContent = "O'chirish"; del.classList.remove("red"); del.style.color = ""; } }, 4000);
        return;
      }
      del.disabled = true; del.textContent = "O'chirilmoqda…";
      removeStudent(u).catch(err => { del.disabled = false; del.textContent = "O'chirish"; alertBox(authMsg(err)); });
    });
  }
  // O'quvchini butunlay o'chirish: kirish hisobi, profil, kod, kirishlar tarixi
  async function removeStudent(u) {
    const c = AD.codes[u.id];
    let gone = false;
    if (c?.code) {
      for (const email of [c.email, toEmail(u.name)].filter(Boolean)) {
        try {
          const cred = await signInWithEmailAndPassword(creatorAuth, email, c.code);
          if (cred.user.uid === u.id) { await deleteUser(cred.user); gone = true; break; }
          await signOut(creatorAuth);
        } catch { /* keyingisini sinab ko'ramiz */ }
      }
    }
    const vs = await getDocs(collection(db, "users", u.id, "visits")).catch(() => null);
    await Promise.all((vs?.docs || []).map(d => deleteDoc(d.ref).catch(() => {})));
    await deleteDoc(doc(db, "users", u.id));
    AD.sel = null;
    await deleteDoc(doc(db, "codes", u.id)).catch(() => {});
    if (c?.email && c.email !== toEmail(u.name)) {
      const a = await getDoc(doc(db, "alias", aliasKey(u.name))).catch(() => null);
      if (a?.exists() && a.data().email === c.email) await deleteDoc(a.ref).catch(() => {});
    }
    toast(gone ? `${u.name} butunlay o'chirildi.` : `${u.name} o'chirildi. Shu ism bilan qayta qo'shish mumkin.`);
  }
  function watchVisits() {
    if (AD.vFor === AD.sel) return renderVisits();
    AD.vUnsub?.(); AD.vUnsub = null; AD.vFor = AD.sel; AD.visits = null;
    if (!AD.sel) return;
    AD.vUnsub = onSnapshot(query(collection(db, "users", AD.sel, "visits"), orderBy("at", "desc"), limit(100)), qs => {
      AD.visits = qs.docs.map(d => { const v = d.data({ serverTimestamps: "estimate" }); return { at: toDate(v.at), last: toDate(v.last), dev: v.dev || "" }; }).filter(v => v.at);
      renderVisits();
    }, err => { const el = $("visits"); if (el) el.innerHTML = `<p class="err">${esc(authMsg(err))}</p>`; });
  }
  function renderVisits() {
    const el = $("visits"); if (!el || !AD.visits) return;
    const vs = AD.visits;
    if (!vs.length) { el.innerHTML = `<h4>Kirishlar tarixi</h4><p class="hint">Hali kirmagan (yoki bu funksiya qo'shilgandan beri kirmagan).</p>`; return; }
    const now = Date.now(), day = new Date(); day.setHours(0, 0, 0, 0);
    const len = v => Math.max(0, (v.last || v.at) - v.at);
    const today = vs.filter(v => v.at >= day), week = vs.filter(v => now - v.at < 7 * 864e5);
    const days7 = new Set(week.map(v => v.at.toDateString())).size;
    const row = (v, i) => {
      const on = i === 0 && v.last && now - v.last < ONLINE_MS && isOnline(AD.list.find(x => x.id === AD.sel) || {});
      return `<tr><td><b>${fmtD(v.at)}.${v.at.getFullYear()}</b><br><small>${WD[v.at.getDay()]}</small></td><td>${pad(v.at.getHours())}:${pad(v.at.getMinutes())}</td><td>${on ? `<span class="online">● hozir saytda</span>` : v.last ? `${pad(v.last.getHours())}:${pad(v.last.getMinutes())}` : "—"}</td><td>${dur(len(v))}</td><td><small>${esc(v.dev)}</small></td></tr>`;
    };
    el.innerHTML = `<h4>Kirishlar tarixi</h4>
<div class="vsum"><div><b>${today.length}</b><span>bugun kirdi</span></div><div><b>${week.length}</b><span>so'nggi 7 kunda</span></div><div><b>${days7}/7</b><span>kun faol bo'ldi</span></div><div><b>${dur(week.reduce((a, v) => a + len(v), 0))}</b><span>7 kunda saytda</span></div></div>
<div class="vtbl"><table><thead><tr><th>Sana</th><th>Kirdi</th><th>Chiqdi</th><th>Davomiyligi</th><th>Qurilma</th></tr></thead><tbody>${vs.slice(0, 10).map(row).join("")}</tbody></table>
${vs.length > 10 ? `<details><summary>Yana ${vs.length - 10} ta kirishni ko'rsatish</summary><table><tbody>${vs.slice(10).map((v, i) => row(v, i + 10)).join("")}</tbody></table></details>` : ""}</div>
<p class="hint">"Chiqdi" — o'quvchi saytda oxirgi marta faol bo'lgan vaqt (har 2 daqiqada yangilanadi). Sayt 30 daqiqadan ko'p yopiq tursa, keyingisi yangi kirish hisoblanadi.</p>`;
  }
  const alertBox = t => { $("detail").insertAdjacentHTML("afterbegin", `<p class="err">${esc(t)}</p>`); };

  $("slist").addEventListener("click", e => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    AD.sel = b.dataset.id; renderList(); renderDetail();
    if (innerWidth < 860) $("detail").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  });
  $("detail").addEventListener("change", e => {
    const n = +e.target.dataset.n; if (!n || !AD.sel) return;
    updateDoc(doc(db, "users", AD.sel), toggleData(n, e.target.checked, false)).catch(err => alertBox(authMsg(err)));
  });
  $("detail").addEventListener("toggle", e => {
    const d = e.target; if (d.tagName !== "DETAILS" || !d.dataset.s) return;
    d.open ? AD.open.add(+d.dataset.s) : AD.open.delete(+d.dataset.s);
  }, true);

  $("agen").addEventListener("click", () => {
    const r = new Uint32Array(1); crypto.getRandomValues(r);
    $("acode").value = String(100000 + r[0] % 900000);
  });
  $("af").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("aname").value.trim(), code = $("acode").value.trim();
    const er = $("aerr"); er.className = "err"; er.textContent = "";
    if (!name) { er.textContent = "Ismni kiriting."; return; }
    if (code.length < 6) { er.textContent = "Kod kamida 6 belgidan iborat bo'lsin."; return; }
    if (toEmail(name) === ADMIN_EMAIL) { er.textContent = "Bu ism admin uchun band."; return; }
    if (AD.list.some(x => aliasKey(x.name) === aliasKey(name))) { er.textContent = "Bu ismli o'quvchi allaqachon bor. Boshqa ism yozing (masalan, familiyasi bilan)."; return; }
    $("abtn").disabled = true; $("abtn").textContent = "Qo'shilmoqda…";
    try {
      let email = toEmail(name), cred;
      try { cred = await createUserWithEmailAndPassword(creatorAuth, email, code); }
      catch (err) {
        if (!/email-already-in-use/.test(err?.code || "")) throw err;
        // Avval o'chirilgan o'quvchining kirish hisobi qolib ketgan
        try { cred = await signInWithEmailAndPassword(creatorAuth, email, code); }
        catch {
          // Eski kod noma'lum — shu ism uchun yangi zaxira hisob ochamiz
          const r = new Uint32Array(1); crypto.getRandomValues(r);
          email = `${aliasKey(name)}.${r[0].toString(36)}@${EMAIL_DOMAIN}`;
          cred = await createUserWithEmailAndPassword(creatorAuth, email, code);
          await setDoc(doc(db, "alias", aliasKey(name)), { email });
        }
      }
      await setDoc(doc(db, "users", cred.user.uid), { name, done: [], doneAt: {}, tests: {}, stage: {}, hw: {}, createdAt: serverTimestamp(), lastSeen: null });
      await signOut(creatorAuth);
      AD.codes[cred.user.uid] = { code, name, email };
      await setDoc(doc(db, "codes", cred.user.uid), { code, name, email }).catch(() => {});
      AD.sel = cred.user.uid; AD.fresh = cred.user.uid;
      $("aname").value = ""; $("acode").value = "";
      er.className = "ok"; er.textContent = `${name} qo'shildi. Yuborish uchun xabar o'quvchi kartasida tayyor — "Nusxa olish"ni bosing.`;
      renderList(); renderDetail();
      document.querySelector(".invite")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
    } catch (err) { er.textContent = authMsg(err); }
    finally { $("abtn").disabled = false; $("abtn").textContent = "Qo'shish"; }
  });

  // ----- Dars materiallari (prezentatsiya + uyga vazifa PDF) -----
  function renderMats() {
    $("mats").innerHTML = STAGES.filter(s => s.ls.some(l => READY.has(l.n))).map(s => `<div class="mstage"><h3>${s.i + 1}-bosqich: ${esc(s.name)}</h3><div class="mgrid">${s.ls.map(l => READY.has(l.n)
      ? `<div class="mat"><span class="n">${l.n}</span><div><b>${esc(l.t)}</b><span class="s">${esc(l.src)}</span></div><div class="mbtns"><a class="btn" href="slides/S${pad(l.n)}.html" target="_blank" rel="noopener">▶ Prezentatsiya</a><a class="btn ghost" href="pdf/uy-vazifa-${pad(l.n)}.pdf" target="_blank" rel="noopener">PDF: uyga vazifa</a></div></div>`
      : `<div class="mat off"><span class="n">${l.n}</span><div><b>${esc(l.t)}</b><span class="s">Tez orada</span></div></div>`).join("")}</div></div>`).join("");
  }

  renderMats();

  function startAdmin() {
    S.admin = true;
    show("admin");
    unsubs.push(onSnapshot(collection(db, "users"), qs => {
      AD.list = qs.docs.map(readUser).sort((a, b) => a.name.localeCompare(b.name));
      if (!AD.sel && AD.list.length === 1) AD.sel = AD.list[0].id;
      renderList(); renderDetail();
    }, err => { $("slist").innerHTML = `<p class="err">${esc(authMsg(err))}</p>`; }));
    const tick = setInterval(() => { renderList(); }, 30000);
    unsubs.push(() => { clearInterval(tick); AD.vUnsub?.(); AD.vUnsub = null; AD.vFor = undefined; });
    unsubs.push(onSnapshot(collection(db, "codes"), qs => {
      AD.codes = Object.fromEntries(qs.docs.map(d => [d.id, d.data()]));
      renderDetail();
    }, () => {}));
  }
}
