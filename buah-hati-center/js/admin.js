// Panel admin (satu halaman, rute berbasis #). Semua data lewat Supabase; keamanan dijaga Row Level Security.
import { db, auth, storage, configured } from "/js/db.js";
import { html, raw, out, esc, icon, md, mu } from "/js/core.js";
import { CONTENT_PAGES, ITEM_KINDS, ICON_NAMES, CRED_CATEGORIES, SETTINGS_DEFAULTS, CONTENT_DEFAULTS, TRANSLATABLE, FIELD_LABEL, AREA_FIELDS, COLORS } from "/js/schema.js";

const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const LANGN = { id: "Indonesia", en: "English", ace: "Basa Acèh" };
const COLOR_LABEL = { mint: "Mint", peach: "Peach", lav: "Lavender", butter: "Butter", sky: "Sky", rose: "Rose" };
const root = $("#root");
const today = () => new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------- util
function toast(msg, err) { const t = $("#toast"); t.textContent = msg; t.className = "toast show" + (err ? " err" : ""); clearTimeout(toast.t); toast.t = setTimeout(() => (t.className = "toast"), 3600); }
const errMsg = (e) => /row-level security|permission denied|violates row/i.test(e.message || "") ? "Akun ini belum terdaftar sebagai admin (cek tabel admins di Supabase)." : (e.message || "Terjadi kesalahan");
const slugify = (s) => String(s).normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/&/g, " dan ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "item";
const uniqueSlug = (base, taken) => { let s = base, n = 2; while (taken.includes(s)) s = `${base}-${n++}`; return s; };
const trunc = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const fd = (form) => Object.fromEntries(new FormData(form).entries());
const q = new URLSearchParams();
function hashInfo() { const h = location.hash.replace(/^#\/?/, ""); const [path, query = ""] = h.split("?"); return { parts: path.split("/").filter(Boolean), q: new URLSearchParams(query) }; }
const go = (h) => { location.hash = h; };
const isImg = (f) => f.type.startsWith("image/");

async function guard(fn) {
  try { return await fn(); } catch (e) {
    if (e.status === 401 || /jwt/i.test(e.message || "")) { auth.logout(); toast("Sesi berakhir, silakan masuk lagi.", true); return showLogin(); }
    console.error(e); toast(errMsg(e), true);
  }
}

// ---------------------------------------------------------------- komponen
const imageField = (name, value, label, hint = "") => html`<div class="imgfield" data-imgfield><span class="lbl">${label}</span><div class="imgrow">
  <img class="thumb" src="${mu(value)}" alt=""><div class="imgctl"><input type="hidden" name="${name}" value="${value || ""}">
  <div class="btnrow"><button type="button" class="btn sm" data-pick>Pilih / unggah gambar</button><button type="button" class="btn sm ghost" data-clear>Kosongkan</button></div>
  <small class="fname">${value || "Belum ada gambar"}</small>${hint ? html`<small>${hint}</small>` : ""}</div></div></div>`;

function trPanel(entity, row, trs) {
  const fields = TRANSLATABLE[entity], codes = ["en", "ace"];
  return html`<section class="card trcard"><h3>Terjemahan</h3>
  <p class="hint">Kosongkan kolom bila ingin memakai teks Indonesia. Terjemahan Basa Acèh bawaan adalah draf awal, sebaiknya ditinjau penutur asli.</p>
  <div class="tabs" data-tabs>${codes.map((c, i) => html`<button type="button" class="tab ${i ? "" : "on"}" data-tab="${c}">${LANGN[c]}</button>`)}</div>
  ${codes.map((c, i) => html`<div class="tabpane ${i ? "" : "on"}" data-pane="${c}">${fields.map((f) => html`<label class="field"><span class="lbl">${FIELD_LABEL[f]}</span>
    ${AREA_FIELDS.includes(f) ? html`<textarea name="tr__${c}__${f}" rows="${f === "body" ? 12 : 3}" class="${f === "body" ? "mono" : ""}" placeholder="${trunc(row && row[f], 90)}">${(trs[c] || {})[f] || ""}</textarea>` : html`<input name="tr__${c}__${f}" value="${(trs[c] || {})[f] || ""}" placeholder="${trunc(row && row[f], 90)}">`}</label>`)}</div>`)}</section>`;
}
function readTr(form, entity) {
  const tr = {};
  for (const c of ["en", "ace"]) for (const f of TRANSLATABLE[entity]) { const v = (form.elements[`tr__${c}__${f}`]?.value || "").trim(); if (v) (tr[c] ||= {})[f] = v; }
  return tr;
}
const seg = (base, cur) => html`<div class="seg" role="tablist" aria-label="Bahasa">${["id", "en", "ace"].map((c) => html`<a href="#/${base}${base.includes("?") ? "&" : "?"}lang=${c}" class="${cur === c ? "on" : ""}">${LANGN[c]}</a>`)}</div>`;

// urutan: tukar posisi lalu nomori ulang sort_order
async function move(table, rows, id, dir) {
  const i = rows.findIndex((r) => r.id === id), j = i + dir;
  if (j < 0 || j >= rows.length) return;
  const arr = rows.slice(); [arr[i], arr[j]] = [arr[j], arr[i]];
  await Promise.all(arr.map((r, k) => (r.sort_order === k ? null : db.from(table).update({ sort_order: k }).eq("id", r.id))).filter(Boolean));
}
const nextOrder = (rows) => rows.reduce((m, r) => Math.max(m, r.sort_order + 1), 0);

// ---------------------------------------------------------------- kerangka
const NAVS = [["overview", "Overview", "grid"], ["content", "Website Content", "edit"], ["therapists", "Therapists", "users"], ["services", "Services", "heart"], ["articles", "Panduan Orangtua / Artikel", "book"], ["media", "Media Library", "image"], ["seo", "SEO", "gear"], ["settings", "Website Settings", "gear"]];
const NAVIC = {
  grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16.5 14.6c2.7.1 4.5 1.9 4.5 4.4"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  book: '<path d="M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h10"/>',
  image: '<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l5-4 4 3 3-2.5 4 3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
};
let siteName = "Buah Hati Center";
function layout() {
  root.innerHTML = html`<div class="shell"><aside class="side" id="side">
  <a class="side-brand" href="#/"><img class="logo" src="/assets/img/logo-mark.svg" alt="Logo Buah Hati Center" width="38" height="38"><span><b>${siteName}</b><small>Admin Dashboard</small></span></a>
  <nav class="side-nav" aria-label="Admin">${NAVS.map(([k, l, ic]) => html`<a href="#/${k === "overview" ? "" : k}" data-nav="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${raw(NAVIC[ic])}</svg>${l}</a>`)}</nav>
  <div class="side-foot"><a class="viewsite" href="/" target="_blank" rel="noopener">Lihat website ↗</a>
  <button class="logout" type="button" id="logout"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h3M15 8l4 4-4 4M19 12H9"/></svg>Logout</button>
  <small class="who">Masuk sebagai <b>${auth.user ? auth.user.email : ""}</b></small></div></aside><div class="scrim" id="scrim"></div>
  <div class="main"><header class="topbar"><button class="menu-btn" id="menu-btn" aria-label="Menu" aria-controls="side"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button><a class="top-logo" href="#/" aria-label="Overview"><img src="/assets/img/logo-mark.svg" alt="" width="30" height="30"></a><h1 id="ttl"></h1><div class="top-actions" id="acts"></div></header>
  <div class="content" id="view"></div></div></div>`.s;
}
function setPage(active, title, actions, body) {
  document.title = `${title} · Admin ${siteName}`;
  $$("[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === active));
  $("#ttl").textContent = title; $("#acts").innerHTML = out(actions || ""); $("#view").innerHTML = out(body);
  $("#side").classList.remove("open"); $("#scrim").classList.remove("show"); window.scrollTo(0, 0);
}

// ---------------------------------------------------------------- login
function showLogin(msg, email = "") {
  document.title = "Masuk · Admin"; 
  root.innerHTML = html`<main class="login-card"><img class="logo" src="/assets/img/logo-mark.svg" alt="Logo Buah Hati Center" width="56" height="56">
  <h1>Masuk Admin</h1><p class="hint">${siteName} · Fisioterapi Anak</p>${msg ? html`<div class="flash err" role="alert">${msg}</div>` : ""}
  <form id="login"><label class="field"><span class="lbl">Email</span><input name="email" type="email" autocomplete="username" required value="${email}" autofocus></label>
  <label class="field"><span class="lbl">Password</span><input name="password" type="password" autocomplete="current-password" required></label>
  <button class="btn primary block" type="submit">Masuk</button></form><a class="back" href="/">← Kembali ke website</a></main>`.s;
  document.body.classList.add("login-body");
  $("#login").addEventListener("submit", async (e) => {
    e.preventDefault(); const f = fd(e.target), b = $("button", e.target); b.disabled = true;
    try {
      await auth.login(f.email.trim(), f.password);
      if (!(await db.rpc("is_admin"))) { auth.logout(); throw new Error("Akun ini belum terdaftar sebagai admin. Pastikan email sama dengan yang ada di tabel admins."); }
      start();
    } catch (x) { showLogin(/invalid login/i.test(x.message) ? "Email atau password salah." : x.message, f.email); }
  });
}

// ---------------------------------------------------------------- halaman
const pages = {};

pages.overview = async () => {
  const [arts, sv, th, md_, bk] = await Promise.all([db.from("articles").select("id,title,status").order("created_at", { ascending: false }), db.from("services").select("id"), db.from("therapists").select("id"), db.from("media").select("id"), db.from("bookings").select("*").order("created_at", { ascending: false }).limit(50)]);
  const pub = arts.filter((a) => a.status === "published").length, nw = bk.filter((b) => b.status === "baru").length;
  const wa = (p) => { let n = String(p).replace(/\D/g, ""); if (n.startsWith("0")) n = "62" + n.slice(1); return "https://wa.me/" + n; };
  setPage("overview", "Overview", html`<a class="btn primary" href="#/articles/new">+ Artikel baru</a>`, html`
<div class="notice" id="sample-note" hidden><b>Konten contoh aktif.</b> Nama terapis, kredensial, testimoni, nomor WhatsApp, dan alamat saat ini hanyalah contoh. Ganti dengan data asli sebelum website dipublikasikan.<button type="button" class="x" data-dismiss aria-label="Tutup">✕</button></div>
<section class="stats"><a class="stat s-lav" href="#/articles"><small>Artikel</small><b>${arts.length}</b><span>${pub} terbit · ${arts.length - pub} draft</span></a>
<a class="stat s-mint" href="#/services"><small>Layanan</small><b>${sv.length}</b><span>ditampilkan di website</span></a>
<a class="stat s-peach" href="#/therapists"><small>Fisioterapis</small><b>${th.length}</b><span>profil tim</span></a>
<a class="stat s-butter" href="#/media"><small>Media</small><b>${md_.length}</b><span>gambar tersimpan</span></a></section>
<div class="grid-2"><section class="card" id="bookings"><header class="card-head"><h2>Booking masuk ${nw ? html`<span class="pill new">${nw} baru</span>` : ""}</h2></header>
${bk.length ? html`<div class="tablewrap"><table class="table"><thead><tr><th>Orang tua</th><th>Anak</th><th>Layanan / jadwal</th><th>Status</th><th></th></tr></thead><tbody>
${bk.map((b) => html`<tr><td><b>${b.name}</b><br><a href="${wa(b.phone)}" target="_blank" rel="noopener">${b.phone}</a></td><td>${b.child_name}<br><small>${b.child_age}</small></td>
<td>${b.service || "-"}<br><small>${b.preferred_date || ""}</small>${b.message ? html`<br><small class="msg">“${trunc(b.message, 90)}”</small>` : ""}</td>
<td><select data-bk="${b.id}" class="st-${b.status}">${["baru", "dihubungi", "selesai"].map((s) => html`<option ${b.status === s ? raw("selected") : ""}>${s}</option>`)}</select><br><small>${String(b.created_at).slice(0, 16).replace("T", " ")}</small></td>
<td><button class="icon-btn danger" data-act="del-booking" data-id="${b.id}" data-name="${b.name}" aria-label="Hapus">🗑</button></td></tr>`)}</tbody></table></div>` : html`<p class="empty">Belum ada booking. Formulir di halaman Kontak akan mengirim data ke sini.</p>`}</section>
<div class="stack"><section class="card"><header class="card-head"><h2>Aksi cepat</h2></header><div class="quick"><a href="#/content">✏️ Edit teks website</a><a href="#/therapists/new">👩‍⚕️ Tambah terapis</a><a href="#/services/new">🧩 Tambah layanan</a><a href="#/media">🖼️ Unggah media</a><a href="#/settings">⚙️ Ubah WhatsApp & kontak</a></div></section>
<section class="card"><header class="card-head"><h2>Artikel terbaru</h2></header><ul class="plain">${arts.slice(0, 5).map((a) => html`<li><a href="#/articles/${a.id}">${a.title}</a><span class="pill ${a.status}">${a.status}</span></li>`)}${arts.length ? "" : html`<li class="empty">Belum ada artikel.</li>`}</ul></section></div></div>`);
  try { if (!localStorage.getItem("sampleNote")) $("#sample-note").hidden = false; } catch (e) { $("#sample-note").hidden = false; }
};

const subtabs = (cur) => html`<nav class="subtabs" aria-label="Jenis konten"><a href="#/content" class="${cur === "text" ? "on" : ""}">Teks halaman</a>${Object.entries(ITEM_KINDS).map(([k, s]) => html`<a href="#/items/${k}" class="${cur === k ? "on" : ""}">${s.label}</a>`)}</nav>`;

pages.content = async (p) => {
  const pg = p.q.get("page") || "home", al = p.q.get("lang") || "id";
  const cur = CONTENT_PAGES.find((x) => x.key === pg) || CONTENT_PAGES[0];
  const rows = await db.from("content").select("*"), map = Object.fromEntries(rows.map((r) => [r.key, r]));
  const val = (k) => { const r = map[k]; if (al === "id") return r ? r.value : CONTENT_DEFAULTS[k] || ""; return (r && r.tr && r.tr[al]) || ""; };
  const base = (k) => (map[k] ? map[k].value : CONTENT_DEFAULTS[k] || "");
  const pv = (al !== "id" ? "/" + al : "") + cur.path;
  setPage("content", "Website Content", html`<button type="button" class="btn ghost" id="toggle-preview">Pratinjau</button><button class="btn primary" form="f" type="submit">Simpan perubahan</button>`, html`
${subtabs("text")}<div class="seg-row"><div class="pagetabs">${CONTENT_PAGES.map((x) => html`<a href="#/content?page=${x.key}&lang=${al}" class="${x.key === cur.key ? "on" : ""}">${x.label}</a>`)}</div>${seg("content?page=" + cur.key, al)}</div>
${al !== "id" ? html`<p class="hint">Mengedit terjemahan <b>${LANGN[al]}</b>. Kolom yang dikosongkan akan menampilkan teks Indonesia. Gambar dan tautan diatur di versi Indonesia.</p>` : ""}
<div class="editor" id="editor"><form id="f" class="editor-form" data-submit="saveContent" data-page="${cur.key}" data-lang="${al}">
${cur.sections.map((s) => html`<section class="card"><header class="card-head"><h2>${s.title}</h2></header><div class="fields">${s.fields.map((f) =>
  f.type === "image" ? (al === "id" ? imageField(f.key, val(f.key), f.label) : "")
  : f.type === "url" ? (al === "id" ? html`<label class="field"><span class="lbl">${f.label}</span><input name="${f.key}" value="${val(f.key)}" placeholder="/contact atau https://…"></label>` : "")
  : f.type === "area" ? html`<label class="field wide"><span class="lbl">${f.label}</span><textarea name="${f.key}" rows="3" ${al !== "id" ? raw(`placeholder="${esc(trunc(base(f.key), 120))}"`) : ""}>${val(f.key)}</textarea></label>`
  : html`<label class="field"><span class="lbl">${f.label}</span><input name="${f.key}" value="${val(f.key)}" ${al !== "id" ? raw(`placeholder="${esc(trunc(base(f.key), 80))}"`) : ""}></label>`)}</div></section>`)}
<div class="savebar"><button class="btn primary" type="submit">Simpan perubahan</button><span class="hint">Perubahan langsung tampil di website.</span></div></form>
<aside class="preview" id="preview" aria-label="Pratinjau"><div class="preview-bar"><b>Pratinjau</b><a href="${pv || "/"}" target="_blank" rel="noopener">Buka ↗</a></div><iframe id="preview-frame" title="Pratinjau halaman" src="${pv || "/"}"></iframe></aside></div>`);
};
const submits = {};
submits.saveContent = async (form) => {
  const al = form.dataset.lang, cur = CONTENT_PAGES.find((x) => x.key === form.dataset.page);
  const rows = await db.from("content").select("*"), map = Object.fromEntries(rows.map((r) => [r.key, r]));
  const batch = [];
  for (const s of cur.sections) for (const f of s.fields) {
    const el = form.elements[f.key]; if (!el) continue;
    const old = map[f.key] || { value: CONTENT_DEFAULTS[f.key] || "", tr: {} }, v = el.value.trim();
    if (al === "id") batch.push({ key: f.key, value: v, tr: old.tr || {} });
    else { const tr = Object.assign({}, old.tr); if (v) tr[al] = v; else delete tr[al]; batch.push({ key: f.key, value: old.value, tr }); }
  }
  await db.from("content").upsert(batch, "key"); toast("Perubahan disimpan");
  const fr = $("#preview-frame"); if (fr) fr.contentWindow.location.reload();
};

pages.items = async (p) => {
  const kind = p.parts[1], spec = ITEM_KINDS[kind]; if (!spec) return go("#/content");
  const al = p.q.get("lang") || "id";
  const rows = await db.from("items").select("*").eq("kind", kind).order("sort_order").order("id");
  const inputFor = (f, v, tr) => {
    const nm = tr ? `t__${tr}__${f.col}` : f.col, ph = tr ? raw(`placeholder="${esc(trunc(v.base, 100))}"`) : "", val = v.val ?? "";
    if (f.type === "area") return html`<textarea name="${nm}" rows="${tr ? 2 : 3}" ${ph}>${val}</textarea>`;
    if (f.type === "icon") return html`<select name="${nm}">${ICON_NAMES.map((i) => html`<option ${val === i ? raw("selected") : ""}>${i}</option>`)}</select>`;
    if (f.type === "cat") return html`<select name="${nm}">${CRED_CATEGORIES.map((i) => html`<option ${val === i ? raw("selected") : ""}>${i}</option>`)}</select>`;
    if (f.type === "rating") return html`<select name="${nm}">${[5, 4, 3, 2, 1].map((i) => html`<option ${+val === i ? raw("selected") : ""}>${i}</option>`)}</select>`;
    return html`<input name="${nm}" value="${val}" ${ph}>`;
  };
  setPage("content", spec.label, "", html`${subtabs(kind)}<div class="seg-row"><p class="hint">${spec.hint}</p>${seg("items/" + kind, al)}</div>
${al === "id" ? html`<section class="card"><header class="card-head"><h2>Tambah ${spec.label.toLowerCase()}</h2></header>
<form class="fields" data-submit="saveItem" data-kind="${kind}">${spec.fields.map((f) => html`<label class="field ${f.type === "area" ? "wide" : ""}"><span class="lbl">${f.label}</span>${inputFor(f, { val: f.type === "rating" ? 5 : "" })}</label>`)}<div class="wide"><button class="btn primary" type="submit">Tambah</button></div></form></section>
<section class="card"><header class="card-head"><h2>Daftar (${rows.length})</h2></header>
${rows.map((r, i) => html`<details class="row-item"><summary><span class="grip">${i + 1}</span><span class="sum">${trunc(r.title || r.body, 80)}${kind === "credential" ? html` <em class="pill">${r.extra}</em>` : ""}</span>
<span class="row-actions"><button class="icon-btn" data-act="move-item" data-id="${r.id}" data-dir="-1" ${i === 0 ? raw("disabled") : ""} aria-label="Naik">↑</button><button class="icon-btn" data-act="move-item" data-id="${r.id}" data-dir="1" ${i === rows.length - 1 ? raw("disabled") : ""} aria-label="Turun">↓</button><button class="icon-btn danger" data-act="del-item" data-id="${r.id}" aria-label="Hapus">🗑</button></span></summary>
<form class="fields" data-submit="saveItem" data-kind="${kind}" data-id="${r.id}">${spec.fields.map((f) => html`<label class="field ${f.type === "area" ? "wide" : ""}"><span class="lbl">${f.label}</span>${inputFor(f, { val: r[f.col] })}</label>`)}<div class="wide"><button class="btn primary sm" type="submit">Simpan</button></div></form></details>`)}
${rows.length ? "" : html`<p class="empty">Belum ada item.</p>`}</section>`
: html`<form class="card" data-submit="saveItemTr" data-kind="${kind}" data-lang="${al}"><header class="card-head"><h2>Terjemahan ${LANGN[al]}</h2></header>
${rows.map((r, i) => html`<div class="tr-row"><span class="grip">${i + 1}</span><div class="fields">${spec.tfields.map((f) => html`<label class="field ${f.type === "area" ? "wide" : ""}"><span class="lbl">${f.label}</span>${inputFor(f, { val: (r.tr && r.tr[al] && r.tr[al][f.col]) || "", base: r[f.col] }, r.id)}</label>`)}</div></div>`)}
${rows.length ? "" : html`<p class="empty">Belum ada item.</p>`}<div class="savebar"><button class="btn primary" type="submit">Simpan terjemahan</button></div></form>`}`);
};
submits.saveItem = async (form) => {
  const kind = form.dataset.kind, spec = ITEM_KINDS[kind], row = {};
  spec.fields.forEach((f) => { const v = form.elements[f.col].value.trim(); row[f.col] = f.type === "rating" ? +v : v; });
  if (!(row.title || row.body)) throw new Error("Isi minimal judul atau teks.");
  if (form.dataset.id) await db.from("items").update(row).eq("id", form.dataset.id);
  else { const all = await db.from("items").select("sort_order").eq("kind", kind); row.kind = kind; row.sort_order = nextOrder(all); await db.from("items").insert(row); }
  toast(form.dataset.id ? "Disimpan" : "Ditambahkan"); render();
};
submits.saveItemTr = async (form) => {
  const kind = form.dataset.kind, spec = ITEM_KINDS[kind], al = form.dataset.lang;
  const rows = await db.from("items").select("id,tr").eq("kind", kind);
  await Promise.all(rows.map((r) => {
    const tr = Object.assign({}, r.tr), o = {};
    spec.tfields.forEach((f) => { const v = (form.elements[`t__${r.id}__${f.col}`]?.value || "").trim(); if (v) o[f.col] = v; });
    if (Object.keys(o).length) tr[al] = o; else delete tr[al];
    return db.from("items").update({ tr }).eq("id", r.id);
  }));
  toast("Terjemahan disimpan");
};

// ---- terapis
pages.therapists = async (p) => {
  const sub = p.parts[1];
  if (sub) return therapistForm(sub);
  const rows = await db.from("therapists").select("*").order("sort_order").order("id");
  setPage("therapists", "Therapists", html`<a class="btn primary" href="#/therapists/new">+ Tambah fisioterapis</a>`, html`<p class="hint">Urutan di bawah = urutan tampil di halaman Tentang. Perubahan langsung diperbarui di website.</p><div class="cards-list">
${rows.map((r, i) => html`<article class="row-card ${r.published ? "" : "off"}"><span class="grip">${i + 1}</span><img src="${mu(r.photo)}" alt="" class="avatar"><div class="grow"><b>${r.name}</b><small>${r.title}</small><small class="muted">${r.specialty}</small></div>
<button class="pill ${r.published ? "published" : "draft"}" data-act="toggle" data-table="therapists" data-field="published" data-id="${r.id}" data-val="${r.published ? 0 : 1}" title="Klik untuk ubah">${r.published ? "Tampil" : "Disembunyikan"}</button>
<div class="row-actions"><button class="icon-btn" data-act="move" data-table="therapists" data-id="${r.id}" data-dir="-1" ${i === 0 ? raw("disabled") : ""} aria-label="Naik">↑</button><button class="icon-btn" data-act="move" data-table="therapists" data-id="${r.id}" data-dir="1" ${i === rows.length - 1 ? raw("disabled") : ""} aria-label="Turun">↓</button>
<a class="btn sm" href="#/therapists/${r.id}">Edit</a><button class="icon-btn danger" data-act="del" data-table="therapists" data-id="${r.id}" data-name="${r.name}" aria-label="Hapus">🗑</button></div></article>`)}${rows.length ? "" : html`<p class="empty card">Belum ada fisioterapis.</p>`}</div>`);
};
async function therapistForm(id) {
  const row = id === "new" ? { published: true } : await db.from("therapists").select("*").eq("id", id).single();
  setPage("therapists", id === "new" ? "Tambah fisioterapis" : "Edit fisioterapis", html`<a class="btn ghost" href="#/therapists">Batal</a><button class="btn primary" form="f" type="submit">Simpan</button>`, html`
<form id="f" class="form-grid" data-submit="saveTherapist" data-id="${id === "new" ? "" : id}"><div class="stack">
<section class="card"><header class="card-head"><h2>Profil</h2></header><div class="fields">
<label class="field wide"><span class="lbl">Nama lengkap & gelar *</span><input name="name" required value="${row.name || ""}" placeholder="Nama, S.Ft., Ftr."></label>
<label class="field"><span class="lbl">Jabatan</span><input name="title" value="${row.title || ""}" placeholder="Fisioterapis Anak"></label>
<label class="field"><span class="lbl">Spesialisasi</span><input name="specialty" value="${row.specialty || ""}"></label>
<label class="field wide"><span class="lbl">Deskripsi singkat</span><textarea name="bio" rows="3">${row.bio || ""}</textarea></label></div></section>
<section class="card"><header class="card-head"><h2>Pendidikan, pengalaman, sertifikasi</h2></header><p class="hint">Satu poin per baris.</p><div class="fields">
<label class="field wide"><span class="lbl">Riwayat pendidikan</span><textarea name="education" rows="4">${row.education || ""}</textarea></label>
<label class="field wide"><span class="lbl">Pengalaman profesional</span><textarea name="experience" rows="4">${row.experience || ""}</textarea></label>
<label class="field wide"><span class="lbl">Sertifikasi & kredensial</span><textarea name="certifications" rows="4">${row.certifications || ""}</textarea></label></div></section>
${trPanel("therapist", row, row.tr || {})}</div>
<div class="stack"><section class="card">${imageField("photo", row.photo, "Foto profil", "Rasio potret (mis. 4:5) paling pas.")}</section>
<section class="card"><label class="check"><input type="checkbox" name="published" ${row.published ? raw("checked") : ""}> Tampilkan di website</label></section></div></form>`);
}
submits.saveTherapist = async (form) => {
  const f = form.elements, id = form.dataset.id;
  const row = { name: f.name.value.trim(), title: f.title.value.trim(), specialty: f.specialty.value.trim(), bio: f.bio.value.trim(), education: f.education.value.trim(), experience: f.experience.value.trim(), certifications: f.certifications.value.trim(), photo: f.photo.value, published: f.published.checked, tr: readTr(form, "therapist") };
  if (id) await db.from("therapists").update(row).eq("id", id);
  else { row.sort_order = nextOrder(await db.from("therapists").select("sort_order")); await db.from("therapists").insert(row); }
  toast("Disimpan"); go("#/therapists");
};

// ---- layanan
pages.services = async (p) => {
  const sub = p.parts[1];
  if (sub) return serviceForm(sub);
  const rows = await db.from("services").select("*").order("sort_order").order("id");
  setPage("services", "Services", html`<a class="btn primary" href="#/services/new">+ Tambah layanan</a>`, html`<p class="hint">Layanan bertanda ★ tampil di Beranda sebagai layanan unggulan. Semua layanan terbit tampil di halaman Layanan sesuai urutan di bawah.</p><div class="cards-list">
${rows.map((r, i) => html`<article class="row-card tinted t-${r.color} ${r.published ? "" : "off"}"><span class="grip">${i + 1}</span><img src="${mu(r.image)}" alt="" class="thumb-sm"><div class="grow"><b>${r.name}</b><small class="muted">${trunc(r.short, 90)}</small></div>
<button class="pill ${r.featured ? "published" : "draft"}" data-act="toggle" data-table="services" data-field="featured" data-id="${r.id}" data-val="${r.featured ? 0 : 1}">${r.featured ? "★ Unggulan" : "☆ Biasa"}</button>
<button class="pill ${r.published ? "published" : "draft"}" data-act="toggle" data-table="services" data-field="published" data-id="${r.id}" data-val="${r.published ? 0 : 1}">${r.published ? "Tampil" : "Disembunyikan"}</button>
<div class="row-actions"><button class="icon-btn" data-act="move" data-table="services" data-id="${r.id}" data-dir="-1" ${i === 0 ? raw("disabled") : ""} aria-label="Naik">↑</button><button class="icon-btn" data-act="move" data-table="services" data-id="${r.id}" data-dir="1" ${i === rows.length - 1 ? raw("disabled") : ""} aria-label="Turun">↓</button>
<a class="btn sm" href="#/services/${r.id}">Edit</a><button class="icon-btn danger" data-act="del" data-table="services" data-id="${r.id}" data-name="${r.name}" aria-label="Hapus">🗑</button></div></article>`)}${rows.length ? "" : html`<p class="empty card">Belum ada layanan.</p>`}</div>`);
};
async function serviceForm(id) {
  const row = id === "new" ? { published: true, color: "mint" } : await db.from("services").select("*").eq("id", id).single();
  setPage("services", id === "new" ? "Tambah layanan" : "Edit layanan", html`<a class="btn ghost" href="#/services">Batal</a><button class="btn primary" form="f" type="submit">Simpan</button>`, html`
<form id="f" class="form-grid" data-submit="saveService" data-id="${id === "new" ? "" : id}"><div class="stack"><section class="card"><header class="card-head"><h2>Informasi layanan</h2></header><div class="fields">
<label class="field wide"><span class="lbl">Nama layanan *</span><input name="name" required value="${row.name || ""}"></label>
<label class="field wide"><span class="lbl">Deskripsi singkat</span><textarea name="short" rows="2">${row.short || ""}</textarea></label>
<label class="field wide"><span class="lbl">Tujuan layanan</span><textarea name="goal" rows="3">${row.goal || ""}</textarea></label>
<label class="field wide"><span class="lbl">Cocok untuk (satu per baris)</span><textarea name="suitable" rows="4">${row.suitable || ""}</textarea></label>
<label class="field"><span class="lbl">Rentang usia</span><input name="age_range" value="${row.age_range || ""}" placeholder="0-3 tahun"></label>
<label class="field"><span class="lbl">Durasi sesi</span><input name="duration" value="${row.duration || ""}" placeholder="45 menit"></label></div></section>
${trPanel("service", row, row.tr || {})}</div>
<div class="stack"><section class="card">${imageField("image", row.image, "Foto / ilustrasi")}</section>
<section class="card"><span class="lbl">Warna kartu</span><div class="swatches">${COLORS.map((c) => html`<label class="sw sw-${c}"><input type="radio" name="color" value="${c}" ${(row.color || "mint") === c ? raw("checked") : ""}><span>${COLOR_LABEL[c]}</span></label>`)}</div></section>
<section class="card"><label class="check"><input type="checkbox" name="featured" ${row.featured ? raw("checked") : ""}> Layanan unggulan (tampil di Beranda)</label><label class="check"><input type="checkbox" name="published" ${row.published ? raw("checked") : ""}> Tampilkan di website</label></section></div></form>`);
}
submits.saveService = async (form) => {
  const f = form.elements, id = form.dataset.id;
  const row = { name: f.name.value.trim(), short: f.short.value.trim(), goal: f.goal.value.trim(), suitable: f.suitable.value.trim(), age_range: f.age_range.value.trim(), duration: f.duration.value.trim(), image: f.image.value, color: form.querySelector("[name=color]:checked")?.value || "mint", featured: f.featured.checked, published: f.published.checked, tr: readTr(form, "service") };
  const all = await db.from("services").select("id,slug,sort_order");
  if (id) { const cur = all.find((s) => String(s.id) === id); if (!cur.slug) row.slug = uniqueSlug(slugify(row.name), all.map((s) => s.slug)); await db.from("services").update(row).eq("id", id); }
  else { row.slug = uniqueSlug(slugify(row.name), all.map((s) => s.slug)); row.sort_order = nextOrder(all); await db.from("services").insert(row); }
  toast("Disimpan"); go("#/services");
};

// ---- artikel
pages.articles = async (p) => {
  const sub = p.parts[1];
  if (sub) return articleForm(sub);
  const st = p.q.get("status") || "";
  const [all, cats] = await Promise.all([db.from("articles").select("id,slug,title,author,image,status,published_at,category_id").order("published_at", { ascending: false }).order("id", { ascending: false }), db.from("categories").select("*").order("name")]);
  const rows = st ? all.filter((a) => a.status === st) : all, cn = Object.fromEntries(cats.map((c) => [c.id, c.name]));
  setPage("articles", "Panduan Orangtua / Artikel", html`<a class="btn primary" href="#/articles/new">+ Artikel baru</a>`, html`
<div class="pagetabs"><a href="#/articles" class="${!st ? "on" : ""}">Semua</a><a href="#/articles?status=published" class="${st === "published" ? "on" : ""}">Terbit</a><a href="#/articles?status=draft" class="${st === "draft" ? "on" : ""}">Draft</a></div>
<div class="cards-list">${rows.map((r) => html`<article class="row-card ${r.status !== "published" ? "off" : ""}"><img src="${mu(r.image)}" alt="" class="thumb-sm"><div class="grow"><b>${r.title}</b><small class="muted">${cn[r.category_id] || "Tanpa kategori"} · ${r.author || "Tanpa penulis"} · ${r.published_at}${r.status === "published" && r.published_at > today() ? html` · <em>terjadwal</em>` : ""}</small></div>
<button class="pill ${r.status}" data-act="toggle" data-table="articles" data-field="status" data-id="${r.id}" data-val="${r.status === "published" ? "draft" : "published"}" title="Klik untuk ubah status">${r.status === "published" ? "Published" : "Draft"}</button>
<div class="row-actions"><a class="btn sm ghost" href="/parent-guide/${r.slug}?preview=1" target="_blank" rel="noopener">Lihat</a><a class="btn sm" href="#/articles/${r.id}">Edit</a><button class="icon-btn danger" data-act="del" data-table="articles" data-id="${r.id}" data-name="${r.title}" aria-label="Hapus">🗑</button></div></article>`)}${rows.length ? "" : html`<p class="empty card">Belum ada artikel.</p>`}</div>
<section class="card" id="kategori"><header class="card-head"><h2>Kategori artikel</h2></header><div class="cat-list">
${cats.map((k) => html`<form class="cat-row" data-submit="saveCat" data-id="${k.id}"><label class="field"><span class="lbl">Indonesia</span><input name="name" value="${k.name}" required></label>
<label class="field"><span class="lbl">English</span><input name="name_en" value="${(k.tr.en || {}).name || ""}"></label><label class="field"><span class="lbl">Basa Acèh</span><input name="name_ace" value="${(k.tr.ace || {}).name || ""}"></label>
<div class="cat-act"><small>${all.filter((a) => a.category_id === k.id).length} artikel</small><button class="btn sm" type="submit">Simpan</button><button class="icon-btn danger" type="button" data-act="del" data-table="categories" data-id="${k.id}" data-name="${k.name}" aria-label="Hapus">🗑</button></div></form>`)}
<form class="cat-row new" data-submit="saveCat"><label class="field"><span class="lbl">Kategori baru</span><input name="name" required placeholder="Nama kategori"></label><label class="field"><span class="lbl">English</span><input name="name_en"></label><label class="field"><span class="lbl">Basa Acèh</span><input name="name_ace"></label><div class="cat-act"><button class="btn primary sm" type="submit">Tambah</button></div></form></div></section>`);
  if (p.q.has("kategori")) $("#kategori").scrollIntoView();
};
submits.saveCat = async (form) => {
  const f = form.elements, name = f.name.value.trim(), tr = {};
  if (f.name_en.value.trim()) tr.en = { name: f.name_en.value.trim() };
  if (f.name_ace.value.trim()) tr.ace = { name: f.name_ace.value.trim() };
  if (form.dataset.id) await db.from("categories").update({ name, tr }).eq("id", form.dataset.id);
  else { const all = await db.from("categories").select("slug"); await db.from("categories").insert({ name, tr, slug: uniqueSlug(slugify(name), all.map((c) => c.slug)) }); }
  toast("Kategori disimpan"); render();
};
async function articleForm(id) {
  const [row, cats] = await Promise.all([id === "new" ? Promise.resolve({ status: "draft", published_at: today() }) : db.from("articles").select("*").eq("id", id).single(), db.from("categories").select("*").order("name")]);
  setPage("articles", id === "new" ? "Artikel baru" : "Edit artikel", html`<a class="btn ghost" href="#/articles">Batal</a><button class="btn" form="f" type="submit" name="stay" value="1">Simpan & lanjut</button><button class="btn primary" form="f" type="submit">Simpan</button>`, html`
<form id="f" class="form-grid wide-main" data-submit="saveArticle" data-id="${id === "new" ? "" : id}"><div class="stack">
<section class="card"><div class="fields"><label class="field wide"><span class="lbl">Judul *</span><input name="title" required value="${row.title || ""}" class="title-input"></label>
<label class="field wide"><span class="lbl">Nama penulis *</span><input name="author" required maxlength="80" value="${row.author || ""}" placeholder="mis. Nama terapis, S.Ft"></label>
<label class="field wide"><span class="lbl">Ringkasan (tampil di daftar artikel & hasil pencarian Google)</span><textarea name="summary" rows="2" maxlength="300">${row.summary || ""}</textarea></label></div></section>
<section class="card"><header class="card-head"><h2>Isi artikel</h2><div class="tabs" data-tabs><button type="button" class="tab on" data-tab="write">Tulis</button><button type="button" class="tab" data-tab="view" id="md-preview-tab">Pratinjau</button></div></header>
<div class="tabpane on" data-pane="write"><div class="mdbar"><button type="button" data-md="h2">Judul</button><button type="button" data-md="h3">Subjudul</button><button type="button" data-md="b"><b>B</b></button><button type="button" data-md="i"><i>I</i></button><button type="button" data-md="ul">• Daftar</button><button type="button" data-md="ol">1. Daftar</button><button type="button" data-md="tip">Kotak tips</button><button type="button" data-md="link">Tautan</button><button type="button" data-md="img">Gambar</button></div>
<textarea name="body" id="body" rows="22" class="mono">${row.body || ""}</textarea><p class="hint">Format: <code>## Judul</code>, <code>### Subjudul</code>, <code>**tebal**</code>, <code>*miring*</code>, <code>- daftar</code>, <code>1. daftar</code>, <code>&gt; kotak tips</code>, <code>[teks](https://…)</code>. Baris kosong memisahkan paragraf.</p></div>
<div class="tabpane" data-pane="view"><div class="prose-preview" id="md-out"></div></div></section>
<section class="card"><header class="card-head"><h2>SEO artikel</h2></header><div class="fields">
<label class="field wide"><span class="lbl">Judul SEO (kosong = judul artikel)</span><input name="seo_title" maxlength="80" value="${row.seo_title || ""}"></label>
<label class="field wide"><span class="lbl">Deskripsi SEO (kosong = ringkasan)</span><textarea name="seo_description" rows="2" maxlength="200">${row.seo_description || ""}</textarea></label>
<label class="field wide"><span class="lbl">Tampil di Google</span><select name="noindex"><option value="">Ya</option><option value="1" ${row.noindex ? raw("selected") : ""}>Tidak</option></select></label></div></section>
${trPanel("article", row, row.tr || {})}</div>
<div class="stack"><section class="card"><span class="lbl">Status</span><div class="seg two"><label><input type="radio" name="status" value="draft" ${row.status !== "published" ? raw("checked") : ""}><span>Draft</span></label><label><input type="radio" name="status" value="published" ${row.status === "published" ? raw("checked") : ""}><span>Published</span></label></div>
<label class="field"><span class="lbl">Tanggal publikasi</span><input type="date" name="published_at" value="${row.published_at || today()}"></label><p class="hint">Tanggal di masa depan = artikel baru tampil pada tanggal itu.</p>
${row.id ? html`<a class="btn sm ghost block" href="/parent-guide/${row.slug}?preview=1" target="_blank" rel="noopener">Lihat di website ↗</a>` : ""}</section>
<section class="card"><label class="field"><span class="lbl">Kategori</span><select name="category_id"><option value="">Tanpa kategori</option>${cats.map((c) => html`<option value="${c.id}" ${row.category_id === c.id ? raw("selected") : ""}>${c.name}</option>`)}</select></label><a href="#/articles?kategori=1" class="hint">Kelola kategori</a></section>
<section class="card">${imageField("image", row.image, "Gambar artikel", "Rasio 16:10 atau 16:9 paling pas.")}</section></div></form>`);
}
submits.saveArticle = async (form, e) => {
  const f = form.elements, id = form.dataset.id;
  const row = { author: f.author.value.trim(), seo_title: f.seo_title.value.trim(), seo_description: f.seo_description.value.trim(), noindex: !!f.noindex.value, title: f.title.value.trim(), summary: f.summary.value.trim(), body: f.body.value, image: f.image.value, status: form.querySelector("[name=status]:checked").value, published_at: f.published_at.value || today(), category_id: f.category_id.value ? +f.category_id.value : null, tr: readTr(form, "article"), updated_at: new Date().toISOString() };
  let nid = id;
  if (id) await db.from("articles").update(row).eq("id", id);
  else { const slugs = (await db.from("articles").select("slug")).map((a) => a.slug); row.slug = uniqueSlug(slugify(row.title), slugs); nid = (await db.from("articles").insert(row))[0].id; }
  toast("Disimpan"); go(e.submitter && e.submitter.name === "stay" ? `#/articles/${nid}` : "#/articles");
  if (e.submitter && e.submitter.name === "stay" && id) render();
};

// ---- media
function shrink(file, max = 1600) {
  return new Promise(async (res) => {
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return res({ blob: file, ext: (file.name.split(".").pop() || "bin").toLowerCase(), type: file.type });   // svg/gif apa adanya
    try {
      const bmp = await createImageBitmap(file), k = Math.min(1, max / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas"); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      c.toBlob((b) => (b && b.type === "image/webp" ? res({ blob: b, ext: "webp", type: "image/webp", w: c.width, h: c.height }) : res({ blob: file, ext: file.name.split(".").pop().toLowerCase(), type: file.type, w: c.width, h: c.height })), "image/webp", 0.82);
    } catch (e) { res({ blob: file, ext: (file.name.split(".").pop() || "bin").toLowerCase(), type: file.type }); }
  });
}
async function uploadFiles(files) {
  const done = [];
  for (const f of files) {
    if (!isImg(f)) { toast(`${f.name}: bukan gambar`, true); continue; }
    if (f.size > 15 * 1024 * 1024) { toast(`${f.name}: terlalu besar (maks 15 MB)`, true); continue; }
    const s = await shrink(f), path = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}-${slugify(f.name.replace(/\.[^.]+$/, ""))}.${s.ext}`;
    await storage.upload(path, s.blob, s.type);
    const r = await db.from("media").insert({ path, original: f.name, alt: "", size: s.blob.size, width: s.w || null, height: s.h || null });
    done.push(r[0]);
  }
  return done;
}
pages.media = async () => {
  const [rows, cnt, th, sv, ar] = await Promise.all([db.from("media").select("*").order("created_at", { ascending: false }).order("id", { ascending: false }), db.from("content").select("value"), db.from("therapists").select("photo"), db.from("services").select("image"), db.from("articles").select("image,body")]);
  const used = {}, add = (p) => p && (used[p] = (used[p] || 0) + 1);
  cnt.forEach((r) => add(r.value)); th.forEach((r) => add(r.photo)); sv.forEach((r) => add(r.image)); ar.forEach((r) => { add(r.image); (r.body || "").replace(/!\[[^\]]*\]\(([^)\s]+)\)/g, (_, p) => add(p)); });
  setPage("media", "Media Library", "", html`
<div class="dropzone card" id="dz"><div><b>Unggah gambar baru</b><p class="hint">Seret file ke sini atau pilih dari perangkat. JPG, PNG, WebP, GIF, SVG. Gambar otomatis dikecilkan (maks. 1600px) dan dikonversi ke WebP agar website cepat.</p></div>
<input type="file" id="dz-input" accept="image/*" multiple><button class="btn primary" type="button" id="dz-go">Unggah</button></div>
<p class="hint">Gambar dipasang ke tiap bagian lewat <a href="#/content">Website Content</a>, <a href="#/therapists">Therapists</a>, <a href="#/services">Services</a>, atau <a href="#/articles">Articles</a>. Mengganti file di sini otomatis memperbarui semua tempat yang memakainya.</p>
<div class="media-grid">${rows.map((m) => html`<article class="media-card"><div class="media-img"><img src="${mu(m.path)}" alt="${m.alt || ""}" loading="lazy"></div><div class="media-meta">
<b title="${m.original}">${trunc(m.original, 28)}</b><small>${Math.round((m.size || 0) / 1024)} KB${m.width ? ` · ${m.width}×${m.height}` : ""} · ${used[m.path] ? `dipakai ${used[m.path]}×` : "belum dipakai"}</small>
<form class="inline-form" data-submit="saveAlt" data-id="${m.id}"><input name="alt" value="${m.alt || ""}" placeholder="Teks alternatif" aria-label="Teks alternatif"><button class="btn sm" type="submit">Simpan</button></form>
<div class="inline-form">${m.path.startsWith("seed/") ? "" : html`<label class="btn sm ghost">Ganti file<input type="file" accept="image/*" hidden data-replace="${m.id}" data-path="${m.path}"></label>`}<button class="btn sm danger" type="button" data-act="del-media" data-id="${m.id}" data-path="${m.path}" data-used="${used[m.path] || 0}">Hapus</button></div></div></article>`)}${rows.length ? "" : html`<p class="empty card">Belum ada media.</p>`}</div>`);
};
submits.saveAlt = async (form) => { await db.from("media").update({ alt: form.elements.alt.value.trim() }).eq("id", form.dataset.id); toast("Disimpan"); };

// ---- SEO
const SEO_PAGES = [["home", "Beranda", "/"], ["about", "Tentang", "/about"], ["services", "Layanan", "/services"], ["guide", "Parent Guide", "/parent-guide"], ["contact", "Kontak", "/contact"]];
pages.seo = async () => {
  const rows = await db.from("settings").select("*"), V = Object.assign({}, SETTINGS_DEFAULTS);
  rows.forEach((r) => { V[r.key] = r.value; });
  setPage("seo", "SEO", html`<button class="btn primary" form="seof" type="submit">Simpan SEO</button>`, html`
<form id="seof" class="stack" data-submit="saveSeo">
<section class="card"><header class="card-head"><h2>Umum</h2></header><div class="fields">
<label class="field wide"><span class="lbl">Alamat website</span><input name="site_url" type="url" value="${V.site_url}" placeholder="https://domain-anda.com"></label>
<label class="field wide"><span class="lbl">Deskripsi default</span><textarea name="meta_description" rows="3">${V.meta_description}</textarea></label>
<label class="field wide"><span class="lbl">Sembunyikan seluruh situs dari mesin pencari</span><select name="seo_noindex"><option value="">Tidak (disarankan)</option><option value="1" ${V.seo_noindex ? raw("selected") : ""}>Ya</option></select></label></div>
${imageField("og_image", V.og_image, "Gambar default saat dibagikan", "Ukuran ideal 1200 x 630.")}</section>
${SEO_PAGES.map(([k, l]) => html`<section class="card"><header class="card-head"><h2>${l}</h2></header><div class="fields">
<label class="field wide"><span class="lbl">Judul di Google (ideal maks. 60 karakter)</span><input name="seo_${k}_title" maxlength="80" value="${V[`seo_${k}_title`]}"></label>
<label class="field wide"><span class="lbl">Deskripsi (ideal maks. 160 karakter)</span><textarea name="seo_${k}_desc" rows="2" maxlength="200">${V[`seo_${k}_desc`]}</textarea></label></div></section>`)}</form>`);
};
submits.saveSeo = async (form) => {
  const cur = Object.fromEntries((await db.from("settings").select("*")).map((r) => [r.key, r]));
  const batch = Object.keys(SETTINGS_DEFAULTS).filter((k) => form.elements[k]).map((k) => ({ key: k, value: form.elements[k].value.trim(), tr: (cur[k] || {}).tr || {} }));
  await db.from("settings").upsert(batch, "key"); toast("Pengaturan SEO disimpan");
};

// ---- pengaturan
pages.settings = async () => {
  const rows = await db.from("settings").select("*"), V = Object.assign({}, SETTINGS_DEFAULTS), TR = {};
  rows.forEach((r) => { V[r.key] = r.value; TR[r.key] = r.tr || {}; });
  const inp = (k, l, extra = "") => html`<label class="field"><span class="lbl">${l}</span><input name="${k}" value="${V[k]}" ${raw(extra)}></label>`;
  const SK = ["site_tagline", "meta_description", "hours"], SKL = { site_tagline: "Tagline", meta_description: "Deskripsi website", hours: "Jam operasional (Hari|Jam)" };
  setPage("settings", "Website Settings", html`<button class="btn primary" form="sf" type="submit">Simpan pengaturan</button>`, html`
<form id="sf" class="form-grid" data-submit="saveSettings"><div class="stack">
<section class="card"><header class="card-head"><h2>Informasi umum</h2></header><div class="fields">${inp("site_name", "Nama praktik")}${inp("site_tagline", "Tagline")}
<label class="field wide"><span class="lbl">Deskripsi website (SEO / hasil Google)</span><textarea name="meta_description" rows="3">${V.meta_description}</textarea></label>
<label class="field wide"><span class="lbl">Alamat website (untuk SEO)</span><input name="site_url" value="${V.site_url}" placeholder="https://www.contoh.com"></label></div></section>
<section class="card"><header class="card-head"><h2>WhatsApp</h2></header><div class="fields"><label class="field"><span class="lbl">Nomor WhatsApp</span><input name="wa_number" value="${V.wa_number}" placeholder="6281234567890" inputmode="tel"><small class="hint">Awali dengan 62 (tanpa + atau 0).</small></label>
<label class="field wide"><span class="lbl">Pesan awal otomatis</span><input name="wa_message" value="${V.wa_message}"></label></div></section>
<section class="card"><header class="card-head"><h2>Kontak & lokasi</h2></header><div class="fields">${inp("phone", "Telepon / WhatsApp utama")}${inp("phone2", "Telepon kedua (opsional)")}${inp("email", "Email (opsional)", 'type="email"')}
<label class="field wide"><span class="lbl">Alamat praktik</span><textarea name="address" rows="2">${V.address}</textarea></label>
<label class="field wide"><span class="lbl">Lokasi untuk Google Maps</span><input name="maps_query" value="${V.maps_query}"><small class="hint">Alamat atau nama tempat seperti yang dicari di Google Maps.</small></label>
<label class="field wide"><span class="lbl">Jam operasional</span><textarea name="hours" rows="4">${V.hours}</textarea><small class="hint">Satu baris per hari, format: <code>Hari|Jam</code>, contoh <code>Senin - Jumat|09.00 - 17.00</code>.</small></label></div></section>
<section class="card"><header class="card-head"><h2>Media sosial</h2></header><div class="fields">${["instagram", "facebook", "tiktok", "youtube"].map((k) => inp(k, k[0].toUpperCase() + k.slice(1), 'placeholder="https://…"'))}</div><p class="hint">Kosongkan untuk menyembunyikan ikon.</p></section></div>
<div class="stack"><section class="card"><header class="card-head"><h2>Terjemahan pengaturan</h2></header>
<div class="tabs" data-tabs>${["en", "ace"].map((c, i) => html`<button type="button" class="tab ${i ? "" : "on"}" data-tab="${c}">${LANGN[c]}</button>`)}</div>
${["en", "ace"].map((c, i) => html`<div class="tabpane ${i ? "" : "on"}" data-pane="${c}">${SK.map((k) => html`<label class="field"><span class="lbl">${SKL[k]}</span>${k === "site_tagline" ? html`<input name="trs__${c}__${k}" value="${TR[k]?.[c] || ""}">` : html`<textarea name="trs__${c}__${k}" rows="4">${TR[k]?.[c] || ""}</textarea>`}</label>`)}</div>`)}</section></div></form>
<form class="card pw-card" data-submit="savePassword"><header class="card-head"><h2>Akun admin</h2></header><div class="fields">
<label class="field"><span class="lbl">Email (tidak bisa diubah di sini)</span><input value="${auth.user.email}" disabled></label>
<label class="field"><span class="lbl">Password saat ini</span><input type="password" name="current" required autocomplete="current-password"></label>
<label class="field"><span class="lbl">Password baru (min. 8 karakter)</span><input type="password" name="new" required minlength="8" autocomplete="new-password"></label>
<label class="field"><span class="lbl">Ulangi password baru</span><input type="password" name="confirm" required autocomplete="new-password"></label></div><button class="btn primary" type="submit">Perbarui password</button></form>`);
};
submits.saveSettings = async (form) => {
  const f = form.elements, rows = await db.from("settings").select("*"), cur = Object.fromEntries(rows.map((r) => [r.key, r]));
  const batch = Object.keys(SETTINGS_DEFAULTS).filter((k) => f[k]).map((k) => {
    const tr = Object.assign({}, (cur[k] || {}).tr || {});
    if (["site_tagline", "meta_description", "hours"].includes(k)) { delete tr.en; delete tr.ace; for (const c of ["en", "ace"]) { const v = (f[`trs__${c}__${k}`]?.value || "").trim(); if (v) tr[c] = v; } }
    return { key: k, value: f[k].value.trim(), tr };
  });
  const wa = batch.find((b) => b.key === "wa_number"); if (wa) wa.value = wa.value.replace(/[^\d]/g, "");
  await db.from("settings").upsert(batch, "key"); toast("Pengaturan disimpan");
};
submits.savePassword = async (form) => {
  const f = form.elements;
  if (f.new.value !== f.confirm.value) throw new Error("Konfirmasi password tidak sama.");
  if (f.new.value.length < 8) throw new Error("Password baru minimal 8 karakter.");
  try { await auth.login(auth.user.email, f.current.value); } catch (e) { throw new Error("Password saat ini salah."); }
  await auth.changePassword(f.new.value); form.reset(); toast("Password diperbarui");
};

// ---------------------------------------------------------------- aksi (klik)
const acts = {
  async toggle(b) { const v = b.dataset.field === "status" ? b.dataset.val : b.dataset.val === "1"; await db.from(b.dataset.table).update({ [b.dataset.field]: v }).eq("id", b.dataset.id); render(); },
  async move(b) { const rows = await db.from(b.dataset.table).select("id,sort_order").order("sort_order").order("id"); await move(b.dataset.table, rows, +b.dataset.id, +b.dataset.dir); render(); },
  async "move-item"(b) { const { parts } = hashInfo(); const rows = await db.from("items").select("id,sort_order").eq("kind", parts[1]).order("sort_order").order("id"); await move("items", rows, +b.dataset.id, +b.dataset.dir); render(); },
  async "del-item"(b) { if (!confirm("Hapus item ini?")) return; await db.from("items").delete().eq("id", b.dataset.id); render(); },
  async del(b) { if (!confirm(`Hapus “${b.dataset.name}”?`)) return; await db.from(b.dataset.table).delete().eq("id", b.dataset.id); toast("Dihapus"); render(); },
  async "del-booking"(b) { if (!confirm(`Hapus booking dari ${b.dataset.name}?`)) return; await db.from("bookings").delete().eq("id", b.dataset.id); render(); },
  async "del-media"(b) {
    if (!confirm("Hapus media ini?" + (+b.dataset.used ? " Gambar ini sedang dipakai di website." : ""))) return;
    if (!b.dataset.path.startsWith("seed/")) await storage.remove(b.dataset.path);
    await db.from("media").delete().eq("id", b.dataset.id); toast("Dihapus"); render();
  },
};

// ---------------------------------------------------------------- picker gambar + markdown
let onPick = null;
async function loadPicker() {
  const grid = $("#picker-grid"); grid.innerHTML = "";
  const list = await db.from("media").select("*").order("created_at", { ascending: false }).order("id", { ascending: false });
  list.forEach((m) => { const b = document.createElement("button"); b.type = "button"; b.className = "pick"; b.title = m.alt || m.original; b.innerHTML = `<img src="${esc(mu(m.path))}" alt="${esc(m.alt || "")}" loading="lazy">`; b.onclick = () => { $("#picker").hidden = true; onPick && onPick(m.path, mu(m.path)); }; grid.appendChild(b); });
}
const openPicker = (cb) => { onPick = cb; $("#picker").hidden = false; guard(loadPicker); };
function mdAction(body, k) {
  const wrap = (a, z, ph) => { const s = body.selectionStart, e = body.selectionEnd, v = body.value, sel = v.slice(s, e) || ph; body.value = v.slice(0, s) + a + sel + z + v.slice(e); body.focus(); body.selectionStart = s + a.length; body.selectionEnd = s + a.length + sel.length; };
  const line = (p, ph) => { const s = body.selectionStart, v = body.value, ls = v.lastIndexOf("\n", s - 1) + 1; let le = v.indexOf("\n", body.selectionEnd); if (le < 0) le = v.length; const seg = v.slice(ls, le) || ph; const o = seg.split("\n").map((l, i) => (p === "1. " ? i + 1 + ". " : p) + l).join("\n"); body.value = v.slice(0, ls) + (ls > 0 && v[ls - 1] !== "\n" ? "\n" : "") + o + v.slice(le); body.focus(); };
  ({ b: () => wrap("**", "**", "teks tebal"), i: () => wrap("*", "*", "teks miring"), h2: () => line("## ", "Judul bagian"), h3: () => line("### ", "Subjudul"), ul: () => line("- ", "Poin"), ol: () => line("1. ", "Langkah"), tip: () => line("> ", "Tips atau catatan penting"), link: () => wrap("[", "](https://)", "teks tautan"), img: () => openPicker((name) => wrap("\n\n![Deskripsi gambar](" + name + ")\n\n", "", "")) })[k]();
}

// ---------------------------------------------------------------- event global
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-act],[data-pick],[data-clear],[data-md],#logout,#menu-btn,#scrim,[data-close],[data-dismiss],#toggle-preview,.tab,#md-preview-tab,#dz-go");
  if (!t) return;
  if (t.dataset.act) return guard(() => acts[t.dataset.act](t));
  if (t.id === "logout") { auth.logout(); return showLogin(); }
  if (t.id === "menu-btn" || t.id === "scrim") { $("#side").classList.toggle("open"); $("#scrim").classList.toggle("show"); return; }
  if (t.hasAttribute("data-close")) { $("#picker").hidden = true; return; }
  if (t.hasAttribute("data-dismiss")) { try { localStorage.setItem("sampleNote", "1"); } catch (x) {} $("#sample-note").hidden = true; return; }
  if (t.id === "toggle-preview") { const ed = $("#editor"); innerWidth <= 1280 ? ed.classList.toggle("show-preview") : ed.classList.toggle("no-preview"); return; }
  if (t.id === "dz-go") { const fs = $("#dz-input").files; if (!fs.length) return toast("Pilih file dulu", true); return guard(async () => { toast("Mengunggah…"); await uploadFiles(Array.from(fs)); toast("Gambar diunggah"); render(); }); }
  if (t.hasAttribute("data-md")) return mdAction($("#body"), t.dataset.md);
  if (t.hasAttribute("data-pick")) { const box = t.closest("[data-imgfield]"); return openPicker((name, url) => { $("input[type=hidden]", box).value = name; $(".thumb", box).src = url; $(".fname", box).textContent = name; }); }
  if (t.hasAttribute("data-clear")) { const box = t.closest("[data-imgfield]"); $("input[type=hidden]", box).value = ""; $(".thumb", box).src = "/assets/img/placeholder.svg"; $(".fname", box).textContent = "Belum ada gambar"; return; }
  if (t.classList.contains("tab")) { const tabs = t.closest("[data-tabs]"), scope = tabs.closest("section,form,.card") || document; $$(".tab", tabs).forEach((x) => x.classList.toggle("on", x === t)); $$("[data-pane]", scope).forEach((p) => p.classList.toggle("on", p.dataset.pane === t.dataset.tab)); if (t.id === "md-preview-tab") $("#md-out").innerHTML = md($("#body").value) || "<em>Belum ada isi.</em>"; }
});
document.addEventListener("submit", (e) => {
  const form = e.target; if (!form.dataset.submit) return;
  e.preventDefault(); const btns = $$("button[type=submit]").filter((b) => b.form === form || form.contains(b)); btns.forEach((b) => (b.disabled = true));
  guard(() => submits[form.dataset.submit](form, e)).finally(() => btns.forEach((b) => (b.disabled = false)));
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.matches("[data-bk]")) guard(async () => { await db.from("bookings").update({ status: t.value }).eq("id", t.dataset.bk); t.className = "st-" + t.value; toast("Status diperbarui"); });
  if (t.id === "picker-file") guard(async () => { toast("Mengunggah…"); await uploadFiles(Array.from(t.files)); t.value = ""; toast("Gambar diunggah"); await loadPicker(); });
  if (t.matches("[data-replace]")) guard(async () => {
    const f = t.files[0]; if (!f) return; const s = await shrink(f);
    await storage.upload(t.dataset.path, s.blob, s.type);
    await db.from("media").update({ size: s.blob.size, width: s.w || null, height: s.h || null, original: f.name }).eq("id", t.dataset.replace); toast("File diganti"); render();
  });
});
document.addEventListener("dragover", (e) => { const dz = e.target.closest && e.target.closest("#dz"); if (dz) { e.preventDefault(); dz.classList.add("drag"); } });
document.addEventListener("dragleave", (e) => { const dz = e.target.closest && e.target.closest("#dz"); if (dz) dz.classList.remove("drag"); });
document.addEventListener("drop", (e) => { const dz = e.target.closest && e.target.closest("#dz"); if (!dz) return; e.preventDefault(); dz.classList.remove("drag"); guard(async () => { toast("Mengunggah…"); await uploadFiles(Array.from(e.dataTransfer.files)); toast("Gambar diunggah"); render(); }); });
document.addEventListener("keydown", (e) => e.key === "Escape" && ($("#picker").hidden = true));
$("#picker").addEventListener("click", (e) => e.target.id === "picker" && ($("#picker").hidden = true));

// ---------------------------------------------------------------- router
let seq = 0;
async function render() {
  if (!auth.user) return showLogin();
  if (!$("#view")) layout();
  const n = ++seq, p = hashInfo(), name = p.parts[0] || "overview";
  const fn = pages[name] || pages.overview;
  await guard(() => fn(p));
}
window.addEventListener("hashchange", () => { $("#side")?.classList.remove("open"); $("#scrim")?.classList.remove("show"); render(); });
async function start() {
  document.body.classList.remove("login-body");
  if (!configured) { root.innerHTML = '<main class="login-card"><h1>Belum terhubung ke Supabase</h1><p>Buka <code>js/config.js</code>, isi <code>SUPABASE_URL</code> dan <code>SUPABASE_ANON_KEY</code>, lalu muat ulang (lihat PANDUAN.md).</p></main>'; document.body.classList.add("login-body"); return; }
  if (!auth.user) return showLogin();
  try { const s = await db.from("settings").select("value").eq("key", "site_name").limit(1); if (s[0]) siteName = s[0].value; } catch (e) {}
  layout(); render();
}
start();

// ---- seret & lepas untuk mengurutkan (mouse dan sentuh); tombol panah tetap bisa dipakai
const rowOf = (el) => el.closest(".row-card, .row-item");
document.addEventListener("click", (e) => { if (e.target.closest(".grip")) e.preventDefault(); });   // jangan membuka/menutup item
document.addEventListener("pointerdown", (e) => {
  const grip = e.target.closest(".grip"), row = grip && rowOf(grip);
  if (!row || e.button) return;
  e.preventDefault();
  const list = row.parentElement, rows = () => [...list.children].filter((x) => x.matches(".row-card, .row-item"));
  const before = rows(), idOf = (x) => +x.querySelector("[data-dir]").dataset.id;
  let y = e.clientY;
  row.classList.add("dragging");
  // baris yang diseret tetap di tempatnya di DOM; tetangganya yang dipindahkan melewatinya
  const place = () => {
    for (let p; (p = row.previousElementSibling) && before.includes(p) && y < p.getBoundingClientRect().top + p.offsetHeight / 2; ) row.after(p);
    for (let n; (n = row.nextElementSibling) && before.includes(n) && y > n.getBoundingClientRect().top + n.offsetHeight / 2; ) row.before(n);
  };
  const scroll = setInterval(() => { const d = y < 90 ? -12 : y > innerHeight - 70 ? 12 : 0; if (d) { window.scrollBy({ top: d, behavior: "instant" }); place(); } }, 16);
  const onMove = (ev) => { y = ev.clientY; place(); };
  const onEnd = (ev) => {
    clearInterval(scroll); row.classList.remove("dragging");
    removeEventListener("pointermove", onMove); removeEventListener("pointerup", onEnd); removeEventListener("pointercancel", onEnd);
    const after = rows();
    if (ev.type === "pointercancel" || after.every((x, i) => x === before[i])) { if (ev.type === "pointercancel") render(); return; }
    guard(async () => {
      const table = row.querySelector("[data-dir]").dataset.table || "items";
      await Promise.all(after.map((x, i) => db.from(table).update({ sort_order: i }).eq("id", idOf(x))));
      toast("Urutan disimpan");
      await render();
    });
  };
  addEventListener("pointermove", onMove); addEventListener("pointerup", onEnd); addEventListener("pointercancel", onEnd);
});
