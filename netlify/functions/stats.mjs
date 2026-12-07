// Statistiques anonymes et agrégées de la Boussole 2027.
// POST /api/stats  -> enregistre un événement ("start" ou "done"), sans IP, sans cookie, sans identifiant.
// GET  /api/stats  -> renvoie les agrégats, uniquement avec l'en-tête Authorization: Bearer <STATS_KEY>.
import { getStore } from "@netlify/blobs";
import { timingSafeEqual } from "node:crypto";

const LANGS = ["fr","en","es","de","pt","pl","it","el","ar","sv","fi","nl","da","vls"];
const ID = /^[a-z0-9]{2,20}$/;
const json = (obj, status = 200) => new Response(JSON.stringify(obj), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });

function sameKey(given, expected) {
  const a = Buffer.from(String(given || "")), b = Buffer.from(String(expected || ""));
  return a.length === b.length && b.length >= 12 && timingSafeEqual(a, b);
}

function empty() { return { start: 0, done: 0, lang: {}, top: {}, ax: {}, imp: {}, neutralHeavy: 0 }; }

function apply(agg, ev) {
  const inc = (o, k) => { o[k] = (o[k] || 0) + 1; };
  if (ev.type === "start") { agg.start++; inc(agg.lang, ev.lang); return; }
  agg.done++;
  if (ev.top) inc(agg.top, ev.top);
  let answered = 0, neutral = 0;
  for (const [id, v] of Object.entries(ev.ans)) {
    agg.ax[id] ||= {}; inc(agg.ax[id], v === null ? "null" : String(v));
    if (v !== null) { answered++; if (v === 0) neutral++; }
  }
  for (const [id, w] of Object.entries(ev.imp)) { agg.imp[id] ||= {}; inc(agg.imp[id], String(w)); }
  if (answered >= 8 && neutral / answered >= 0.6) agg.neutralHeavy++;
}

function clean(body) {
  if (!body || typeof body !== "object") return null;
  const type = body.type === "start" ? "start" : body.type === "done" ? "done" : null;
  if (!type) return null;
  const lang = LANGS.includes(body.lang) ? body.lang : "autre";
  if (type === "start") return { type, lang };
  const ans = {}, imp = {};
  let n = 0;
  for (const [id, v] of Object.entries(body.ans || {})) {
    if (!ID.test(id) || ++n > 60) continue;
    if (v === null || (Number.isInteger(v) && v >= -3 && v <= 3)) ans[id] = v;
  }
  for (const [id, w] of Object.entries(body.imp || {})) {
    if (ID.test(id) && [1, 2, 3].includes(w) && id in ans) imp[id] = w;
  }
  const top = typeof body.top === "string" && ID.test(body.top) ? body.top : null;
  if (Object.keys(ans).length < 5) return null;
  return { type, lang, ans, imp, top };
}

export default async (req) => {
  const store = getStore({ name: "boussole-stats", consistency: "strong" });

  if (req.method === "GET" && new URL(req.url).searchParams.get("public") === "1") {
    const { blobs } = await store.list({ prefix: "jour-" });
    let total = 0;
    for (const b of blobs) { const d = await store.get(b.key, { type: "json" }); total += d?.done || 0; }
    return new Response(JSON.stringify({ total }), { headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=0, must-revalidate",
      "netlify-cdn-cache-control": "public, durable, max-age=120, stale-while-revalidate=600" } });
  }

  if (req.method === "GET") {
    const auth = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!process.env.STATS_KEY) return json({ error: "STATS_KEY non configurée sur Netlify" }, 503);
    if (!sameKey(auth, process.env.STATS_KEY)) return json({ error: "Accès refusé" }, 401);
    const { blobs } = await store.list({ prefix: "jour-" });
    const days = {};
    for (const b of blobs) days[b.key.slice(5)] = await store.get(b.key, { type: "json" });
    return json({ days, generated: new Date().toISOString() });
  }

  if (req.method === "POST") {
    const text = await req.text();
    if (text.length > 4000) return json({ ok: false }, 413);
    let ev; try { ev = clean(JSON.parse(text)); } catch { ev = null; }
    if (!ev) return json({ ok: false }, 400);
    const key = "jour-" + new Date().toISOString().slice(0, 10);
    for (let i = 0; i < 6; i++) {
      const cur = await store.getWithMetadata(key, { type: "json" });
      const agg = cur?.data || empty();
      apply(agg, ev);
      const opts = cur?.etag ? { onlyIfMatch: cur.etag } : { onlyIfNew: true };
      const r = await store.setJSON(key, agg, opts);
      if (r?.modified !== false) return json({ ok: true });
    }
    return json({ ok: false }, 409);
  }

  return json({ error: "Méthode non autorisée" }, 405);
};

export const config = { path: "/api/stats" };
