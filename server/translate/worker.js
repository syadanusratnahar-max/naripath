/* NariPath translation service: a Cloudflare Worker.
 *
 * The app sends either a photo or some text. The worker
 *   1. reads the writing in the photo and puts it into plain English with a vision model
 *      (@cf/meta/llama-4-scout-17b-16e-instruct, falling back to Mistral Small 3.1), then
 *   2. turns the English into Bangla with IndicTrans2 (@cf/ai4bharat/indictrans2-en-indic-1B),
 *      which is made for Indian-subcontinent languages and writes natural Bangla.
 * Nothing is stored: Cloudflare's Workers AI keeps no inputs and does not train on them.
 *
 * Routes (POST, JSON):
 *   /read       {image:"data:image/jpeg;base64,...", lang:"ar|ja|zh|en|fr|auto"}
 *               -> {lang, original, english, bangla}
 *   /translate  {text:"...", lang:"ar|ja|zh|en|fr|auto", word:true|false}
 *               -> {lang, original, english, bangla}
 *   GET /       -> {ok:true}   (lets the app check the service is up)
 *
 * Set ALLOWED_ORIGINS (comma-separated) in wrangler.toml so only NariPath can use your free allowance.
 */
const VISION = ["@cf/meta/llama-4-scout-17b-16e-instruct", "@cf/mistralai/mistral-small-3.1-24b-instruct"];
const TO_BN = "@cf/ai4bharat/indictrans2-en-indic-1B";
const NAMES = { ar: "Arabic", ja: "Japanese", zh: "Chinese", en: "English", fr: "French", auto: "any language" };
const MAX_IMAGE = 1_500_000;   // characters of base64, about 1.1 MB of JPEG
const MAX_TEXT = 4000;

const SCHEMA = {
  type: "object",
  properties: {
    language: { type: "string", description: "ISO 639-1 code of the writing, e.g. ar, ja, zh, en, fr" },
    original: { type: "string", description: "All readable text exactly as written, keeping line breaks" },
    english: { type: "string", description: "Faithful, simple English translation of the text, same line breaks" }
  },
  required: ["language", "original", "english"]
};

function cors(req, env) {
  const origin = req.headers.get("Origin") || "";
  const allowed = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  const ok = !allowed.length || allowed.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  return {
    ok,
    headers: {
      "Access-Control-Allow-Origin": ok ? origin || "*" : "null",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin",
      "Cache-Control": "no-store"
    }
  };
}
const json = (obj, status, headers) => new Response(JSON.stringify(obj), { status, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } });

function parseModelJSON(out) {
  let r = out && (out.response ?? out.result ?? out);
  if (r && typeof r === "object" && r.choices) r = r.choices[0]?.message?.content;
  if (typeof r === "object" && r) return r;
  const s = String(r || "");
  const m = s.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try { return JSON.parse(m[0]); } catch { return null; }
}

async function vision(env, image, lang) {
  const sys = "You read writing in photos for a Bangladeshi woman who works abroad and cannot read the local language. " +
    "Copy every readable piece of text exactly as written (signs, labels, forms, handwriting), top to bottom, keeping line breaks. " +
    "Then translate it into simple, faithful English with the same line breaks. Keep numbers, dates, money amounts and names exactly. " +
    "Do not add explanations. If there is no readable text, return empty strings. Answer only with JSON.";
  const user = `The writing is probably in ${NAMES[lang] || NAMES.auto}. Return JSON with language, original and english.`;
  let lastErr;
  for (const model of VISION) {
    try {
      const out = await env.AI.run(model, {
        messages: [
          { role: "system", content: sys },
          { role: "user", content: [{ type: "text", text: user }, { type: "image_url", image_url: { url: image } }] }
        ],
        response_format: { type: "json_schema", json_schema: SCHEMA },
        max_tokens: 1500,
        temperature: 0
      });
      const j = parseModelJSON(out);
      if (j && typeof j.original === "string") return j;
      lastErr = new Error("unreadable model answer");
    } catch (e) { lastErr = e; }
  }
  throw lastErr || new Error("vision failed");
}

async function toEnglish(env, text, lang, word) {
  if (lang === "en") return text;
  const sys = word
    ? "You are a dictionary. Give the common English meaning of the word or short phrase, in at most six words. If it has two common meanings, separate them with ' / '. Answer with the meaning only."
    : "Translate the text into simple, faithful English. Keep line breaks, numbers, dates, money amounts and names exactly. Answer with the translation only.";
  const out = await env.AI.run(VISION[0], {
    messages: [{ role: "system", content: sys }, { role: "user", content: `(${NAMES[lang] || NAMES.auto})\n${text}` }],
    max_tokens: 1200, temperature: 0
  });
  const r = out && (out.response ?? out.result);
  return String(typeof r === "string" ? r : r?.choices?.[0]?.message?.content || "").trim();
}

async function toBangla(env, english) {
  const lines = String(english || "").split(/\n/);
  const todo = lines.map(l => l.trim()).filter(Boolean);
  if (!todo.length) return "";
  // IndicTrans2 works sentence by sentence; send the lines together and keep the layout
  const out = await env.AI.run(TO_BN, { text: todo, target_language: "ben_Beng" });
  const tr = (out && (out.translations || out.result?.translations)) || [];
  let k = 0;
  return lines.map(l => (l.trim() ? String(tr[k++] ?? l) : "")).join("\n").trim();
}

export default {
  async fetch(req, env) {
    const { ok, headers } = cors(req, env);
    if (req.method === "OPTIONS") return new Response(null, { status: ok ? 204 : 403, headers });
    const url = new URL(req.url);
    if (req.method === "GET") {
      // GET /test?text=...&lang=ja  lets the app's maker check translation quality from a browser (short text only)
      if (url.pathname.endsWith("/test") && url.searchParams.get("text")) {
        const text = url.searchParams.get("text").slice(0, 120), tl = NAMES[url.searchParams.get("lang")] ? url.searchParams.get("lang") : "auto";
        try {
          const english = await toEnglish(env, text, tl, false);
          return json({ lang: tl, original: text, english, bangla: await toBangla(env, english) }, 200, headers);
        } catch (e) { return json({ error: "translation failed", detail: String(e && e.message || e).slice(0, 200) }, 502, headers); }
      }
      return json({ ok: true, service: "naripath-translate", ai: !!env.AI }, 200, headers);
    }
    if (!ok) return json({ error: "origin not allowed" }, 403, headers);
    if (req.method !== "POST") return json({ error: "use POST" }, 405, headers);
    let body;
    try { body = await req.json(); } catch { return json({ error: "send JSON" }, 400, headers); }
    const lang = NAMES[body.lang] ? body.lang : "auto";
    try {
      if (url.pathname.endsWith("/read")) {
        const image = String(body.image || "");
        if (!/^data:image\/(jpeg|png|webp);base64,/.test(image)) return json({ error: "send a JPEG, PNG or WebP data URL" }, 400, headers);
        if (image.length > MAX_IMAGE) return json({ error: "photo too large" }, 413, headers);
        const v = await vision(env, image, lang);
        const src = String(v.language || lang).slice(0, 5).toLowerCase();
        const english = src === "en" ? v.original : v.english || "";
        const bangla = await toBangla(env, english);
        return json({ lang: src, original: v.original || "", english, bangla }, 200, headers);
      }
      if (url.pathname.endsWith("/translate")) {
        const text = String(body.text || "").slice(0, MAX_TEXT).trim();
        if (!text) return json({ error: "no text" }, 400, headers);
        const english = await toEnglish(env, text, lang, !!body.word);
        const bangla = await toBangla(env, english);
        return json({ lang, original: text, english, bangla }, 200, headers);
      }
      return json({ error: "unknown route" }, 404, headers);
    } catch (e) {
      return json({ error: "translation failed", detail: String(e && e.message || e).slice(0, 200) }, 502, headers);
    }
  }
};
