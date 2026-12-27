// Mode statis: data dari data.js. Versi Supabase ada di /disabled-admin/db.supabase.js
import D from "/js/data.js";
export const configured = true;
export const auth = { user: null };
export const storage = { url: (p) => "/assets/" + p };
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
export const db = { from: (t) => new Q(t) };
