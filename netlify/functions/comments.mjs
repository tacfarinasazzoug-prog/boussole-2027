// Commentaires publics de la Boussole 2027 (publiés immédiatement, supprimables par l'éditeur).
// GET    /api/comments            -> 200 derniers commentaires
// POST   /api/comments            -> { name, text, lang, hp, ms } ; hp = champ piège, ms = temps passé sur le formulaire
// DELETE /api/comments?id=...     -> suppression, avec Authorization: Bearer <STATS_KEY>
// Anti-abus : aucune IP conservée ; seule une empreinte hachée (IP + jour + clé secrète) limite à 5 messages par jour.
import { getStore } from "@netlify/blobs";
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

const LANGS = ["fr","en","es","de","pt","pl","it","el","ar","sv","fi","nl","da","vls"];
const json = (obj, status = 200, extra = {}) => new Response(JSON.stringify(obj), {
  status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...extra } });
const sameKey = (g, e) => { const a = Buffer.from(String(g || "")), b = Buffer.from(String(e || "")); return a.length === b.length && b.length >= 12 && timingSafeEqual(a, b); };
const tidy = s => String(s || "").replace(/[\u0000-\u0008\u000B-\u001F\u007F​-‏‪-‮]/g, "").replace(/\n{3,}/g, "\n\n").trim();
const LINK = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|fr|net|org|io|ru|xyz|info|biz|top|link)\b)/i;

export default async (req) => {
  const store = getStore({ name: "boussole-comments", consistency: "strong" });
  const url = new URL(req.url);

  if (req.method === "GET") {
    const { blobs } = await store.list({ prefix: "c-" });
    const keys = blobs.map(b => b.key).sort().reverse().slice(0, 200);
    const items = (await Promise.all(keys.map(k => store.get(k, { type: "json" })))).filter(Boolean);
    return json({ items }, 200, { "cache-control": "public, max-age=0, must-revalidate", "netlify-cdn-cache-control": "public, durable, max-age=20, stale-while-revalidate=60" });
  }

  if (req.method === "DELETE") {
    const auth = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!process.env.STATS_KEY) return json({ error: "STATS_KEY non configurée sur Netlify" }, 503);
    if (!sameKey(auth, process.env.STATS_KEY)) return json({ error: "Accès refusé" }, 401);
    const id = url.searchParams.get("id") || "";
    if (!/^c-\d{13}-[a-f0-9]{8}$/.test(id)) return json({ error: "Identifiant invalide" }, 400);
    await store.delete(id);
    return json({ ok: true });
  }

  if (req.method === "POST") {
    const raw = await req.text();
    if (raw.length > 6000) return json({ ok: false, e: "long" }, 413);
    let b; try { b = JSON.parse(raw); } catch { return json({ ok: false, e: "bad" }, 400); }
    if (b.hp) return json({ ok: true });                       // robot : on fait semblant
    if (!(Number(b.ms) >= 4000)) return json({ ok: false, e: "fast" }, 400);
    const text = tidy(b.text).slice(0, 1200), name = tidy(b.name).replace(/\s+/g, " ").slice(0, 40);
    if (text.length < 3 || text.length > 1000) return json({ ok: false, e: "len" }, 400);
    if (LINK.test(text) || LINK.test(name)) return json({ ok: false, e: "link" }, 400);

    const ip = req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for") || "";
    const day = new Date().toISOString().slice(0, 10);
    const fp = createHash("sha256").update(ip + "|" + day + "|" + (process.env.STATS_KEY || "boussole")).digest("hex").slice(0, 24);
    const rl = getStore({ name: "boussole-comments-rl", consistency: "strong" });
    const n = (await rl.get(day + "-" + fp, { type: "json" })) || 0;
    if (n >= 5) return json({ ok: false, e: "rate" }, 429);
    await rl.setJSON(day + "-" + fp, n + 1);

    const id = "c-" + Date.now() + "-" + randomBytes(4).toString("hex");
    const item = { id, t: new Date().toISOString(), name: name || null, text, lang: LANGS.includes(b.lang) ? b.lang : "fr" };
    await store.setJSON(id, item);
    return json({ ok: true, item });
  }

  return json({ error: "Méthode non autorisée" }, 405);
};

export const config = { path: "/api/comments" };
