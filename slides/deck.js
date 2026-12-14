// Matematika 6–7 — prezentatsiya dvigateli
// Boshqaruv: → / Probel / bosish — keyingi; ← — oldingi; F — to'liq ekran; Home/End.
(() => {
  const deck = document.querySelector(".deck");
  const stage = document.createElement("div");
  stage.className = "stage";
  [...deck.children].forEach(c => stage.appendChild(c));
  deck.appendChild(stage);
  const slides = [...stage.querySelectorAll(":scope > .slide")];
  let i = 0, k = 0; // slayd va ochilgan "step"lar soni

  const bar = document.createElement("div"); bar.className = "bar"; document.body.appendChild(bar);
  const hud = document.createElement("div"); hud.className = "hud";
  hud.innerHTML = `<button data-a="prev" aria-label="Oldingi">←</button><span class="num"></span><button data-a="next" aria-label="Keyingi">→</button><span class="sp"></span><button data-a="full" aria-label="To'liq ekran">⛶ To'liq ekran</button>`;
  document.body.appendChild(hud);
  const num = hud.querySelector(".num");

  const fit = () => {
    const s = Math.min(innerWidth / 1280, innerHeight / 720) * 0.98;
    stage.style.transform = `translate(-50%,-50%) scale(${s})`;
  };
  addEventListener("resize", fit); fit();

  const steps = s => [...s.querySelectorAll(".step")];
  function show(n, fromEnd) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    slides.forEach((s, j) => { if (j !== n) s.classList.remove("on"); });
    const s = slides[n];
    // animatsiyalarni qayta ishga tushirish
    s.classList.remove("on"); void s.offsetWidth; s.classList.add("on");
    i = n;
    const st = steps(s);
    k = fromEnd ? st.length : 0;
    st.forEach((e, j) => e.classList.toggle("shown", j < k));
    num.textContent = `${i + 1} / ${slides.length}`;
    bar.style.width = ((i + 1) / slides.length * 100) + "%";
    history.replaceState(null, "", "#" + (i + 1));
  }
  function next() {
    const st = steps(slides[i]);
    if (k < st.length) { st[k].classList.add("shown"); k++; return; }
    if (i < slides.length - 1) show(i + 1);
  }
  function prev() {
    const st = steps(slides[i]);
    if (k > 0) { k--; st[k].classList.remove("shown"); return; }
    if (i > 0) show(i - 1, true);
  }
  const full = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();

  addEventListener("keydown", e => {
    if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); next(); }
    else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); prev(); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(slides.length - 1);
    else if (e.key === "f" || e.key === "F") full();
  });
  hud.addEventListener("click", e => {
    const a = e.target.closest("button")?.dataset.a;
    if (a === "next") next(); else if (a === "prev") prev(); else if (a === "full") full();
  });
  deck.addEventListener("click", e => {
    if (e.target.closest("a,button,input,details")) return;
    e.clientX < innerWidth * 0.25 ? prev() : next();
  });
  let tx = null;
  addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
  addEventListener("touchend", e => {
    if (tx == null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
  });

  const start = () => {
    if (window.renderMathInElement) renderMathInElement(stage, {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false,
    });
    show((parseInt(location.hash.slice(1)) || 1) - 1);
  };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
