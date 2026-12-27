import { SUPABASE_URL, SUPABASE_ANON_KEY } from "../js/config.js";
export const SITE = "https://buah-hati-center.vercel.app";
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export async function query(path) {
  const h = { apikey: SUPABASE_ANON_KEY };
  if (SUPABASE_ANON_KEY.startsWith("eyJ")) h.Authorization = "Bearer " + SUPABASE_ANON_KEY;
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, { headers: h, signal: AbortSignal.timeout(5000) });
  if (!r.ok) throw new Error("supabase " + r.status);
  return r.json();
}
export const today = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);   // WIB
export async function siteUrl() {
  try { const r = await query("settings?select=value&key=eq.site_url"); const v = r[0] && r[0].value; if (/^https:\/\//.test(v)) return v.replace(/\/$/, ""); } catch (e) {}
  return SITE;
}
