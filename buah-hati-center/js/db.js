// Situs publik memakai Supabase bila sudah terisi; bila belum/gagal, memakai data.js. Admin selalu Supabase.
let D;   // data bawaan, hanya diunduh bila Supabase belum siap
import * as sb from "/js/db.supabase.js";
class Q {
  constructor(t) { this.r = [...(D[t] || [])]; this.o = []; this.one = false; }
  select() { return this; }
  eq(c, v) { this.r = this.r.filter((x) => String(x[c]) === String(v)); return this; }
  neq(c, v) { this.r = this.r.filter((x) => String(x[c]) !== String(v)); return this; }
  lte(c, v) { this.r = this.r.filter((x) => x[c] <= v); return this; }
  gte(c, v) { this.r = this.r.filter((x) => x[c] >= v); return this; }
  in(c, v) { this.r = this.r.filter((x) => v.includes(x[c])); return this; }
  order(c, o) { this.o.push([c, o && o.ascending === false ? -1 : 1]); return this; }
  limit(n) { this.n = n; return this; }
  single() { this.one = true; return this; }
  maybeSingle() { return this.single(); }
  then(ok, no) {
    const r = this.r.sort((a, b) => { for (const [c, d] of this.o) if (a[c] !== b[c]) return (a[c] > b[c] ? 1 : -1) * d; return 0; }).slice(0, this.n);
    return Promise.resolve(this.one ? r[0] || null : r).then(ok, no);
  }
}
const isAdmin = location.pathname.startsWith("/admin");
let live = isAdmin;
let cached = false;   // cek sekali per sesi agar pindah halaman lebih cepat
try { cached = sessionStorage.getItem("bh-live") === "1"; } catch (e) {}
if (cached) live = true;
else if (!isAdmin && sb.configured) {
  try {
    // permintaan yang sama dipakai ulang oleh loadBase (tersimpan 60 detik), jadi tidak ada bolak-balik tambahan
    const q = Promise.all([sb.db.from("content").select("*"), sb.db.from("articles").select("author").limit(1), sb.db.from("settings").select("*")]);   // gagal bila setup.sql baru belum dijalankan
    const [r] = await Promise.race([q, new Promise((_, no) => setTimeout(no, 3000))]);
    live = r.length > 0;
    if (live) try { sessionStorage.setItem("bh-live", "1"); } catch (e) {}
  } catch (e) {}
}
if (!live) D = (await import("/js/data.js")).default;
export const configured = isAdmin ? sb.configured : true;
export const auth = sb.auth;
export const db = live ? sb.db : { from: (t) => new Q(t) };
export const storage = live ? sb.storage : { url: (p) => "/assets/" + p };
