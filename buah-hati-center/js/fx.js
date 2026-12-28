// Efek scroll: GSAP ScrollTrigger (scroll asli browser). Bila CDN gagal atau "kurangi gerakan" aktif, halaman tampil biasa.
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const load = (src) => new Promise((ok, no) => { const e = document.createElement("script"); e.src = "/assets/vendor/" + src; e.onload = ok; e.onerror = no; document.head.appendChild(e); });

export async function initFx() {
  logoFallback(); navState(); progressBar();
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ask]"); if (!b) return;
    $$("[data-ask]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$("[data-answer]").forEach((x) => (x.hidden = x.dataset.answer !== b.dataset.ask));
    window.ScrollTrigger?.refresh();
  });
  textFx();
  smoothWheel();
  // GSAP hanya diunduh di halaman yang punya geser menyamping
  if (!document.querySelector(".hscroll") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    await load("gsap.min.js");
    await load("ScrollTrigger.min.js");
  } catch (e) { return; }
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });   // bilah alamat HP tidak membuat efek melompat

  // Pin dibuat lebih dulu, urut dari atas, agar posisi efek di bawahnya akurat
  const mm = gsap.matchMedia();
  mm.add("(min-height: 500px)", () => {   // HP dan desktop sama
    const made = [];
    // 3. Horizontal scrolling (layanan)
    const h = document.querySelector(".hscroll"), track = h && h.querySelector(".svc-grid");
    if (track) {
      h.classList.add("is-pinned"); made.push(h);
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: h, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
    }
    return () => made.forEach((el) => el.classList.remove("is-pinned"));
  });

  addEventListener("load", () => ScrollTrigger.refresh());
  ScrollTrigger.refresh();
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


// ---------- efek teks: garis stabilo di bawah judul, teks isi naik halus (tanpa library, teks tidak pernah disembunyikan)
function textFx() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const heads = $$("main h2").filter((el) => !el.children.length && !el.closest(".hscroll, .story, .form-card, .art-card, .cta, .nf, dialog"));
  heads.forEach((el) => { const m = document.createElement("span"); m.className = "fx-mark"; m.textContent = el.textContent.trim(); el.replaceChildren(m); });
  const texts = $$(".split-copy p, .why-intro p, .sec-head p, .page-hero .lead, .svc-row-body p, .cta p").filter((el) => !el.closest(".hscroll"));
  texts.forEach((el) => el.classList.add("fx-up"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("fx-on"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -12% 0px" });
  [...heads.map((h) => h.firstChild), ...texts].forEach((el) => io.observe(el));
}

// Scroll halus untuk roda mouse (komputer). HP memakai scroll bawaan yang sudah halus dan ringan.
function smoothWheel() {
  if (!matchMedia("(pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const e = document.createElement("script");
  e.src = "/assets/vendor/lenis.min.js";
  e.onload = () => {
    const lenis = new window.Lenis({ lerp: 0.12, anchors: true, prevent: (n) => !!n.closest("dialog, textarea, select, .nav-links") });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  };
  document.head.appendChild(e);
}
