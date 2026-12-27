// Efek scroll: Lenis + GSAP ScrollTrigger. Bila CDN gagal atau "kurangi gerakan" aktif, halaman tampil biasa.
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const load = (src) => new Promise((ok, no) => { const e = document.createElement("script"); e.src = "https://cdn.jsdelivr.net/npm/" + src; e.onload = ok; e.onerror = no; document.head.appendChild(e); });

export async function initFx() {
  logoFallback(); navState(); progressBar();
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ask]"); if (!b) return;
    $$("[data-ask]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $$("[data-answer]").forEach((x) => (x.hidden = x.dataset.answer !== b.dataset.ask));
    window.ScrollTrigger?.refresh();
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    await load("gsap@3.12.5/dist/gsap.min.js");
    await load("gsap@3.12.5/dist/ScrollTrigger.min.js");
    await load("lenis@1.1.13/dist/lenis.min.js");
  } catch (e) { return; }
  const { gsap, ScrollTrigger, Lenis } = window;
  gsap.registerPlugin(ScrollTrigger);

  // 1. Smooth scrolling
  const lenis = new Lenis({ lerp: 0.09, anchors: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Pin dibuat lebih dulu, urut dari atas, agar posisi efek di bawahnya akurat
  const mm = gsap.matchMedia();
  mm.add("(min-width: 900px) and (min-height: 620px)", () => {
    const made = [];
    // 3. Horizontal scrolling (layanan)
    const h = document.querySelector(".hscroll"), track = h && h.querySelector(".svc-grid");
    if (track) {
      h.classList.add("is-pinned"); made.push(h);
      const dist = () => Math.max(0, track.scrollWidth - track.parentElement.clientWidth);
      gsap.to(track, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: h, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true, snap: { snapTo: 1 / Math.max(1, track.children.length - 3), duration: 0.35, ease: "power1.inOut" } } });
    }
    // 2. Pinned & scrubbed (langkah pendampingan)
    const st = document.querySelector(".story");
    if (st) {
      st.classList.add("is-pinned"); made.push(st);
      const steps = $$(".story-step", st);
      const tl = gsap.timeline({ scrollTrigger: { trigger: st, start: "top top", end: "+=" + steps.length * 420, pin: true, scrub: 0.5 } });
      steps.slice(1).forEach((el, i) => tl
        .to(steps[i], { autoAlpha: 0, scale: 0.9, duration: 0.5 }, i + 0.5)
        .fromTo(el, { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.5 }, i + 0.75));
      tl.fromTo(".story-bar i", { scaleX: 0 }, { scaleX: 1, ease: "none", duration: tl.duration() }, 0);
    }
    return () => made.forEach((el) => el.classList.remove("is-pinned"));
  });

  // 4. Parallax
  $$(".hero-art figure, .hero .blob").forEach((el, i) =>
    gsap.to(el, { y: [-60, -130, -90][i % 3], ease: "none", scrollTrigger: { trigger: el.closest(".hero"), start: "top top", end: "bottom top", scrub: true } }));

  // 5. Text reveal: satu gaya untuk semua, teks naik dari balik garis
  const split = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType !== 3) return split(n);
    const f = document.createDocumentFragment();
    n.textContent.split(/(\s+)/).forEach((w) => {
      if (!w.trim()) return f.append(w);
      const o = document.createElement("span"), x = document.createElement("span");
      o.className = "tw"; x.textContent = w; o.append(x); f.append(o);
    });
    n.replaceWith(f);
  });
  $$("main h1, main h2").filter((el) => !el.closest(".form-card, .ask-answer")).forEach((el) => {
    split(el);
    gsap.from($$(".tw > span", el), { yPercent: 115, duration: 0.9, ease: "power4.out", stagger: 0.05, scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  $$(".hero .lead, .sec-head p, .split-copy p, .why-intro p, .ask-grid > div > p").forEach((el) =>
    gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)", y: 24 }, { clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.9, delay: 0.2, ease: "power4.out", clearProps: "clipPath,transform", scrollTrigger: { trigger: el, start: "top 92%", once: true } }));

  // 6. Image reveal & masking
  $$(".art-frame, .why-art, .art-img").forEach((el) =>
    gsap.fromTo(el, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 1.3, ease: "power2.out", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 85%", once: true } }));

  // 7. Staggered animation
  const items = $$(".why-item, .art-card, main .reveal").filter((el) => !el.closest(".hscroll, .story") && !el.matches(".sec-head, .split-copy, .why-intro"));
  const uniq = [...new Set(items)];
  if (uniq.length) {
    gsap.set(uniq, { autoAlpha: 0, y: 44 });
    ScrollTrigger.batch(uniq, { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.4)", overwrite: true }) });
  }

  // 8. Scale & fade
  $$(".panel").forEach((el) =>
    gsap.fromTo(el, { scale: 0.9, opacity: 0.4 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 55%", scrub: true } }));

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

