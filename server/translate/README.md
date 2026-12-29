# NariPath translation service

This small service lets **ছবি তুলে পড়ুন · Read with camera** translate photos and text into Bangla the way Google Translate does. It runs free on Cloudflare: Workers AI gives **10,000 "neurons" a day at no cost**, which is roughly 80 to 100 photos a day. Workers AI keeps nothing it is sent and does not train on it.

How it works: a vision model (Llama 4 Scout, with Mistral Small 3.1 as back-up) reads the writing in the photo and puts it into English; IndicTrans2, a model made for the languages of the Indian subcontinent, turns the English into Bangla.

Without this service the app still works offline (text reading on the phone, the important-signs dictionary and the word lists), just less well.

## Easiest: one button (works on a phone)

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/syadanusratnahar-max/naripath/tree/main/server/translate)

Open the button, sign in to Cloudflare and GitHub when asked, keep the name `naripath-translate`, and press **Create and deploy**. Cloudflare copies this folder into a new repository of yours, connects Workers AI and sets `ALLOWED_ORIGINS` from `wrangler.toml` for you. Then go to step 6 below.

## By hand (about 10 minutes, on a computer)

1. Make a free account at **dash.cloudflare.com** (only an email address is needed, no card).
2. In the left menu open **Workers & Pages** (under Compute), choose **Create**, then **Create Worker** (start from "Hello World"). Name it `naripath-translate` and press **Deploy**.
3. Press **Edit code**. Delete everything in `worker.js`, paste in the whole of [`worker.js`](worker.js) from this folder, and press **Deploy**.
4. Go back to the worker, open **Settings → Bindings**, press **Add binding**, choose **Workers AI**, name it exactly `AI`, and save.
5. Still in **Settings**, open **Variables and Secrets**, add a text variable named `ALLOWED_ORIGINS` with the value `https://syadanusratnahar-max.github.io`, and save. This stops other websites from using your free allowance.
6. Copy the worker's address, something like `https://naripath-translate.yourname.workers.dev`. Open it in the browser: it should show `{"ok":true,...}`.
7. Try it in the app straight away by opening
   `https://syadanusratnahar-max.github.io/naripath/?tr=https://naripath-translate.yourname.workers.dev#camread`
   (the phone remembers it). To switch it on for everyone, put the address in `TRANSLATE_URL` near the top of the "Read with camera" code in `index.html`.

Cloudflare's menus move around from time to time; if a name above is slightly different, look for the closest match.

With a terminal instead: `cd server/translate && npx wrangler deploy` (it reads `wrangler.toml`).

## What it costs

Nothing up to the free daily allowance. If NariPath becomes popular, the Workers Paid plan charges $0.011 per 1,000 neurons above it; one photo uses about 100 neurons, so 1,000 extra photos cost about $1.10.
