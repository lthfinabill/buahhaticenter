// Menggambar halaman publik dari data Supabase.
import * as K from "/js/core.js";
import { initFx } from "/js/fx.js";
import { initPuzzle } from "/js/notfound.js";
const { db, auth, lang, L, t, tx, c, S, html, raw, out, esc, icon, mu, tcat, lines, md, eyebrow, btn, svcCard, artCard, fmtDate, readMinutes, hours, waUrl, setMeta, shell, notice, qs, COLORS, configured } = K;

const { mapEmbed, mapLink } = K;
const page = document.documentElement.dataset.page || "home";

const ASK = { "keterlambatan-perkembangan-motorik": "Belum duduk, merangkak, atau jalan", "gangguan-tumbuh-kembang": "Cerebral palsy, down syndrome", "kelainan-postur": "Postur dan tulang belakang", "kelainan-bawaan-lahir": "Kelainan bawaan lahir", "gangguan-makan": "Sulit mengunyah dan menelan", "massage-bayi": "Pijat bayi", "terapi-batuk-pilek": "Batuk dan pilek" };
const getServices = () => db.from("services").select("*").order("sort_order").order("id");
const getTherapists = () => db.from("therapists").select("*").order("sort_order").order("id");
const getItems = (kind) => db.from("items").select("*").eq("kind", kind).order("sort_order").order("id");
const getArticles = (preview) => { let q = db.from("articles").select("*,categories(name,slug,tr)").order("published_at", { ascending: false }).order("id", { ascending: false }); if (!preview) q = q.eq("status", "published"); return q; };

// ===================================================== HALAMAN
const pages = {
  async home() {
    const [services, therapists, why, arts, testi] = await Promise.all([getServices(), getTherapists(), getItems("why"), getArticles(), getItems("testimonial")]);
    const steps = await getItems("approach");
    const sv = services.filter((s) => s.featured), articles = arts.slice(0, 3);
    setMeta({ title: "", image: mu(c("hero_image")) });
    return ["home", html`
<section class="hero"><div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      ${c("hero_badge") ? html`<span class="badge"><i></i>${c("hero_badge")}</span>` : ""}
      <h1>${c("hero_title")} <span class="mark">${c("hero_accent")}</span></h1>
      <p class="lead">${c("hero_text")}</p>
      <div class="hero-cta">${btn(c("hero_cta1_text"), c("hero_cta1_url"), "dark")}${btn(c("hero_cta2_text"), c("hero_cta2_url"), "ghost", false)}</div>
    </div>
    <div class="hero-art">
      <figure class="polaroid p-left"><img src="${mu(c("hero_image2"))}" alt="" width="640" height="520"></figure>
      <figure class="polaroid p-main"><img src="${mu(c("hero_image"))}" alt="${c("hero_caption")}" width="640" height="520" fetchpriority="high"><figcaption>${c("hero_caption")}</figcaption></figure>
      <figure class="polaroid p-right"><img src="${mu(c("hero_image3"))}" alt="" width="640" height="520"></figure>
      <span class="spark s1"></span><span class="spark s2"></span><span class="spark s3"></span>
    </div></div></section>
<section class="ask"><div class="wrap ask-grid">
  <div><h2>${lang === "en" ? "What is your child working on?" : "Si kecil sedang butuh bantuan apa?"}</h2>
  <p>${lang === "en" ? "Pick the closest one to see the related service." : "Pilih yang paling mendekati, lalu lihat layanan yang sesuai."}</p>
  <div class="ask-picks">${services.map((s, i) => html`<button type="button" class="pebble" aria-pressed="${i ? "false" : "true"}" data-ask="${i}">${(lang === "id" && ASK[s.slug]) || tx(s, "name")}</button>`)}</div></div>
  <div class="ask-answer" aria-live="polite">${services.map((s, i) => html`<article data-answer="${i}" ${i ? raw("hidden") : ""}><img src="${mu(s.image)}" alt="" loading="lazy" width="640" height="520"><h3>${tx(s, "name")}</h3><p>${tx(s, "short")}</p>
    <div class="ask-cta"><a class="btn btn-dark" href="${waUrl("Halo Buah Hati Center, saya ingin bertanya tentang " + s.name + " untuk anak saya.")}" target="_blank" rel="noopener">${lang === "en" ? "Ask on WhatsApp" : "Tanya lewat WhatsApp"}</a><a class="more" href="${L("/services")}#${s.slug}">${t("learn_more")}</a></div></article>`)}</div>
</div></section>

<section class="section"><div class="wrap panel panel-cream split">
  <div class="split-art reveal"><div class="art-frame"><img src="${mu(c("about_image"))}" alt="" loading="lazy" width="640" height="520"></div>
    ${therapists.length ? html`<a class="team-chip" href="${L("/about")}#therapists" aria-label="${t("team")}"><span class="avatars">${therapists.slice(0, 4).map((th) => html`<img src="${mu(th.photo)}" alt="" loading="lazy" width="80" height="88">`)}</span><b>${t("team")}</b></a>` : ""}</div>
  <div class="split-copy reveal">${eyebrow(c("about_eyebrow"))}<h2>${c("about_title")}</h2><p>${c("about_text")}</p><p>${c("about_text2")}</p>${btn(c("about_btn_text"), c("about_btn_url"), "dark")}</div>
</div></section>

<section class="section tight hscroll"><div class="wrap">
  <header class="sec-head center reveal">${eyebrow(c("services_eyebrow"))}<h2>${c("services_title")}</h2><p>${c("services_text")}</p></header>
  <div class="svc-grid">${sv.map(svcCard)}</div>
  <div class="center mt">${btn(c("services_btn_text"), c("services_btn_url"), "ghost")}</div>
</div></section>

<section class="story"><div class="wrap"><h2>${lang === "en" ? "How we walk with your child" : "Langkah kami mendampingi si kecil"}</h2>
  <div class="story-bar"><i></i></div>
  <ol class="story-list">${steps.map((s, i) => html`<li class="story-step"><span>${i + 1}</span><h3>${tx(s, "title")}</h3><p>${tx(s, "body")}</p></li>`)}</ol></div></section>

<section class="section"><div class="wrap panel panel-mint">
  <div class="why-grid">
    <div class="why-intro reveal">${eyebrow(c("why_eyebrow"))}<h2>${c("why_title")}</h2><p>${c("why_text")}</p><div class="why-art"><img src="${mu(c("why_image"))}" alt="" loading="lazy" width="640" height="520"></div></div>
    <ul class="why-list">${why.map((w, i) => html`<li class="why-item reveal"><span class="ico ico-${i % 4}">${icon(w.extra || "star")}</span><div><h3>${tx(w, "title")}</h3><p>${tx(w, "body")}</p></div></li>`)}</ul>
  </div>
  ${c("why_quote") ? html`<blockquote class="big-quote reveal">${raw('<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M0 56V30C0 12 10 2 28 0v10C19 12 14 17 14 26h14v30H0zm36 0V30c0-18 10-28 28-30v10c-9 2-14 7-14 16h14v30H36z" fill="currentColor"/></svg>')}<p>${c("why_quote")}</p></blockquote>` : ""}
</div></section>

<section class="section tight"><div class="wrap">
  <header class="sec-head row reveal"><div>${eyebrow(c("guide_eyebrow"))}<h2>${c("guide_title")}</h2><p>${c("guide_text")}</p></div>${btn(c("guide_btn_text"), c("guide_btn_url"), "ghost")}</header>
  ${articles.length ? html`<div class="art-grid">${artCard(articles[0], true)}<div class="art-side">${articles.slice(1).map((a) => artCard(a))}</div></div>` : ""}
</div></section>

${testi.length ? html`<section class="section"><div class="wrap panel panel-lav testi">
  <header class="sec-head center reveal">${eyebrow(c("testi_eyebrow"))}<h2>${c("testi_title")}</h2></header>
  <div class="slider" data-slider><div class="slides">${testi.map((r, i) => html`<figure class="slide" ${i ? raw('aria-hidden="true"') : ""}>
    <div class="stars" role="img" aria-label="${r.num} ${t("stars")}">${[0, 1, 2, 3, 4].map((k) => raw(`<svg viewBox="0 0 24 24" class="${k < r.num ? "on" : ""}"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`))}</div>
    <blockquote>“${tx(r, "body")}”</blockquote><figcaption><span class="av">${(r.title || "").slice(0, 1)}</span><b>${r.title}</b><small>${tx(r, "extra")}</small></figcaption></figure>`)}</div>
    <div class="slider-ctl"><button type="button" data-prev aria-label="${t("testi_prev")}">${icon("arrow-left")}</button><div class="dots" role="tablist">${testi.map((r, i) => raw(`<i role="tab" ${i ? "" : 'class="on"'}></i>`))}</div><button type="button" data-next aria-label="${t("testi_next")}">${icon("arrow")}</button></div>
  </div></div></section>` : ""}

<section class="section"><div class="wrap cta reveal"><span class="spark s1"></span><span class="spark s2"></span>
  <h2>${c("cta_title")}</h2><p>${c("cta_text")}</p>
  <div class="hero-cta center">${c("cta_btn1_text") ? html`<a class="btn btn-wa" href="${waUrl()}" target="_blank" rel="noopener">${icon("whatsapp")}${c("cta_btn1_text")}</a>` : ""}${btn(c("cta_btn2_text"), c("cta_btn2_url"), "light")}</div>
</div></section>`];
  },

  async about() {
    const [therapists, mission, approach, creds] = await Promise.all([getTherapists().eq("published", true), getItems("mission"), getItems("approach"), getItems("credential")]);
    setMeta({ title: c("ab_title"), desc: c("ab_intro"), image: mu(c("ab_image")) });
    const groups = {}; creds.forEach((r) => (groups[r.extra || "Sertifikasi"] ||= []).push(r));
    return ["about", html`
<section class="page-hero"><div class="blob b1"></div><div class="blob b3"></div><div class="wrap split">
  <div class="split-copy">${eyebrow(c("ab_eyebrow"))}<h1>${c("ab_title")}</h1><p class="lead">${c("ab_intro")}</p><p>${c("ab_intro2")}</p></div>
  <div class="split-art"><div class="art-frame"><img src="${mu(c("ab_image"))}" alt="" width="640" height="520" fetchpriority="high"></div></div></div></section>
<section class="section tight"><div class="wrap two-cards">
  <article class="note tint-butter reveal"><h2>${c("vision_title")}</h2><p>${c("vision")}</p></article>
  <article class="note tint-peach reveal"><h2>${c("mission_title")}</h2><ul class="checks">${mission.map((m) => html`<li>${icon("check")}<span>${tx(m, "title")}</span></li>`)}</ul></article>
</div></section>
${approach.length ? html`<section class="section tight"><div class="wrap"><header class="sec-head center reveal"><h2>${c("approach_title")}</h2><p>${c("approach_text")}</p></header>
  <ol class="steps">${approach.map((a, i) => html`<li class="reveal"><span class="num">${i + 1}</span><h3>${tx(a, "title")}</h3><p>${tx(a, "body")}</p></li>`)}</ol></div></section>` : ""}
<section class="section" id="therapists"><div class="wrap"><header class="sec-head center reveal"><h2>${c("th_title")}</h2><p>${c("th_text")}</p></header>
  <div class="th-grid">${therapists.map((th, i) => html`<article class="th-card reveal tint-${COLORS[i % 6]}"><img src="${mu(th.photo)}" alt="${th.name}" loading="lazy" width="400" height="440">
    <div class="th-info"><h3>${th.name}</h3><p class="role">${tx(th, "title")}</p><p class="spec">${tx(th, "specialty")}</p><p class="bio">${tx(th, "bio")}</p>
    <button class="btn btn-ghost sm" type="button" data-open="th-${th.id}">${t("profile")}${icon("arrow")}</button></div></article>`)}</div></div></section>
${therapists.map((th, i) => html`<dialog class="th-dialog" id="th-${th.id}" aria-label="${th.name}">
  <form method="dialog"><button class="x" aria-label="${t("close")}">${icon("close")}</button></form>
  <div class="dlg-head tint-${COLORS[i % 6]}"><img src="${mu(th.photo)}" alt="" width="120" height="132"><div><h3>${th.name}</h3><p class="role">${tx(th, "title")}</p><p class="spec">${tx(th, "specialty")}</p></div></div>
  <div class="dlg-body"><p>${tx(th, "bio")}</p>
  ${[["education", "education"], ["experience", "experience"], ["certifications", "certs"]].map(([k, lb]) => th[k] ? html`<h4>${t(lb)}</h4><ul class="dot-list">${lines(th[k]).map((l) => html`<li>${l}</li>`)}</ul>` : "")}
  <a class="btn btn-dark" href="${L("/contact")}#booking">${t("nav_book")}${icon("arrow")}</a></div></dialog>`)}
${creds.length ? html`<section class="section tight"><div class="wrap panel panel-cream"><header class="sec-head center reveal"><h2>${c("cr_title")}</h2><p>${c("cr_text")}</p></header>
  <div class="cred-grid">${Object.entries(groups).map(([cat, rows]) => html`<div class="cred-col reveal"><h3>${tcat(cat)}</h3><ul>${rows.map((r) => html`<li><b>${tx(r, "title")}</b><span>${tx(r, "body")}</span></li>`)}</ul></div>`)}</div></div></section>` : ""}`];
  },

  async services() {
    const services = (await getServices().eq("published", true));
    setMeta({ title: c("sv_title"), desc: c("sv_text") });
    return ["services", html`
<section class="page-hero compact"><div class="blob b2"></div><div class="wrap center">${eyebrow(c("sv_eyebrow"))}<h1>${c("sv_title")}</h1><p class="lead">${c("sv_text")}</p>
  <nav class="pills" aria-label="${t("nav_services")}">${services.map((s) => html`<a href="#${s.slug}">${tx(s, "name")}</a>`)}</nav></div></section>
<section class="section tight"><div class="wrap svc-list">${services.map((s, i) => html`<article class="svc-row tint-${s.color} ${i % 2 ? "flip" : ""} reveal" id="${s.slug}">
  <div class="svc-row-img"><img src="${mu(s.image)}" alt="" loading="lazy" width="640" height="520"></div>
  <div class="svc-row-body"><span class="chip">${String(i + 1).padStart(2, "0")}</span><h2>${tx(s, "name")}</h2><p class="lead-sm">${tx(s, "short")}</p>
  <h4>${t("goal")}</h4><p>${tx(s, "goal")}</p>
  ${s.suitable ? html`<h4>${t("suitable")}</h4><ul class="checks">${lines(tx(s, "suitable")).map((l) => html`<li>${icon("check")}<span>${l}</span></li>`)}</ul>` : ""}
  <div class="facts">${s.age_range ? html`<span>${icon("users")}<small>${t("age")}</small><b>${tx(s, "age_range")}</b></span>` : ""}${s.duration ? html`<span>${icon("clock")}<small>${t("duration")}</small><b>${tx(s, "duration")}</b></span>` : ""}</div>
  <a class="btn btn-dark" href="${L("/contact")}?layanan=${s.id}#booking">${t("book_service")}${icon("arrow")}</a></div></article>`)}</div></section>
<section class="section"><div class="wrap cta reveal"><span class="spark s1"></span><span class="spark s2"></span><h2>${c("sv_note_title")}</h2><p>${c("sv_note_text")}</p>
  <div class="hero-cta center"><a class="btn btn-wa" href="${waUrl()}" target="_blank" rel="noopener">${icon("whatsapp")}${t("wa_chat")}</a><a class="btn btn-light" href="${L("/contact")}#booking">${t("nav_book")}${icon("arrow")}</a></div></div></section>`];
  },

  async guide() {
    const [arts, cats] = await Promise.all([getArticles(), db.from("categories").select("*").order("name")]);
    const cat = qs.get("kategori") || "", term = (qs.get("q") || "").trim().toLowerCase();
    let list = arts;
    if (cat) list = list.filter((a) => a.categories && a.categories.slug === cat);
    if (term) list = list.filter((a) => (tx(a, "title") + " " + tx(a, "summary") + " " + tx(a, "body")).toLowerCase().includes(term));
    const n = (k) => arts.filter((a) => a.categories && a.categories.slug === k.slug).length;
    const lq = (extra) => { const p = new URLSearchParams(); if (extra.kategori) p.set("kategori", extra.kategori); if (qs.get("q")) p.set("q", qs.get("q")); const s = p.toString(); return L("/parent-guide") + (s ? "?" + s : ""); };
    setMeta({ title: c("pg_title"), desc: c("pg_text"), noindex: !!(cat || term) });
    return ["guide", html`
<section class="page-hero compact"><div class="blob b3"></div><div class="wrap center">${eyebrow(c("pg_eyebrow"))}<h1>${c("pg_title")}</h1><p class="lead">${c("pg_text")}</p>
  <form class="search" role="search" action="${L("/parent-guide")}" method="get">${cat ? raw(`<input type="hidden" name="kategori" value="${esc(cat)}">`) : ""}${icon("search")}<input type="search" name="q" value="${qs.get("q") || ""}" placeholder="${t("search_ph")}" aria-label="${t("search")}"><button class="btn btn-dark sm" type="submit">${t("search")}</button></form></div></section>
<section class="section tight"><div class="wrap">
  <nav class="pills" aria-label="${t("categories")}"><a href="${lq({})}" ${!cat ? raw('aria-current="true"') : ""}>${t("all")}</a>
  ${cats.filter((k) => n(k)).map((k) => html`<a href="${lq({ kategori: k.slug })}" ${cat === k.slug ? raw('aria-current="true"') : ""}>${tx(k, "name")} <small>${n(k)}</small></a>`)}</nav>
  ${list.length ? html`<div class="art-list">${list.map((a, i) => artCard(a, i === 0 && !cat && !term))}</div>` : html`<p class="empty">${t("no_articles")}</p>`}
</div></section>`];
  },

  async article() {
    const slug = decodeURIComponent(location.pathname.split("/").filter(Boolean).pop() || "");
    const preview = qs.has("preview") && !!auth.user;
    const arts = await getArticles(preview), i = arts.findIndex((a) => a.slug === slug);
    if (i < 0) return pages.notfound();
    const a = arts[i], live = a.status === "published";
    const pub = arts.filter((x) => x.status === "published"), j = pub.findIndex((x) => x.id === a.id);
    const next_a = j > 0 ? pub[j - 1] : null, prev_a = j >= 0 && j < pub.length - 1 ? pub[j + 1] : null;   // diurutkan terbaru -> terlama
    const related = pub.filter((x) => x.id !== a.id && a.category_id && x.category_id === a.category_id).slice(0, 3);
    setMeta({ title: a.seo_title || tx(a, "title"), desc: a.seo_description || tx(a, "summary"), image: mu(a.image), noindex: !live || !!a.noindex, author: a.author || "Tim " + S.site_name });
    return ["guide", html`
<article class="article">${!live ? html`<div class="preview-note">${t("preview_note")}</div>` : ""}
<header class="art-head"><div class="wrap narrow"><a class="back" href="${L("/parent-guide")}">${icon("arrow-left")}${t("back_guide")}</a>
  <div class="art-meta">${a.categories ? html`<a class="chip" href="${L("/parent-guide")}?kategori=${a.categories.slug}">${tx(a.categories, "name")}</a>` : ""}<time datetime="${a.published_at}">${t("published")} ${fmtDate(a.published_at)}</time><span>· ${readMinutes(tx(a, "body"))} ${t("min_read")}</span><span>· ${lang === "en" ? "By" : "Oleh"} ${a.author || "Tim " + S.site_name}</span></div>
  <h1>${tx(a, "title")}</h1><p class="lead">${tx(a, "summary")}</p></div></header>
<div class="wrap narrow"><figure class="art-cover"><img src="${mu(a.image)}" alt="" width="640" height="520" fetchpriority="high"></figure>
  <div class="prose">${raw(md(tx(a, "body")))}</div><p class="disclaimer">${c("pg_disclaimer")}</p>
  <div class="art-cta"><a class="btn btn-wa" href="${waUrl()}" target="_blank" rel="noopener">${icon("whatsapp")}${t("wa_chat")}</a><a class="btn btn-ghost" href="${L("/contact")}#booking">${t("nav_book")}${icon("arrow")}</a></div>
  ${prev_a || next_a ? html`<nav class="pager" aria-label="${t("nav_guide")}">${prev_a ? html`<a href="${L("/parent-guide/" + prev_a.slug)}" rel="prev"><small>${icon("arrow-left")}${t("prev")}</small><b>${tx(prev_a, "title")}</b></a>` : raw("<span></span>")}${next_a ? html`<a class="r" href="${L("/parent-guide/" + next_a.slug)}" rel="next"><small>${t("next")}${icon("arrow")}</small><b>${tx(next_a, "title")}</b></a>` : ""}</nav>` : ""}
</div>
${related.length ? html`<section class="section tight"><div class="wrap"><h2 class="rel-h">${t("related")}</h2><div class="art-list three">${related.map((r) => artCard(r))}</div></div></section>` : ""}
</article>`];
  },

  async contact() {
    const services = await getServices().eq("published", true);
    setMeta({ title: c("ct_title"), desc: c("ct_text") });
    const tel = String(S.phone || "").replace(/[\s-]/g, ""), mq = encodeURIComponent(S.maps_query || S.address);
    const pre = qs.get("layanan");
    return ["contact", html`
<section class="page-hero compact"><div class="blob b1"></div><div class="wrap center">${eyebrow(c("ct_eyebrow"))}<h1>${c("ct_title")}</h1><p class="lead">${c("ct_text")}</p>
  <a class="btn btn-wa big" href="${waUrl()}" target="_blank" rel="noopener">${icon("whatsapp")}${t("wa_chat")}</a></div></section>
<section class="section tight"><div class="wrap contact-grid"><div class="info-col">
  <article class="info-card tint-butter reveal"><span class="ico">${icon("map")}</span><div><h3>${t("address")}</h3><p>${S.address}</p><a class="more" href="${mapLink()}" target="_blank" rel="noopener">${t("open_maps")}${icon("arrow")}</a></div></article>
  <article class="info-card tint-mint reveal"><span class="ico">${icon("clock")}</span><div><h3>${t("hours_h")}</h3><ul class="hours">${hours().map(([d, h]) => html`<li><span>${d}</span><b>${h}</b></li>`)}</ul></div></article>
  <article class="info-card tint-lav reveal"><span class="ico">${icon("phone")}</span><div><h3>${t("nav_contact")}</h3><p>${K.phoneLinks()}${S.email ? html`<br><a href="mailto:${S.email}">${S.email}</a>` : ""}</p>
    <div class="socials dark">${["instagram", "facebook", "tiktok", "youtube"].filter((k) => S[k]).map((k) => html`<a href="${S[k]}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`)}</div></div></article>
</div>
<div class="form-card reveal" id="booking"><h2>${c("bk_title")}</h2><p>${t("bk_wa_text")}</p>
  <form id="booking-form" novalidate>
    <div class="hp" aria-hidden="true"><label>Website<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="f-row"><label>${t("f_parent")}<input name="name" required maxlength="100" autocomplete="name"><em></em></label><label>${t("f_phone")}<input name="phone" type="tel" required maxlength="30" autocomplete="tel" inputmode="tel" placeholder="08xx xxxx xxxx"><em></em></label></div>
    <div class="f-row"><label>${t("f_child")}<input name="child_name" required maxlength="100"><em></em></label><label>${t("f_age")}<input name="child_age" required maxlength="40" placeholder="${t("f_age_ph")}"><em></em></label></div>
    <div class="f-row"><label>${t("f_service")}<select name="service"><option value="">${t("f_choose")}</option>${services.map((s) => html`<option value="${tx(s, "name")}" ${pre === String(s.id) ? raw("selected") : ""}>${tx(s, "name")}</option>`)}</select></label><label>${t("f_date")}<input name="preferred_date" type="date"></label></div>
    <label>${t("f_note")}<textarea name="message" rows="4" maxlength="1500"></textarea></label>
    <button class="btn btn-dark big" type="submit" data-sending="${t("f_sending")}">${t("f_send")}${icon("arrow")}</button>
    <p class="fine">${t("f_priv")}</p><p class="form-err" role="alert" hidden data-msg="${t("f_err")}"></p></form>
  <div class="form-ok" hidden><span class="ok-ico">${icon("check")}</span><h3>${t("f_ok_title")}</h3><p>${t("f_ok_text")}</p><a class="btn btn-wa big" id="wa-next" href="${waUrl()}" target="_blank" rel="noopener">${icon("whatsapp")}${t("f_ok_btn")}</a></div>
</div></div></section>
<section class="section"><div class="wrap"><div class="map-card reveal"><iframe title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapEmbed()}" allowfullscreen></iframe></div><div class="map-open"><a class="btn btn-ghost" href="${mapLink()}" target="_blank" rel="noopener">${icon("map")}${t("open_maps")}</a></div></div></section>`];
  },

  async notfound() {
    setMeta({ title: t("nf_title"), noindex: true });
    const en = lang === "en";
    return ["", html`<section class="nf"><div class="wrap nf-grid">
  <div><p class="nf-code">404</p><h1>${en ? "Peekaboo! This page is hiding" : "Cilukba! Halamannya sedang sembunyi"}</h1>
  <p class="lead">${en ? "The link may be wrong or the page has moved. Play a little, or go straight to where you need." : "Mungkin tautannya keliru atau halamannya sudah pindah. Main sebentar, atau langsung ke halaman yang Bunda dan Ayah cari."}</p>
  <div class="nf-links"><a class="btn btn-dark" href="${L("/")}">${t("go_home")}</a><a class="btn btn-ghost" href="${L("/services")}">${t("nav_services")}</a><a class="btn btn-ghost" href="${L("/contact")}">${t("nav_contact")}</a></div></div>
  <div class="nf-play"><h2>${en ? "Help put the heart back together" : "Bantu susun hatinya lagi"}</h2><div class="nf-board"></div><p class="nf-status" role="status">${en ? "Drag or tap each piece." : "Geser atau ketuk tiap potongan."}</p></div>
</div></section>`];
  },
};

// ===================================================== PERILAKU (menu, slider, dialog, form)
const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const ERR = {
  id: { name: "Nama wajib diisi.", phone: "Nomor WhatsApp/telepon tidak valid.", child_name: "Nama anak wajib diisi.", child_age: "Usia anak wajib diisi." },
  en: { name: "Please enter your name.", phone: "Please enter a valid phone number.", child_name: "Please enter your child's name.", child_age: "Please enter your child's age." },
  ace: { name: "Peugah nama gata.", phone: "Nomor telepon hana sah.", child_name: "Peugah nama aneuk.", child_age: "Peugah umue aneuk." },
};
function behaviours() {
  const burger = $(".burger"), links = $("#navlinks");
  burger && burger.addEventListener("click", () => burger.setAttribute("aria-expanded", links.classList.toggle("open")));
  $$("#navlinks a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));
  const lg = $("[data-lang]");
  if (lg) {
    const lb = $(".lang-btn", lg);
    lb.addEventListener("click", (e) => { e.stopPropagation(); lb.setAttribute("aria-expanded", lg.classList.toggle("open")); });
    document.addEventListener("click", (e) => { if (!lg.contains(e.target)) { lg.classList.remove("open"); lb.setAttribute("aria-expanded", "false"); } });
    document.addEventListener("keydown", (e) => e.key === "Escape" && lg.classList.remove("open"));
  }
  const rev = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    rev.forEach((el) => io.observe(el));
  } else rev.forEach((el) => el.classList.add("in"));
  $$("[data-open]").forEach((b) => b.addEventListener("click", () => { const d = document.getElementById(b.dataset.open); d && d.showModal && d.showModal(); }));
  $$("dialog.th-dialog").forEach((d) => d.addEventListener("click", (e) => e.target === d && d.close()));
  $$("[data-slider]").forEach((s) => {
    const slides = $$(".slide", s), dots = $$(".dots i", s); let i = 0, timer;
    const go = (n) => { i = (n + slides.length) % slides.length; slides.forEach((el, k) => { el.classList.toggle("on", k === i); el.setAttribute("aria-hidden", k !== i); }); dots.forEach((d, k) => d.classList.toggle("on", k === i)); };
    const auto = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(i + 1), 7000); };
    $("[data-prev]", s).addEventListener("click", () => { go(i - 1); auto(); });
    $("[data-next]", s).addEventListener("click", () => { go(i + 1); auto(); });
    dots.forEach((d, k) => d.addEventListener("click", () => { go(k); auto(); }));
    s.addEventListener("mouseenter", () => clearInterval(timer)); s.addEventListener("mouseleave", auto); go(0); auto();
  });
  const form = $("#booking-form");
  if (form) form.addEventListener("submit", submitBooking);
  if (location.hash.length > 1) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); el && el.scrollIntoView(); }
}

async function submitBooking(e) {
  e.preventDefault();
  const form = e.target, err = $(".form-err", form), ok = $(".form-ok");
  $$("label", form).forEach((l) => { l.classList.remove("invalid"); const em = $("em", l); if (em) em.textContent = ""; });
  err.hidden = true;
  const v = (k) => String(form.elements[k].value || "").trim();
  const d = { name: v("name").slice(0, 100), phone: v("phone").slice(0, 30), child_name: v("child_name").slice(0, 100), child_age: v("child_age").slice(0, 40), service: v("service").slice(0, 120), preferred_date: v("preferred_date").slice(0, 30), message: v("message").slice(0, 1500) };
  const errs = {};
  if (d.name.length < 2) errs.name = 1;
  if (d.phone.replace(/\D/g, "").length < 8) errs.phone = 1;
  if (!d.child_name) errs.child_name = 1;
  if (!d.child_age) errs.child_age = 1;
  if (Object.keys(errs).length) {
    Object.keys(errs).forEach((k) => { const l = form.elements[k].closest("label"); l.classList.add("invalid"); $("em", l).textContent = ERR[lang][k]; });
    $(".invalid input", form).focus(); return;
  }
  // Pesan disusun dari isi form lalu dibuka di WhatsApp (tidak disimpan ke server).
  const T = lang === "en"
    ? { hi: "Hello Buah Hati Center 👋", ask: "I'd like to book a physiotherapy consultation for my child.", name: "Parent's name", phone: "WhatsApp number", child: "Child's name", age: "Child's age", svc: "Service", date: "Preferred date", note: "Notes", bye: "Thank you!" }
    : { hi: "Halo Buah Hati Center 👋", ask: "Saya ingin booking konsultasi fisioterapi untuk anak saya.", name: "Nama orang tua", phone: "No. WhatsApp", child: "Nama anak", age: "Usia anak", svc: "Layanan", date: "Jadwal diinginkan", note: "Catatan", bye: "Terima kasih!" };
  const text = [T.hi, T.ask, "", `${T.name}: ${d.name}`, `${T.phone}: ${d.phone}`, `${T.child}: ${d.child_name}`, `${T.age}: ${d.child_age}`,
    d.service ? `${T.svc}: ${d.service}` : null, d.preferred_date ? `${T.date}: ${fmtDate(d.preferred_date)}` : null, d.message ? `${T.note}: ${d.message}` : null, "", T.bye].filter((x) => x !== null).join("\n");
  const url = waUrl(text);
  $("#wa-next").href = url;
  form.hidden = true; ok.hidden = false; ok.scrollIntoView({ behavior: "smooth", block: "center" });
  window.open(url, "_blank", "noopener");
}

// perpindahan halaman: tutup halus dulu, baru pindah
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute("download")) return;
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || u.pathname.startsWith("/admin") || (u.pathname === location.pathname && u.search === location.search)) return;
  e.preventDefault();
  document.documentElement.classList.remove("ready");
  setTimeout(() => { location.href = u.href; }, 220);
});
addEventListener("pageshow", (e) => { if (e.persisted) document.documentElement.classList.add("ready"); });   // tombol "kembali"

// ===================================================== JALANKAN
(async () => {
  if (!configured) {
    return notice("Website belum terhubung ke Supabase", "Buka file <code>js/config.js</code>, isi <code>SUPABASE_URL</code> dan <code>SUPABASE_ANON_KEY</code> dengan data dari proyek Supabase Anda (lihat PANDUAN.md), lalu muat ulang halaman ini.");
  }
  try {
    await K.loadBase();
    const [nav, main] = await (pages[page] || pages.notfound)();
    shell(nav, main);
    behaviours();
    initPuzzle(lang === "en");
    initFx();
  } catch (e) {
    console.error(e);
    notice("Maaf, data belum bisa dimuat", `Silakan muat ulang halaman. Jika Anda pemilik situs: pastikan SQL <code>supabase/setup.sql</code> sudah dijalankan dan isi <code>js/config.js</code> benar.<br><small>${esc(e.message || e)}</small>`);
  }
})().finally(() => document.documentElement.classList.add("ready"));
