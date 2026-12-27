import { query, siteUrl, today, esc } from "./_lib.js";
export default async function handler(req, res) {
  const base = await siteUrl();
  let arts = [], ok = true;
  try { arts = await query(`articles?select=slug&status=eq.published&noindex=is.false&published_at=lte.${today()}`); } catch (e) { ok = false; }
  const urls = ["/", "/about", "/services", "/parent-guide", "/contact", ...arts.map((a) => "/parent-guide/" + encodeURIComponent(a.slug))];
  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", ok ? "public, s-maxage=600, stale-while-revalidate=3600" : "no-store");
  res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(base + u)}</loc></url>`).join("\n")}\n</urlset>\n`);
}
