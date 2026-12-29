"""Build the word lists for "Read with camera" (dict/<lang>.json).

  python3 scripts/dict/build_dict.py /path/to/wiktionary_bli/final

Source: the English Wiktionary bilingual lexicons from github.com/mikeizbicki/wiktionary_bli
(Wiktionary content, CC BY-SA). Each foreign word keeps up to three English meanings.
A Bangla meaning is added when an English meaning is in NariPath's own English-to-Bangla list
(en_bn_*.tsv, about 1,600 common words written for the app); fixes.json corrects a few noisy entries.
Output per word: [Bangla, English].
"""
import collections, json, os, re, sys, unicodedata
F = sys.argv[1].rstrip("/") + "/"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "dict")
cur = {}
for fn in sorted(f for f in os.listdir(HERE) if f.startswith("en_bn_") and f.endswith(".tsv")):
    for line in open(os.path.join(HERE, fn), encoding="utf8"):
        p = line.rstrip("\n").split("\t")
        if len(p) == 2 and p[0] and p[0].lower() not in cur: cur[p[0].lower()] = p[1]
fixes = json.load(open(os.path.join(HERE, "fixes.json"), encoding="utf8"))
def key(w, l):
    w = unicodedata.normalize("NFKC", w).strip()
    if l == "ar":
        w = re.sub(r"[\u064B-\u065F\u0670\u0640]", "", w); w = re.sub(r"[أإآٱ]", "ا", w).replace("ى", "ي").replace("ة", "ه")
    elif l in ("fr", "en"):
        w = "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn")
    return w
def gl(e): return re.sub(r"^(to|a|an|the) ", "", e.strip().lower())
wbn = collections.defaultdict(list)
for line in open(F + "bn-en.all", encoding="utf8"):
    p = line.rstrip("\n").split("\t")
    if len(p) == 2: wbn[gl(p[1])].append(p[0])
for l in ["ar", "ja", "zh", "fr"]:
    d = collections.OrderedDict()
    for line in open(F + f"{l}-en.all", encoding="utf8"):
        p = line.rstrip("\n").split("\t")
        if len(p) != 2: continue
        k = key(p[0], l)
        if not k or len(k) > 40: continue
        es = d.setdefault(k, []); g = p[1].strip()
        if g and g.lower() not in [x.lower() for x in es] and len(es) < 4: es.append(g)
    out = {}
    for k, es in d.items():
        bn = []
        for e in es:
            b = cur.get(gl(e))
            if b and b not in bn: bn.append(b)
        out[k] = ["; ".join(bn[:2]), "; ".join(es[:3])]
    for k, v in fixes.get(l, {}).items(): out[key(k, l)] = v
    json.dump({"v": 1, "lang": l, "source": "English Wiktionary (CC BY-SA) via wiktionary_bli; Bangla meanings by NariPath", "e": out},
              open(os.path.join(OUT, f"{l}.json"), "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
    print(l, len(out), "words,", sum(1 for v in out.values() if v[0]), "with Bangla")
en = {key(k, "en"): [b, ""] for k, b in cur.items()}
for k, bs in wbn.items():
    if re.fullmatch(r"[a-z][a-z' -]*", k) and key(k, "en") not in en: en[key(k, "en")] = ["; ".join(dict.fromkeys(bs[:2])), ""]
json.dump({"v": 1, "lang": "en", "source": "NariPath Bangla meanings + English Wiktionary (CC BY-SA)", "e": en},
          open(os.path.join(OUT, "en.json"), "w", encoding="utf8"), ensure_ascii=False, separators=(",", ":"))
print("en", len(en), "words")
