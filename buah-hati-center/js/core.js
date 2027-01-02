// Fungsi bersama situs publik: bahasa, teks, ikon, markdown aman, meta SEO, navbar & footer.
import { db, storage, configured, auth } from "/js/db.js";
import { LOGO_URL, LOGO_SHOW_TEXT, MAPS_SHARE_URL, MAPS_EMBED_URL, MAPS_LATLNG } from "/js/config.js";
import { UI } from "/js/ui-strings.js";
import { SETTINGS_DEFAULTS, CONTENT_DEFAULTS } from "/js/schema.js";
import { ICONS } from "/js/icons.js";

export { db, storage, configured, auth };
export const LANGS = [["id", "ID", "Indonesia"], ["en", "EN", "English"], ["ace", "ACE", "Basa Acèh"]];
export const COLORS = ["mint", "peach", "lav", "butter", "sky", "rose"];

// ---------- bahasa dari alamat: /en/... /ace/... ; selain itu Indonesia
const m = location.pathname.match(/^\/(en|ace)(\/|$)/);
export const lang = m ? m[1] : "id";
export const basePath = location.pathname.replace(/^\/(en|ace)(?=\/|$)/, "") || "/";
export const prefix = (l = lang) => (l === "id" ? "" : "/" + l);
export const L = (path) => { const p = prefix(); if (path === "/") return p || "/"; return p + path; };
export const switchUrl = (l) => (prefix(l) + (basePath === "/" ? "" : basePath) || "/") + location.search + location.hash;
export const qs = new URLSearchParams(location.search);

// ---------- pengaman HTML: semua teks dari database di-escape otomatis
class Raw { constructor(s) { this.s = s; } toString() { return this.s; } }
export const raw = (s) => new Raw(s);
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const val = (v) => (v instanceof Raw ? v.s : Array.isArray(v) ? v.map(val).join("") : v == null || v === false ? "" : esc(v));
export const html = (s, ...v) => raw(s.reduce((o, x, i) => o + x + (i < v.length ? val(v[i]) : ""), ""));
export const out = (x) => (x instanceof Raw ? x.s : esc(x));

// ---------- ikon
export const icon = (n, cls = "ic") => raw(`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ICONS.star}</svg>`);

// ---------- teks antarmuka & terjemahan
export const t = (k) => (UI[lang] && UI[lang][k]) || UI.id[k] || k;
export const tcat = (c) => (UI[lang] && UI[lang]["cat_" + c]) || UI.id["cat_" + c] || c;
/** Ambil kolom `f` dari baris `row`; bila bahasa ≠ Indonesia dan ada terjemahan, pakai terjemahan. */
export const tx = (row, f) => { if (!row) return ""; if (lang !== "id") { const v = row.tr && row.tr[lang] && row.tr[lang][f]; if (v) return v; } return row[f] ?? ""; };
export const lines = (s) => String(s || "").replace(/\r/g, "").split("\n").map((x) => x.trim()).filter(Boolean);

// ---------- media: gambar contoh ada di /assets/seed, unggahan di Supabase Storage
export const mu = (p) => { if (!p) return "/assets/img/placeholder.svg"; if (/^https?:\/\//.test(p) || p.startsWith("/")) return p; if (p.startsWith("seed/")) return "/assets/" + p; return storage.url(p); };

// ---------- tanggal
const BLN = {
  id: ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};
BLN.ace = BLN.id;
export const fmtDate = (s) => { const d = String(s || "").slice(0, 10).split("-"); if (d.length < 3) return s || ""; const mo = BLN[lang][+d[1] - 1]; return lang === "en" ? `${mo} ${+d[2]}, ${d[0]}` : `${+d[2]} ${mo} ${d[0]}`; };
export const readMinutes = (b) => Math.max(1, Math.round((String(b || "").match(/\w+/g) || []).length / 200));

// ---------- markdown sederhana & aman (semua HTML di-escape)
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
  .replace(/(?<!\*)\*(?!\s)(.+?)(?<!\s)\*(?!\*)/g, "<em>$1</em>")
  .replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/|#)[^\s)]*)\)/g, '<a href="$2">$1</a>');
export function md(text) {
  const o = []; let para = [], lst = null;
  const fp = () => { if (para.length) { o.push("<p>" + para.join(" ") + "</p>"); para = []; } };
  const fl = () => { if (lst) { o.push(`<${lst.k}>` + lst.i.map((x) => `<li>${x}</li>`).join("") + `</${lst.k}>`); lst = null; } };
  for (const rawLine of String(text || "").replace(/\r/g, "").split("\n")) {
    const line = rawLine.trim(); let mm;
    if (!line) { fp(); fl(); continue; }
    if ((mm = line.match(/^(#{2,3})\s+(.*)$/))) { fp(); fl(); o.push(`<h${mm[1].length}>${inline(mm[2])}</h${mm[1].length}>`); continue; }
    if ((mm = line.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) { fp(); fl(); o.push(`<figure><img src="${esc(mu(mm[2]))}" alt="${esc(mm[1])}" loading="lazy"><figcaption>${esc(mm[1])}</figcaption></figure>`); continue; }
    if (line.startsWith("> ")) { fp(); fl(); o.push(`<blockquote class="tip">${inline(line.slice(2))}</blockquote>`); continue; }
    if (line === "---") { fp(); fl(); o.push("<hr>"); continue; }
    const ul = line.match(/^[-*]\s+(.*)$/), ol = line.match(/^\d+[.)]\s+(.*)$/);
    if (ul || ol) { fp(); const k = ul ? "ul" : "ol"; if (lst && lst.k !== k) fl(); if (!lst) lst = { k, i: [] }; lst.i.push(inline((ul || ol)[1])); continue; }
    fl(); para.push(inline(line));
  }
  fp(); fl(); return o.join("\n");
}

// ---------- data situs: pengaturan + teks halaman
export const S = {}, C = {};
export const c = (k) => C[k] ?? "";
export async function loadBase() {
  const [st, ct] = await Promise.all([db.from("settings").select("*"), db.from("content").select("*")]);
  Object.assign(S, SETTINGS_DEFAULTS); Object.assign(C, CONTENT_DEFAULTS);
  const pick = (r) => (lang !== "id" && r.tr && r.tr[lang]) || r.value;
  st.forEach((r) => (S[r.key] = pick(r)));
  ct.forEach((r) => (C[r.key] = pick(r)));
  // gambar yang kosong di database -> pakai gambar contoh bawaan (bukan siluet abu-abu)
  const IMG = { hero_image: "seed/hero-main.svg", hero_image2: "seed/hero-left.svg", hero_image3: "seed/hero-right.svg", about_image: "seed/about-practice.svg", why_image: "seed/why-us.svg", ab_image: "seed/about-practice.svg" };
  Object.entries(IMG).forEach(([k, v]) => { if (!C[k]) C[k] = v; });
}
export const hours = () => lines(S.hours).map((l) => { const [d, ...h] = l.split("|"); return [d.trim(), h.join("|").trim()]; });
export const phoneLinks = () => [S.phone, S.phone2].filter(Boolean).map((p, i) => html`${i ? raw(" / ") : ""}<a href="tel:${String(p).replace(/[\s-]/g, "")}">${p}</a>`);
export const waDigits = () => { let n = String(S.wa_number || "").replace(/\D/g, ""); if (n.startsWith("0")) n = "62" + n.slice(1); return n; };
export const waUrl = (msg) => `https://wa.me/${waDigits()}?text=${encodeURIComponent(msg ?? S.wa_message ?? "")}`;
export const mapLink = () => MAPS_SHARE_URL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(S.maps_query || S.address)}`;
export const mapEmbed = () => MAPS_EMBED_URL || `https://maps.google.com/maps?q=${encodeURIComponent(MAPS_LATLNG || "Klinik Fisioterapi Buah Hati Center, Banda Aceh")}&output=embed&z=17`;
export const siteBase = () => (S.site_url || location.origin).replace(/\/$/, "");

// ---------- komponen bersama
export const eyebrow = (x) => (x ? html`<span class="eyebrow">${x}</span>` : "");
export const btn = (text, url, kind = "dark", arrow = true) => (text ? html`<a class="btn btn-${kind}" href="${L(url)}">${text}${arrow ? icon("arrow") : ""}</a>` : "");
export const svcCard = (s) => html`<article class="svc-card tint-${s.color} reveal">
  <a class="svc-img" href="${L("/services")}#${s.slug}" tabindex="-1" aria-hidden="true"><img src="${mu(s.image)}" alt="" loading="lazy" width="640" height="520"></a>
  <div class="svc-body"><h3>${tx(s, "name")}</h3><p>${tx(s, "short")}</p>
  <a class="more" href="${L("/services")}#${s.slug}">${t("learn_more")}${icon("arrow")}</a></div></article>`;
export const artCard = (a, big = false) => html`<article class="art-card ${big ? "art-big" : ""} reveal">
  <a class="art-img" href="${L("/parent-guide/" + a.slug)}" tabindex="-1" aria-hidden="true"><img src="${mu(a.image)}" alt="" loading="lazy" width="640" height="520"></a>
  <div class="art-body"><div class="art-meta">${a.categories ? html`<span class="chip">${tx(a.categories, "name")}</span>` : ""}<time datetime="${a.published_at}">${fmtDate(a.published_at)}</time><span>${a.author || "Tim " + S.site_name}</span></div>
  <h3 aria-level="2"><a href="${L("/parent-guide/" + a.slug)}">${tx(a, "title")}</a></h3><p>${tx(a, "summary")}</p>
  <a class="more" href="${L("/parent-guide/" + a.slug)}">${t("read")}${icon("arrow")}</a></div></article>`;

// ---------- meta SEO
function setTag(sel, make, attrs) {
  let el = document.head.querySelector(sel);
  if (!el) { el = document.createElement(make); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}
export function setMeta({ title, desc, image, noindex, author, exact }) {
  const pg = document.documentElement.dataset.page;
  exact = exact || !!S[`seo_${pg}_title`];   // judul dari menu SEO dipakai apa adanya, tanpa tambahan nama situs
  title = S[`seo_${pg}_title`] || title; desc = S[`seo_${pg}_desc`] || desc;
  if (!author && S.og_image) image = mu(S.og_image);
  noindex = noindex || !!S.seo_noindex;
  const full = title ? (exact ? title : `${title} · ${S.site_name}`) : `${S.site_name} — ${S.site_tagline}`;
  document.title = full;
  const d = String(desc || S.meta_description || "").slice(0, 160), base = siteBase();
  const url = base + (location.pathname === "/" ? "/" : location.pathname);
  document.documentElement.lang = lang === "en" ? "en" : "id";
  setTag('meta[name="description"]', "meta", { name: "description", content: d });
  setTag('link[rel="canonical"]', "link", { rel: "canonical", href: url });
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((e) => e.remove());
  LANGS.forEach(([code]) => { const l = document.createElement("link"); l.rel = "alternate"; l.hreflang = code; l.href = base + (prefix(code) + (basePath === "/" ? "" : basePath) || "/"); document.head.appendChild(l); });
  const xd = document.createElement("link"); xd.rel = "alternate"; xd.hreflang = "x-default"; xd.href = base + (basePath === "/" ? "/" : basePath); document.head.appendChild(xd);
  const og = { "og:type": "website", "og:site_name": S.site_name, "og:title": full, "og:description": d, "og:locale": lang === "en" ? "en_US" : "id_ID", "og:url": url };
  if (image) og["og:image"] = /^https?:/.test(image) ? image : base + image;
  Object.entries(og).forEach(([p, v]) => setTag(`meta[property="${p}"]`, "meta", { property: p, content: v }));
  if (noindex) setTag('meta[name="robots"]', "meta", { name: "robots", content: "noindex" });
  if (author) {
    setTag('meta[name="author"]', "meta", { name: "author", content: author });
    setTag("script[data-article]", "script", { type: "application/ld+json", "data-article": "" });
    document.head.querySelector("script[data-article]").textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description: d, image: og["og:image"], author: { "@type": "Person", name: author }, mainEntityOfPage: url });
  }
  setTag('script[type="application/ld+json"]', "script", { type: "application/ld+json" });
  document.head.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "PhysicalTherapy", name: S.site_name, description: S.meta_description, telephone: S.phone, email: S.email || undefined, address: S.address, url: base });
}

// ---------- kerangka halaman: navbar + footer + tombol WhatsApp
const NAV = [["home", "/", "nav_home"], ["about", "/about", "nav_about"], ["services", "/services", "nav_services"], ["guide", "/parent-guide", "nav_guide"], ["contact", "/contact", "nav_contact"]];
const mark = (bg, accent) => `<svg class="brand-mark" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="13" fill="${bg}"/><circle cx="20" cy="20" r="12.5" fill="none" stroke="#FFD83D" stroke-width="2.2"/><path d="M20 28.5c-5.2-3.4-7.6-6.2-7.6-9a4.1 4.1 0 0 1 7.6-2 4.1 4.1 0 0 1 7.6 2c0 2.8-2.4 5.6-7.6 9z" fill="${accent}"/></svg>`;
const brandInner = (light) => raw((LOGO_URL ? `<span class="brand-logo-box"><img class="brand-logo" src="${esc(LOGO_URL)}" alt="${esc(S.site_name)}" width="46" height="46" decoding="async">${mark(light ? "#F7F4E9" : "#2455E8", "#FF7043")}</span>` : mark(light ? "#F7F4E9" : "#2455E8", "#FF7043")) + (LOGO_SHOW_TEXT || !LOGO_URL ? `<span class="brand-text"><b>${esc(S.site_name)}</b><small>${esc(S.site_tagline)}</small></span>` : ""));
export function shell(nav, main) {
  const hdr = html`<a class="skip" href="#main">${t("skip")}</a>
<header class="nav-wrap"><nav class="nav" aria-label="Main">
  <a class="brand" href="${L("/")}" aria-label="${S.site_name}">${brandInner(false)}</a>
  <ul class="nav-links" id="navlinks">
    ${NAV.map(([k, p, lb]) => html`<li><a href="${L(p)}" ${nav === k ? raw('aria-current="page"') : ""}>${t(lb)}</a></li>`)}
    <li class="nav-mobile-cta"><a class="btn btn-dark" href="${L("/contact")}#booking">${t("nav_book")}</a></li>
  </ul>
  <div class="nav-tools">
    <div class="lang" data-lang>
      <button class="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-label="${t("lang")}">${LANGS.find((x) => x[0] === lang)[1]}${raw('<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>')}</button>
      <ul class="lang-menu" role="menu">${LANGS.map(([code, short, name]) => html`<li><a role="menuitem" href="${switchUrl(code)}" hreflang="${code}" ${code === lang ? raw('aria-current="true"') : ""}><b>${short}</b> ${name}</a></li>`)}</ul>
    </div>
    <a class="btn btn-dark nav-cta" href="${L("/contact")}#booking">${t("nav_book")}</a>
    <button class="burger" type="button" aria-label="${t("menu")}" aria-controls="navlinks" aria-expanded="false">${icon("menu")}</button>
  </div></nav></header>`;
  const tel = String(S.phone || "").replace(/[\s-]/g, "");
  const ftr = html`<footer class="footer"><div class="wrap">
  <div class="foot-grid">
    <div><a class="brand brand-light" href="${L("/")}">${brandInner(true)}</a>
      <p class="foot-text">${c("footer_text")}</p>
      <div class="socials">${["instagram", "facebook", "tiktok", "youtube"].filter((k) => S[k]).map((k) => html`<a href="${S[k]}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`)}</div></div>
    <div><h4 aria-level="2">${t("menu")}</h4><ul>${NAV.map(([, p, lb]) => html`<li><a href="${L(p)}">${t(lb)}</a></li>`)}</ul></div>
    <div><h4 aria-level="2">${t("hours_h")}</h4><ul class="hours">${hours().map(([d, h]) => html`<li><span>${d}</span><b>${h}</b></li>`)}</ul></div>
    <div><h4 aria-level="2">${t("nav_contact")}</h4><ul class="contact-list"><li>${icon("map")}<span>${S.address}</span></li><li>${icon("phone")}<span>${phoneLinks()}</span></li>${S.email ? html`<li>${icon("mail")}<a href="mailto:${S.email}">${S.email}</a></li>` : ""}</ul></div>
  </div>
  <p class="foot-big" aria-hidden="true">${c("footer_big")}</p>
  <p class="foot-copy">© ${new Date().getFullYear()} ${S.site_name}. ${c("footer_copy")}</p></div></footer>`;
  document.body.className = "lang-" + lang;
  document.body.innerHTML = hdr.s + `<main id="main">${out(main)}</main>` + ftr.s;
}

export function notice(title, text) {
  document.body.innerHTML = `<main style="max-width:560px;margin:12vh auto;padding:0 20px;font-family:system-ui,sans-serif;line-height:1.6"><h1 style="font-size:1.5rem">${esc(title)}</h1><p>${text}</p></main>`;
}
