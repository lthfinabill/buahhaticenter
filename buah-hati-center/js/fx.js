// Efek tampilan: slow scroll (desktop), animasi teks, parallax, hitung angka, tombol magnet, progress bar.
// Semua efek mati otomatis bila pengunjung memilih "kurangi gerakan" di perangkatnya.
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

export function initFx() {
  logoFallback();
  navState();
  progressBar();
  if (reduced) { $$(".reveal").forEach((el) => el.classList.add("in", "settled")); return; }
  if (fine) smoothScroll();
  splitText();
  zoomImages();
  staggerAndSettle();
  counters();
  parallax();
  if (fine) magnet();
}

// ---------- logo: bila file logo tidak ada, pakai logo bawaan
function logoFallback() {
  $$(".brand-logo").forEach((img) => {
    const box = img.closest(".brand-logo-box"), bad = () => box && box.classList.add("fallback");
    img.addEventListener("error", bad);
    if (img.complete && !img.naturalWidth) bad();
  });
}

// ---------- navbar & progress bar
function navState() {
  const nav = document.querySelector(".nav");
  const f = () => nav && nav.classList.toggle("scrolled", scrollY > 16);
  addEventListener("scroll", f, { passive: true }); f();
}
function progressBar() {
  const bar = document.createElement("div"); bar.className = "fx-progress"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  let tick = false;
  const f = () => { tick = false; const m = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${m > 0 ? Math.min(1, scrollY / m) : 0})`; };
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(f); } }, { passive: true }); f();
}

// ---------- slow / smooth scroll untuk mouse & trackpad di desktop
function smoothScroll() {
  const root = document.documentElement; root.classList.add("smooth");
  let target = scrollY, current = scrollY, running = false;
  const max = () => Math.max(0, root.scrollHeight - innerHeight);
  const set = (y) => scrollTo({ top: y, behavior: "instant" });
  const step = () => {
    current += (target - current) * 0.085;                     // makin kecil = makin "licin & pelan"
    if (Math.abs(target - current) < 0.4) { current = target; running = false; }
    set(current);
    if (running) requestAnimationFrame(step);
  };
  const canScrollInside = (el, dy) => {                        // biarkan area yang bisa di-scroll sendiri (textarea, menu, dialog)
    for (; el && el !== document.body; el = el.parentElement) {
      const o = getComputedStyle(el).overflowY;
      if ((o === "auto" || o === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
      }
    }
    return false;
  };
  addEventListener("wheel", (e) => {
    if (e.ctrlKey || e.defaultPrevented || document.querySelector("dialog[open]")) return;
    let dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || canScrollInside(e.target, dy)) return;
    e.preventDefault();
    if (!running) { current = target = scrollY; }
    target = Math.min(max(), Math.max(0, target + dy * 0.9));
    if (!running) { running = true; requestAnimationFrame(step); }
  }, { passive: false });
  // scroll dari luar (keyboard, tarik scrollbar, link #anchor) -> sinkronkan posisi
  addEventListener("scroll", () => { if (Math.abs(scrollY - current) > 3) { current = target = scrollY; running = false; } }, { passive: true });
  addEventListener("resize", () => { target = Math.min(target, max()); });
  document.addEventListener("click", (e) => {                   // link #anchor di halaman yang sama: gulung halus
    const a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || a.target === "_blank" || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash || u.hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(u.hash.slice(1))); if (!el) return;
    e.preventDefault(); history.pushState(null, "", u.hash);
    const y = Math.min(max(), el.getBoundingClientRect().top + scrollY - 96);
    running = true; target = y; current = scrollY; requestAnimationFrame(step);
  });
}

// ---------- judul muncul kata per kata
function splitText() {
  const targets = $$("main h1, main h2, main .big-quote p").filter((el) => !el.closest("dialog"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.2, rootMargin: "0px 0px -6% 0px" });
  targets.forEach((el) => {
    let i = 0;
    const walk = (node) => Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          const w = document.createElement("span"), wi = document.createElement("span");
          w.className = "w"; wi.className = "wi"; wi.style.setProperty("--i", i++); wi.textContent = part; w.appendChild(wi); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
    walk(el); el.classList.add("fx-split"); io.observe(el);
  });
}

// ---------- gambar zoom-out halus saat muncul
function zoomImages() {
  const els = $$(".art-frame, .why-art, .art-cover, .svc-img, .art-img");
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
  els.forEach((el) => { el.classList.add("zoom"); io.observe(el); });
}

// ---------- kartu muncul bergantian + lepas delay setelah selesai (agar hover tetap responsif)
function staggerAndSettle() {
  $$(".svc-grid, .art-list, .art-side, .why-list, .steps, .th-grid, .cred-grid, .two-cards, .info-col, .stats, .art-grid").forEach((g) =>
    Array.from(g.children).forEach((el, i) => el.style.setProperty("--d", (i % 4) * 0.09 + "s")));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); setTimeout(() => e.target.classList.add("settled"), 1700); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".reveal").forEach((el) => io.observe(el));
}

// ---------- angka statistik berhitung naik
function counters() {
  const els = $$(".stats dt");
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, m = el.textContent.match(/^(\D*)(\d+)(.*)$/); if (!m) return;
    const end = +m[2], t0 = performance.now(), dur = 1400;
    const f = (now) => { const p = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = m[1] + v + m[3]; if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  }), { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

// ---------- parallax: objek dekoratif bergerak beda kecepatan saat scroll
function parallax() {
  const items = [];
  const add = (sel, speeds) => $$(sel).forEach((el, i) => items.push({ el, k: speeds[i % speeds.length], base: 0 }));
  add(".blob", [0.14, -0.1, 0.08]); add(".hero-art .spark, .cta .spark", [0.2, -0.16]); add(".p-left", [0.06]); add(".p-right", [-0.05]); add(".team-chip", [-0.04]);
  if (!items.length) return;
  const measure = () => { items.forEach((it) => { it.el.style.translate = "none"; const r = it.el.getBoundingClientRect(); it.base = r.top + scrollY + r.height / 2; }); draw(); };
  const draw = () => { const c = scrollY + innerHeight / 2; items.forEach((it) => { it.el.style.translate = `0 ${((c - it.base) * -it.k).toFixed(1)}px`; }); };
  let tick = false;
  addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; draw(); }); } }, { passive: true });
  addEventListener("resize", measure); addEventListener("load", measure); setTimeout(measure, 600); measure();
}

// ---------- tombol utama sedikit "menempel" ke kursor
function magnet() {
  $$(".btn-dark, .btn-wa, .wa-float").forEach((b) => {
    b.addEventListener("mousemove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${((e.clientX - r.left) / r.width - 0.5) * 8}px ${((e.clientY - r.top) / r.height - 0.5) * 8}px`; });
    b.addEventListener("mouseleave", () => { b.style.translate = ""; });
  });
}
