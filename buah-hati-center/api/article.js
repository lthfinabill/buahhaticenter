// Menyisipkan judul, deskripsi, gambar, dan isi artikel ke HTML sebelum dikirim (untuk Google & pratinjau WhatsApp).
import { query, siteUrl, today, esc, SITE } from "./_lib.js";
export default async function handler(req, res) {
  const { slug = "", lang = "" } = req.query;
  let html;
  try {
    const r = await fetch(`https://${req.headers.host}/article`, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(r.status);
    html = await r.text();
  } catch (e) {   // cadangan bila templat tidak terambil
    html = '<!doctype html><html lang="id" data-page="article"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title></title><meta name="description" content=""><link rel="stylesheet" href="/css/site.css"><script type="module" src="/js/public.js"></script></head><body></body></html>';
  }
  let a = null, ok = true;
  try { a = (await query(`articles?select=*&slug=eq.${encodeURIComponent(slug)}&status=eq.published&published_at=lte.${today()}`))[0]; } catch (e) { ok = false; }
  if (a) {
    const base = await siteUrl();
    const tr = (a.tr && a.tr[lang]) || {};
    const title = (!lang && a.seo_title) || tr.title || a.title, desc = (!lang && a.seo_description) || tr.summary || a.summary || "";
    const url = `${base}${lang ? "/" + lang : ""}/parent-guide/${encodeURIComponent(a.slug)}`;
    const img = /^https:\/\/.+\.(png|jpe?g|webp)$/i.test(a.image) ? a.image
      : /^(?!seed\/).+\.(png|jpe?g|webp)$/i.test(a.image || "") ? `${(await import("../js/config.js")).SUPABASE_URL}/storage/v1/object/public/media/${a.image}` : `${base}/assets/img/og.png`;
    const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description: desc, image: img, datePublished: a.published_at, author: { "@type": "Person", name: a.author || "Tim Buah Hati Center" }, mainEntityOfPage: url }).replace(/</g, "\\u003c");
    const meta = `<meta property="og:type" content="article"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${esc(img)}"><meta property="og:url" content="${esc(url)}"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${esc(url)}"><meta name="author" content="${esc(a.author || "Tim Buah Hati Center")}">${a.noindex ? '<meta name="robots" content="noindex">' : ""}<script type="application/ld+json" data-article>${ld}</script>`;
    html = html
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}${!lang && a.seo_title ? "" : " — Buah Hati Center"}</title>`)
      .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(desc)}">`)
      .replace("</head>", () => meta + "</head>")
      .replace(/<noscript>[\s\S]*?<\/noscript>/, () => `<noscript><article><h1>${esc(title)}</h1><p>${esc(tr.body || a.body).replace(/\n+/g, "</p><p>")}</p></article></noscript>`);
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", ok ? "public, s-maxage=60, stale-while-revalidate=600" : "no-store");
  res.end(html);
}
