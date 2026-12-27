// Klien Supabase mini (tanpa library/CDN): bicara langsung ke REST API Supabase.
// Dipakai situs publik (baca data, kirim booking) dan panel admin (login, simpan, unggah gambar).
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "/js/config.js";

export const configured = !/GANTI-DENGAN/.test(SUPABASE_URL + SUPABASE_ANON_KEY);
const BASE = SUPABASE_URL.replace(/\/$/, "");
const SKEY = "lk-session";

// ---------- sesi login (disimpan di browser admin)
let session = null;
try { session = JSON.parse(localStorage.getItem(SKEY) || "null"); } catch (e) {}
function saveSession(s) {
  session = s;
  try { s ? localStorage.setItem(SKEY, JSON.stringify(s)) : localStorage.removeItem(SKEY); } catch (e) {}
}
function fromAuth(j) {
  return { access_token: j.access_token, refresh_token: j.refresh_token,
           expires_at: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600), email: (j.user && j.user.email) || (session && session.email) || "" };
}
async function token() {
  if (!session) return null;
  if (session.expires_at - 60 < Date.now() / 1000) {           // hampir kedaluwarsa -> perpanjang
    try {
      const r = await fetch(`${BASE}/auth/v1/token?grant_type=refresh_token`, {
        method: "POST", headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: session.refresh_token }) });
      if (!r.ok) throw new Error("expired");
      saveSession(fromAuth(await r.json()));
    } catch (e) { saveSession(null); return null; }
  }
  return session.access_token;
}
async function headers(extra) {
  const t = await token();
  const h = { apikey: SUPABASE_ANON_KEY };                       // kunci "anon" (eyJ...) maupun "publishable" (sb_publishable_...)
  if (t) h.Authorization = "Bearer " + t;                        // admin yang sudah login
  else if (SUPABASE_ANON_KEY.startsWith("eyJ")) h.Authorization = "Bearer " + SUPABASE_ANON_KEY;
  return Object.assign(h, extra || {});
}
async function fail(r) {
  let m = r.statusText;
  try { const j = await r.json(); m = j.message || j.msg || j.error_description || j.error || m; } catch (e) {}
  const e = new Error(m); e.status = r.status; return e;
}

// ---------- auth
export const auth = {
  get user() { return session ? { email: session.email } : null; },
  async login(email, password) {
    const r = await fetch(`${BASE}/auth/v1/token?grant_type=password`, {
      method: "POST", headers: { apikey: SUPABASE_ANON_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }) });
    if (!r.ok) throw await fail(r);
    saveSession(fromAuth(await r.json()));
    return session;
  },
  logout() { saveSession(null); },
  async changePassword(password) {
    const r = await fetch(`${BASE}/auth/v1/user`, { method: "PUT", headers: await headers({ "Content-Type": "application/json" }), body: JSON.stringify({ password }) });
    if (!r.ok) throw await fail(r);
  },
};

// ---------- query builder: db.from("tabel").select("*").eq("id", 1).order("sort_order")
class Q {
  constructor(table) { this.t = table; this.p = new URLSearchParams(); this.m = "GET"; this.body = null; this.h = {}; this.one = false; }
  select(c = "*") { this.p.set("select", c); return this; }
  eq(c, v) { this.p.append(c, "eq." + v); return this; }
  neq(c, v) { this.p.append(c, "neq." + v); return this; }
  lte(c, v) { this.p.append(c, "lte." + v); return this; }
  gte(c, v) { this.p.append(c, "gte." + v); return this; }
  in(c, a) { this.p.append(c, "in.(" + a.join(",") + ")"); return this; }
  order(c, o = {}) { const prev = this.p.get("order"); this.p.set("order", (prev ? prev + "," : "") + c + (o.ascending === false ? ".desc" : ".asc")); return this; }
  limit(n) { this.p.set("limit", n); return this; }
  single() { this.one = true; return this; }
  insert(row) { this.m = "POST"; this.body = row; this.h.Prefer = "return=representation"; return this; }
  insertQuiet(row) { this.m = "POST"; this.body = row; this.h.Prefer = "return=minimal"; return this; }   // untuk pengunjung (tanpa hak baca)
  update(row) { this.m = "PATCH"; this.body = row; this.h.Prefer = "return=representation"; return this; }
  upsert(row, onConflict) { this.m = "POST"; this.body = row; if (onConflict) this.p.set("on_conflict", onConflict); this.h.Prefer = "resolution=merge-duplicates,return=representation"; return this; }
  delete() { this.m = "DELETE"; this.h.Prefer = "return=minimal"; return this; }
  then(res, rej) { return this.run().then(res, rej); }
  async run() {
    const url = `${BASE}/rest/v1/${this.t}?${this.p}`;
    const h = await headers(Object.assign({}, this.body ? { "Content-Type": "application/json" } : {}, this.h));
    if (this.one) h.Accept = "application/vnd.pgrst.object+json";
    // pengunjung: simpan hasil baca 60 detik agar pindah halaman langsung tampil
    const key = this.m === "GET" && !session && !location.pathname.startsWith("/admin") ? "bh:" + url + this.one : null;
    if (key) try { const [at, data] = JSON.parse(sessionStorage.getItem(key)); if (Date.now() - at < 60000) return data; } catch (e) {}
    const r = await fetch(url, { method: this.m, headers: h, body: this.body ? JSON.stringify(this.body) : undefined });
    if (!r.ok) throw await fail(r);
    if (r.status === 204) return null;
    const txt = await r.text();
    const out = txt ? JSON.parse(txt) : null;
    if (key) try { sessionStorage.setItem(key, JSON.stringify([Date.now(), out])); } catch (e) {}
    return out;
  }
}
export const db = {
  from: (t) => new Q(t),
  async rpc(fn) {   // panggil fungsi database tanpa argumen
    const r = await fetch(`${BASE}/rest/v1/rpc/${fn}`, { method: "POST", headers: await headers({ "Content-Type": "application/json" }), body: "{}" });
    if (!r.ok) throw await fail(r);
    return r.json();
  },
};

// ---------- storage (bucket publik "media")
export const storage = {
  url(path) { return `${BASE}/storage/v1/object/public/media/${path.split("/").map(encodeURIComponent).join("/")}`; },
  async upload(path, blob, contentType) {
    const r = await fetch(`${BASE}/storage/v1/object/media/${path.split("/").map(encodeURIComponent).join("/")}`, {
      method: "POST", headers: await headers({ "Content-Type": contentType || blob.type || "application/octet-stream", "x-upsert": "true", "cache-control": "max-age=3600" }), body: blob });
    if (!r.ok) throw await fail(r);
  },
  async remove(path) {
    const r = await fetch(`${BASE}/storage/v1/object/media`, { method: "DELETE", headers: await headers({ "Content-Type": "application/json" }), body: JSON.stringify({ prefixes: [path] }) });
    if (!r.ok) throw await fail(r);
  },
};
