// Efek scroll: GSAP ScrollTrigger (scroll asli browser). Bila CDN gagal atau "kurangi gerakan" aktif, halaman tampil biasa.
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

  // 5. Text reveal
  $$("main h2").filter((el) => !el.children.length && !el.closest(".hscroll, .story, .form-card")).forEach((el) => {
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="fx-word" aria-hidden="true">${w.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</span>`).join(" ");
    gsap.to(el.children, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 90%", end: "top 60%", scrub: true } });
  });

  // Teks isi menyala kata per kata mengikuti scroll
  $$(".split-copy, .why-intro, .sec-head").filter((box) => !box.closest(".hscroll")).forEach((box) => {
    const words = $$("p", box).filter((p) => !p.children.length).flatMap((p) => {
      p.setAttribute("aria-label", p.textContent.trim());
      p.replaceChildren(...p.textContent.trim().split(/\s+/).flatMap((w) => {
        const el = document.createElement("span");
        el.className = "fx-word"; el.textContent = w; el.setAttribute("aria-hidden", "true");
        return [el, " "];
      }));
      return $$(".fx-word", p);
    });
    if (words.length) gsap.to(words, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: box, start: "top 90%", end: "bottom 75%", scrub: true } });
  });

  // 7. Staggered animation
  const items = $$(".why-item, .art-card, main .reveal").filter((el) => !el.closest(".hscroll, .story"));
  const uniq = [...new Set(items)];
  if (uniq.length) {
    gsap.set(uniq, { autoAlpha: 0, y: 44 });
    ScrollTrigger.batch(uniq, { start: "top 92%", once: true, onEnter: (b) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.4)", overwrite: true }) });
  }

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

