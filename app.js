import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, initializeAuth, inMemoryPersistence, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, signOut, onAuthStateChanged,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
  initializeFirestore, persistentLocalCache, persistentMultipleTabManager,
  doc, setDoc, updateDoc, deleteDoc, collection, onSnapshot,
  arrayUnion, arrayRemove, serverTimestamp, deleteField,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { FIREBASE_CONFIG, ADMIN_NAME, EMAIL_DOMAIN } from "./config.js";
import { STAGES, BOOKS, TOTAL } from "./data.js";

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
const toDate = t => (t && t.toDate ? t.toDate() : null);
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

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

// ---------- Umumiy: dars rejasi ----------
function planHTML(ctx) {
  let html = "";
  for (const s of STAGES) {
    const ls = s.ls.filter(l =>
      (ctx.cls === "all" || l.cls.includes(ctx.cls)) &&
      (!ctx.q || norm(l.t).includes(ctx.q) || norm(s.name).includes(ctx.q)) &&
      (!ctx.onlyLeft || !ctx.done.has(l.n)));
    if (!ls.length) continue;
    const dc = s.ls.filter(l => ctx.done.has(l.n)).length;
    const a = s.ls[0].n, b = s.ls[s.ls.length - 1].n;
    const hi = t => {
      const e = esc(t); if (!ctx.q) return e;
      const i = norm(t).indexOf(ctx.q); if (i < 0) return e;
      return esc(t.slice(0, i)) + "<mark>" + esc(t.slice(i, i + ctx.q.length)) + "</mark>" + esc(t.slice(i + ctx.q.length));
    };
    html += `<details class="stage${s.i >= 10 ? " hardst" : ""}" data-s="${s.i}" id="${ctx.pfx}${s.i}" ${ctx.open.has(s.i) || ctx.q ? "open" : ""}>
<summary><div class="num">${s.i + 1}</div><div><h3>${hi(s.name)}</h3><div class="meta">${a === b ? a : a + "–" + b}-darslar · ${s.ls.length} ta dars</div></div><div class="cnt${dc === s.ls.length ? " full" : ""}"><span class="cv">${dc}/${s.ls.length}</span><span class="arr">▾</span></div></summary>
<ol>${ls.map(l => {
      const d = ctx.done.has(l.n), at = ctx.at[l.n];
      return `<li class="${d ? "done" : ""}"><span class="n">${l.n}</span><div><span class="t">${hi(l.t)}</span><span class="s">${esc(l.src)}<span class="tag">${l.cls}-sinf</span>${d && at ? `<span class="when" title="${fmt(at)}">✓ ${fmtD(at)}</span>` : ""}</span></div>${ctx.ro ? "<span></span>" : `<label title="O'tildi"><input type="checkbox" data-n="${l.n}" ${d ? "checked" : ""} aria-label="${l.n}-dars o'tildi"></label>`}</li>`;
    }).join("")}
<li class="test"><span class="n">✓</span><div><span class="t">Bosqich bo'yicha takrorlash testi</span><span class="s">Kitobdagi "O'ylab ko'ring" va "Bilimingizni sinab ko'ring" bo'limlari asosida</span></div><span></span></li></ol></details>`;
  }
  return html || `<div class="empty">Hech narsa topilmadi. Boshqa so'z bilan qidirib ko'ring.</div>`;
}
const stageDone = (done, s) => s.ls.filter(l => done.has(l.n)).length;
const curStage = done => { const s = STAGES.find(s => stageDone(done, s) < s.ls.length); return s ? s.i : STAGES.length - 1; };

// toggle yozuvi (o'quvchi ham, admin ham)
const toggleData = (n, on, withSeen) => {
  const d = { done: on ? arrayUnion(n) : arrayRemove(n), [`doneAt.${n}`]: on ? serverTimestamp() : deleteField() };
  if (withSeen) d.lastSeen = serverTimestamp();
  return d;
};
const readUser = snap => {
  const v = snap.data({ serverTimestamps: "estimate" }) || {};
  const at = {};
  for (const [k, t] of Object.entries(v.doneAt || {})) at[k] = toDate(t);
  return { id: snap.id, name: v.name || "", done: new Set(v.done || []), at, lastSeen: toDate(v.lastSeen), createdAt: toDate(v.createdAt) };
};

// ---------- Ishga tushirish ----------
$("books").innerHTML = BOOKS.map(b => `<div class="book"><div class="cover">${b[0]}</div><div><b>${b[1]}</b><span>${b[2]}</span></div></div>`).join("");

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
    try { await signInWithEmailAndPassword(auth, toEmail(name), code); $("lcode").value = ""; }
    catch (err) { $("lerr").textContent = authMsg(err); }
    finally { $("lbtn").disabled = false; $("lbtn").textContent = "Kirish"; }
  });
  document.querySelectorAll("[data-out]").forEach(b => b.addEventListener("click", () => { stopAll(); signOut(auth); }));

  onAuthStateChanged(auth, user => {
    stopAll();
    if (!user) { show("login"); return; }
    if (user.email === ADMIN_EMAIL) startAdmin(); else startStudent(user);
  });

  // ----- O'quvchi -----
  const S = { done: new Set(), at: {}, q: "", cls: "all", onlyLeft: false, open: new Set([0]), pfx: "st", first: true };
  const plan = $("plan");
  const stairs = $("stairs");
  stairs.insertAdjacentHTML("beforeend", STAGES.map(s =>
    `<button class="${s.i >= 10 ? "hard" : ""}" style="height:${18 + s.i * 82 / 13}%" data-go="${s.i}" aria-label="${s.i + 1}-bosqich: ${esc(s.name)}" title="${s.i + 1}-bosqich: ${esc(s.name)}"><i></i><span>${s.i + 1}</span></button>`).join(""));
  const goStage = i => {
    S.open.add(i);
    let d = $("st" + i);
    if (!d) { S.q = ""; $("q").value = ""; S.onlyLeft = false; $("left").checked = false; renderS(); d = $("st" + i); }
    if (d) { d.open = true; d.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" }); }
  };
  stairs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) goStage(+b.dataset.go); });
  $("hgo").addEventListener("click", e => { e.preventDefault(); goStage(curStage(S.done)); });

  function heroS() {
    const c = S.done.size;
    $("dn").textContent = c; $("bi").style.width = (c / TOTAL * 100) + "%";
    $("hdone").textContent = c; $("hpct").textContent = Math.round(c / TOTAL * 100) + "%";
    const cs = curStage(S.done); $("hstage").textContent = cs + 1;
    $("hgo").textContent = S.ro ? "Dars rejasini ko'rish" : c ? "Davom ettirish" : "Boshlash";
    $("hnums").hidden = !!S.ro;
    $("prog").hidden = !!S.ro;
    $("toAdmin").hidden = !S.ro;
    stairs.querySelectorAll("button").forEach(b => {
      const s = STAGES[+b.dataset.go], f = stageDone(S.done, s) / s.ls.length;
      b.querySelector("i").style.height = (f * 100) + "%";
    });
  }
  function renderS() { plan.innerHTML = planHTML(S); heroS(); }
  let syncT;
  const setSync = (t) => { clearTimeout(syncT); $("sync").textContent = t; };
  plan.addEventListener("change", e => {
    const n = +e.target.dataset.n; if (!n) return;
    const on = e.target.checked;
    on ? S.done.add(n) : S.done.delete(n);
    if (on) S.at[n] = new Date(); else delete S.at[n];
    if (S.onlyLeft) renderS();
    else {
      const li = e.target.closest("li"); li.classList.toggle("done", on);
      const d = li.closest("details"), s = STAGES[+d.dataset.s], dc = stageDone(S.done, s);
      d.querySelector(".cv").textContent = dc + "/" + s.ls.length;
      d.querySelector(".cnt").classList.toggle("full", dc === s.ls.length);
      heroS();
    }
    setSync(navigator.onLine ? "Saqlanmoqda…" : "Internet yo'q — keyin saqlanadi");
    updateDoc(doc(db, "users", S.uid), toggleData(n, on, true))
      .then(() => setSync("Saqlangan ✓"))
      .catch(err => setSync(authMsg(err)));
  });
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
  ["bosh", "dars-rejasi", "manbalar"].forEach(id => navObs.observe($(id)));

  // Admin: kurs sahifasini ko'rish (faqat o'qish) va qaytish
  $("toCourse").addEventListener("click", () => {
    S.ro = true; S.done = new Set(); S.at = {}; S.open = new Set([0]);
    $("sname").textContent = "";
    $("hello").textContent = "Kurs sahifasi";
    $("hsub").textContent = "O'quvchi ko'radigan sahifa. Bu yerda faqat ko'rasiz — progressni admin panelda belgilaysiz.";
    show("student"); renderS(); scrollTo(0, 0);
  });
  $("toAdmin").addEventListener("click", () => { show("admin"); scrollTo(0, 0); });

  function startStudent(user) {
    S.uid = user.uid; S.first = true; S.ro = false;
    $("hsub").textContent = "Mavzular osondan qiyinga, har biri oldingisiga tayanib boradi.";
    const ref = doc(db, "users", user.uid);
    unsubs.push(onSnapshot(ref, snap => {
      if (!snap.exists()) {
        if (snap.metadata.fromCache) return; // serverdan javob kutamiz
        stopAll(); signOut(auth);
        $("lerr").textContent = "Profilingiz topilmadi. Admin bilan bog'laning.";
        return;
      }
      const u = readUser(snap);
      $("sname").textContent = u.name;
      $("hello").textContent = `Salom, ${u.name.split(" ")[0]}!`;
      const same = u.done.size === S.done.size && [...u.done].every(n => S.done.has(n));
      S.at = u.at;
      if (S.first || !same) {
        S.done = u.done;
        if (S.first) { S.open = new Set([curStage(S.done)]); S.first = false; show("student"); }
        renderS();
      }
    }, err => { show("login"); $("lerr").textContent = authMsg(err); }));
    updateDoc(ref, { lastSeen: serverTimestamp() }).catch(() => {});
  }

  // ----- Admin -----
  const A = { list: [], sel: null, open: new Set([0]) };
  const creator = initializeApp(FIREBASE_CONFIG, "creator");
  const creatorAuth = initializeAuth(creator, { persistence: inMemoryPersistence });

  function renderList() {
    const el = $("slist");
    if (!A.list.length) { el.innerHTML = `<p class="hint">Hali o'quvchi yo'q. Pastdan qo'shing.</p>`; return; }
    el.innerHTML = A.list.map(u => {
      const p = Math.round(u.done.size / TOTAL * 100);
      return `<button data-id="${esc(u.id)}" class="${u.id === A.sel ? "on" : ""}"><b>${esc(u.name)}</b><span class="pc">${p}%</span><div class="bar"><i style="width:${p}%"></i></div><small>${u.done.size}/${TOTAL} dars · ${ago(u.lastSeen)}</small></button>`;
    }).join("");
  }
  function renderDetail() {
    const el = $("detail");
    const u = A.list.find(x => x.id === A.sel);
    if (!u) { el.innerHTML = `<p class="hint">Chapdan o'quvchini tanlang yoki yangisini qo'shing.</p>`; return; }
    const lastN = Object.entries(u.at).filter(([, d]) => d).sort((a, b) => b[1] - a[1])[0];
    const lastL = lastN && STAGES.flatMap(s => s.ls).find(l => l.n === +lastN[0]);
    const p = Math.round(u.done.size / TOTAL * 100);
    el.innerHTML = `<div class="dhead"><h3>${esc(u.name)}</h3><button class="btn ghost" id="del">O'chirish</button></div>
<div class="kpi">
<div><b class="r">${p}%</b><span>${u.done.size} / ${TOTAL} dars o'tildi</span></div>
<div><b>${curStage(u.done) + 1}</b><span>joriy bosqich</span></div>
<div><b style="font-size:20px">${ago(u.lastSeen)}</b><span>oxirgi kirish · ${fmt(u.lastSeen)}</span></div>
<div><b style="font-size:18px">${lastL ? esc(lastL.n + ". " + lastL.t) : "—"}</b><span>oxirgi o'tilgan dars${lastN ? " · " + fmt(lastN[1]) : ""}</span></div>
</div>
<div class="sbars">${STAGES.map(s => { const dc = stageDone(u.done, s), f = dc / s.ls.length * 100; return `<div class="sbar"><span>${s.i + 1}. ${esc(s.name)}</span><div class="bar"><i style="width:${f}%"></i></div><em>${dc}/${s.ls.length}</em></div>`; }).join("")}</div>
<p class="hint" style="margin-bottom:10px">Belgi yonidagi sana — dars o'tilgan kun. Belgilasangiz, o'quvchida ham darhol yangilanadi.</p>
<div id="aplan">${planHTML({ done: u.done, at: u.at, q: "", cls: "all", onlyLeft: false, open: A.open, pfx: "as" })}</div>
<p class="hint">Hisob ${fmt(u.createdAt)} da yaratilgan.</p>`;
    const del = $("del");
    del.addEventListener("click", () => {
      if (!del.dataset.sure) {
        del.dataset.sure = 1; del.textContent = "Rostdan o'chirasizmi? Yana bosing"; del.classList.add("red"); del.style.color = "#fff";
        setTimeout(() => { if ($("del") === del) { delete del.dataset.sure; del.textContent = "O'chirish"; del.classList.remove("red"); del.style.color = ""; } }, 4000);
        return;
      }
      deleteDoc(doc(db, "users", u.id)).then(() => { A.sel = null; }).catch(err => alertBox(authMsg(err)));
    });
  }
  const alertBox = t => { const el = $("detail"); el.insertAdjacentHTML("afterbegin", `<p class="err">${esc(t)}</p>`); };

  $("slist").addEventListener("click", e => {
    const b = e.target.closest("button[data-id]"); if (!b) return;
    A.sel = b.dataset.id; renderList(); renderDetail();
    if (innerWidth < 860) $("detail").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  });
  $("detail").addEventListener("change", e => {
    const n = +e.target.dataset.n; if (!n || !A.sel) return;
    updateDoc(doc(db, "users", A.sel), toggleData(n, e.target.checked, false)).catch(err => alertBox(authMsg(err)));
  });
  $("detail").addEventListener("toggle", e => {
    const d = e.target; if (d.tagName !== "DETAILS") return;
    d.open ? A.open.add(+d.dataset.s) : A.open.delete(+d.dataset.s);
  }, true);

  $("af").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("aname").value.trim(), code = $("acode").value.trim();
    const er = $("aerr"); er.className = "err"; er.textContent = "";
    if (!name) { er.textContent = "Ismni kiriting."; return; }
    if (code.length < 6) { er.textContent = "Kod kamida 6 belgidan iborat bo'lsin."; return; }
    if (toEmail(name) === ADMIN_EMAIL) { er.textContent = "Bu ism admin uchun band."; return; }
    $("abtn").disabled = true; $("abtn").textContent = "Qo'shilmoqda…";
    try {
      const cred = await createUserWithEmailAndPassword(creatorAuth, toEmail(name), code);
      await setDoc(doc(db, "users", cred.user.uid), { name, done: [], doneAt: {}, createdAt: serverTimestamp(), lastSeen: null });
      await signOut(creatorAuth);
      A.sel = cred.user.uid;
      $("aname").value = ""; $("acode").value = "";
      er.className = "ok"; er.textContent = `${name} qo'shildi. Kirish: ism "${name}", kod "${code}".`;
    } catch (err) { er.textContent = authMsg(err); }
    finally { $("abtn").disabled = false; $("abtn").textContent = "Qo'shish"; }
  });

  function startAdmin() {
    show("admin");
    unsubs.push(onSnapshot(collection(db, "users"), qs => {
      A.list = qs.docs.map(readUser).sort((a, b) => a.name.localeCompare(b.name));
      if (!A.sel && A.list.length === 1) A.sel = A.list[0].id;
      renderList(); renderDetail();
    }, err => { $("slist").innerHTML = `<p class="err">${esc(authMsg(err))}</p>`; }));
  }
}
