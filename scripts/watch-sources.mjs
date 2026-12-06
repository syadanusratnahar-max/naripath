// NariPath change watcher.
// Opens every source link cited in db/resources.json and db/allowances.json, compares each
// page with the copy saved last time, and writes a report of what a person should check.
// It never edits the app's data: a human reads the report and decides.
//
// Usage: node scripts/watch-sources.mjs [state.json] [report.md]
// Env:   ANTHROPIC_API_KEY (optional) adds a short plain-language summary of important changes.
//        WATCH_LIMIT (optional) checks only the first N links, for testing.
// Node 20+, no dependencies.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const MAX_TEXT = 15000;          // characters of page text kept for next week's comparison
const FAILS_BEFORE_BROKEN = 2;   // gov.bd sites are often slow; report a dead link only after 2 failed weeks
const LLM_MAX_CALLS = 15;
const MODEL = process.env.WATCH_MODEL || "claude-sonnet-5-5";

const sha = s => createHash("sha256").update(s).digest("hex").slice(0, 16);
const bnDigits = s => s.replace(/[০-৯]/g, d => "০১২৩৪৫৬৭৮৯".indexOf(d));

export function pageText(html) {
  return bnDigits(html
    .replace(/<(script|style|noscript|svg|nav|footer|header)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>|<\/(p|div|li|tr|h\d|td|th)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)))
    .split("\n").map(l => l.replace(/\s+/g, " ").trim()).filter(Boolean).join("\n");
}
// Money amounts ("Tk 650", "৬৫০ টাকা", "BDT 1,000") are the facts that matter most for allowances.
export function amounts(text) {
  const out = new Set();
  const re = /(?:(?:tk\.?|bdt|৳)\s*([\d,]{2,9}))|(?:([\d,]{2,9})\s*(?:tk\b|taka|টাকা|৳))/gi;
  for (const m of text.matchAll(re)) { const n = (m[1] || m[2]).replace(/,/g, ""); if (+n >= 10) out.add(n); }
  return [...out].sort((a, b) => a - b);
}
const digitsOnly = s => String(s).replace(/\D/g, "");
const hasPhone = (text, phone) => { const p = digitsOnly(phone); return p.length >= 3 && digitsOnly(text.replace(/[\s-]/g, "")).includes(p); };
const lines = t => new Set(t.split("\n").filter(l => l.length >= 30 && !/^\W*\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}\W*$/.test(l)));

export function collect(resources, allowances) {
  const byUrl = new Map();
  const add = (url, ref) => {
    if (!/^https:\/\//.test(url || "")) return;
    if (!byUrl.has(url)) byUrl.set(url, { url, refs: [], phones: new Set() });
    const e = byUrl.get(url); e.refs.push(ref.label); if (ref.phone) e.phones.add(ref.phone); if (ref.allowance) e.allowance = true;
  };
  for (const r of resources) (r.sources || []).forEach(s => add(s.url, { label: `${r.name_en} (${r.id})`, phone: r.phone }));
  for (const a of allowances) (a.sources || []).forEach(s => add(s.url, { label: `Allowance: ${(a.name && a.name.en) || a.id}`, allowance: true }));
  return [...byUrl.values()].map(e => ({ ...e, phones: [...e.phones] }));
}

async function fetchPage(url, fetchImpl) {
  const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 25000);
  try {
    const res = await fetchImpl(url, { signal: ctl.signal, redirect: "follow", headers: { "user-agent": "NariPath-source-check/1.0 (+https://github.com/syadanusratnahar-max/naripath)", "accept-language": "bn,en" } });
    if (!res.ok) return { ok: false, why: `HTTP ${res.status}` };
    const type = res.headers.get("content-type") || "";
    if (/html|text\//.test(type) || !type) { const t = pageText(await res.text()); return { ok: true, kind: "html", text: t }; }
    const buf = Buffer.from(await res.arrayBuffer());
    return { ok: true, kind: "file", hash: sha(buf) };
  } catch (e) { return { ok: false, why: e.name === "AbortError" ? "timed out" : (e.cause && e.cause.code) || e.message }; }
  finally { clearTimeout(timer); }
}

async function llmSummary(item, oldText, newText, fetchImpl) {
  const key = process.env.ANTHROPIC_API_KEY; if (!key) return "";
  const o = lines(oldText), n = lines(newText);
  const removed = [...o].filter(l => !n.has(l)).slice(0, 40).join("\n"), added = [...n].filter(l => !o.has(l)).slice(0, 40).join("\n");
  const prompt = `NariPath lists services for women in Bangladesh. This source page is cited by: ${item.refs.slice(0, 5).join("; ")}.
It changed since last week. Lines removed:\n${removed || "(none)"}\n\nLines added:\n${added || "(none)"}\n
In at most 2 short sentences, say what changed that could affect the listing (phone numbers, amounts, eligibility, dates, how to apply, whether the service still runs). If nothing relevant changed, reply exactly: No meaningful change. Do not guess beyond these lines.`;
  try {
    const res = await fetchImpl("https://api.anthropic.com/v1/messages", { method: "POST",
      headers: { "x-api-key": key, "anthropic-version": "2023-06-01", "content-type": "application/json" },
      body: JSON.stringify({ model: MODEL, max_tokens: 200, messages: [{ role: "user", content: prompt }] }) });
    if (!res.ok) return "";
    const j = await res.json(); return (j.content || []).map(c => c.text || "").join(" ").trim();
  } catch { return ""; }
}

export async function run({ resources, allowances, state, fetchImpl = fetch, today = new Date(), limit = 0 }) {
  const items = collect(resources, allowances).slice(0, limit || undefined);
  const first = !state || !state.pages; const prev = (state && state.pages) || {};
  const pages = {}; const found = { broken: [], unreachable: [], phone: [], amounts: [], changed: [], minor: [] };
  let llmCalls = 0;
  const queue = [...items]; const workers = Array.from({ length: 6 }, async () => {
    for (let it; (it = queue.shift());) {
      const old = prev[it.url] || {}, got = await fetchPage(it.url, fetchImpl);
      if (!got.ok) {
        const fails = (old.fails || 0) + 1; pages[it.url] = { ...old, fails, lastError: got.why };
        (fails >= FAILS_BEFORE_BROKEN ? found.broken : found.unreachable).push({ it, why: got.why, fails }); continue;
      }
      const now = { fails: 0, kind: got.kind, checked: today.toISOString().slice(0, 10) };
      if (got.kind === "file") {
        now.hash = got.hash; pages[it.url] = now;
        if (old.hash && old.hash !== got.hash) found.changed.push({ it, note: "The linked file (for example a PDF) was replaced with a different version." });
        continue;
      }
      const text = got.text.slice(0, MAX_TEXT); now.text = text; now.hash = sha(text); now.amounts = amounts(text);
      now.phonesSeen = it.phones.filter(p => hasPhone(got.text, p)); pages[it.url] = now;
      if (first || !old.text) continue;
      const lost = (old.phonesSeen || []).filter(p => !now.phonesSeen.includes(p));
      if (lost.length) found.phone.push({ it, lost });
      const a0 = (old.amounts || []).join(","), a1 = now.amounts.join(",");
      const amountChange = a0 !== a1 && (old.amounts || []).length + now.amounts.length > 0;
      if (amountChange) found.amounts.push({ it, before: old.amounts || [], after: now.amounts });
      if (old.hash !== now.hash) {
        const o = lines(old.text), n = lines(text); const diff = [...o].filter(l => !n.has(l)).length + [...n].filter(l => !o.has(l)).length;
        if (diff === 0) continue;
        const important = lost.length || amountChange || it.allowance || it.phones.length;
        let summary = "";
        if (important && llmCalls < LLM_MAX_CALLS && process.env.ANTHROPIC_API_KEY) { llmCalls++; summary = await llmSummary(it, old.text, text, fetchImpl); }
        if (/^no meaningful change/i.test(summary)) found.minor.push({ it, diff, summary });
        else (important || diff >= 6 ? found.changed : found.minor).push({ it, diff, summary });
      }
    }
  });
  await Promise.all(workers);

  const iso = today.toISOString().slice(0, 10);
  const overdue = resources.filter(r => r.next_review && r.next_review < iso).map(r => `${r.name_en} (${r.id}), review was due ${r.next_review}`);
  const staleAllow = allowances.filter(a => a.last_checked && (today - new Date(a.last_checked)) / 864e5 > 90).map(a => `${(a.name && a.name.en) || a.id}, last checked ${a.last_checked}`);
  return { state: { updated: iso, pages }, report: report({ found, overdue, staleAllow, first, total: items.length, iso, llm: !!process.env.ANTHROPIC_API_KEY }), counts: Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v.length])) };
}

function report({ found, overdue, staleAllow, first, total, iso, llm }) {
  const who = it => it.refs.slice(0, 3).join("; ") + (it.refs.length > 3 ? ` and ${it.refs.length - 3} more` : "");
  const link = it => `[${it.url.replace(/^https:\/\//, "").slice(0, 70)}](${it.url})`;
  const sec = (title, why, list, fmt) => list.length ? `\n### ${title} (${list.length})\n${why}\n\n${list.map(x => "- [ ] " + fmt(x)).join("\n")}\n` : "";
  const urgent = found.phone.length + found.amounts.length + found.broken.length;
  let md = `## Source check, ${iso}\n\nChecked ${total} source links. ${first ? "**First run:** this week's pages are saved as the starting point, so changes will be reported from next week. " : ""}${urgent ? `**${urgent} item(s) need checking first.**` : first ? "" : "Nothing urgent this week."}\n\nNothing in the app changes by itself. Open each link, compare it with the listing, and update \`index.html\` if needed (then run \`node scripts/build-data.mjs\`). Tick items as you go.\n`;
  md += sec("A phone number disappeared from its source", "The source page used to show this number and no longer does. The number may have changed.", found.phone, x => `**${x.lost.join(", ")}**: ${who(x.it)}. ${link(x.it)}`);
  md += sec("Money amounts changed", "Allowance or fee amounts on the page are different from last week.", found.amounts, x => `${who(x.it)}: was ${x.before.join(", ") || "none"}, now ${x.after.join(", ") || "none"}. ${link(x.it)}`);
  md += sec("Links that stopped working", `Failed ${FAILS_BEFORE_BROKEN} weeks in a row. Find the new address or another source.`, found.broken, x => `${who(x.it)}: ${x.why}. ${link(x.it)}`);
  md += sec("Pages that changed", llm ? "The summary is written by an AI model from the changed lines; always check the page yourself." : "Open the page and look for changes to numbers, rules, dates or whether the service still runs.", found.changed, x => `${who(x.it)}. ${link(x.it)}${x.summary ? `\n  > ${x.summary.replace(/\n/g, " ")}` : x.note ? `\n  > ${x.note}` : ""}`);
  md += sec("Listings past their review date", "The app already shows these as \"Needs review\". Check them and set a new review date.", overdue, x => x);
  md += sec("Allowances not checked for over 90 days", "Amounts change with each budget.", staleAllow, x => x);
  const low = [...found.minor.map(x => `${who(x.it)}. ${link(x.it)}${x.summary ? ` (${x.summary})` : ""}`), ...found.unreachable.map(x => `Couldn't open this week (${x.why}): ${who(x.it)}. ${link(x.it)}`)];
  if (low.length) md += `\n<details><summary>Small changes and links that failed once (${low.length})</summary>\n\n${low.map(l => "- " + l).join("\n")}\n\n</details>\n`;
  return md;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const statePath = process.argv[2] || "watch-state.json", reportPath = process.argv[3] || "watch-report.md";
  const read = p => JSON.parse(readFileSync(new URL("../" + p, import.meta.url), "utf8"));
  const state = existsSync(statePath) ? JSON.parse(readFileSync(statePath, "utf8")) : null;
  const out = await run({ resources: read("db/resources.json"), allowances: read("db/allowances.json"), state, limit: +process.env.WATCH_LIMIT || 0 });
  writeFileSync(statePath, JSON.stringify(out.state));
  // GitHub issues and comments hold at most 65,536 characters.
  writeFileSync(reportPath, out.report.length > 60000 ? out.report.slice(0, 60000) + "\n\n…the report was cut short. Fix the items above and the rest will show next week.\n" : out.report);
  console.log(JSON.stringify(out.counts));
}
