# Publisher-funded LLM proxy

The site's third LLM mode: **the site pays for the model**, the visitor brings nothing.

A visitor opens the site, asks a question and gets a real model answer with no key, no
signup and no account. The key lives only in the Worker secret, never in the browser, never
in the published files.

## How the three modes relate

| Mode | `llm_router.base_url` | `llm_router.mock` | `llm_router.byok_router` | `llm_router.publisher_funded` | Who pays |
|---|---|---|---|---|---|
| mock (default) | `browser://mock` | `true` | `https://openrouter.ai/api/v1` | `false` | nobody, no network needed |
| byok | `https://openrouter.ai/api/v1` | `false` | `https://openrouter.ai/api/v1` | `false` | the visitor's own key |
| publisher funded | `https://<worker>/v1` | `false` | `https://openrouter.ai/api/v1` | `true` | the site |

The builder enforces one rule: when `publisher_funded` is true, `base_url` and
`byok_router` must be different URLs, so a visitor's key can never be sent to the site's
own proxy.

Switch modes with:

```shell
node scripts/set-mode.mjs publisher_funded https://geo-answer-radar-llm-proxy.<subdomain>.workers.dev/v1
node scripts/set-mode.mjs mock
node scripts/set-mode.mjs byok
```

Each switch rewrites `agent-manifest.json` and rebuilds the network, so `--check` stays
green.

## Deploy

```shell
npm install -g wrangler
cd proxy
wrangler secret put LLM_API_KEY     # the upstream key, e.g. a free Zhipu GLM-4.7-Flash key
wrangler deploy
```

The worker address it prints is the `base_url` for publisher-funded mode.

## What the proxy guarantees

- **The visitor's key never arrives.** The worker takes no key from the caller; it uses its
  own secret. The runtime also refuses to send a visitor key to a publisher-funded route.
- **A budget, not an open relay.** `DAILY_REQUEST_CAP` requests per day for the whole
  worker, `PER_MINUTE_PER_IP` requests per minute per address, and `MAX_TOKENS` per
  request. Over the limit the worker answers `429` with a message that says what happened.
- **The site picks the model.** The visitor cannot ask for another model: the worker
  rewrites `model` to `UPSTREAM_MODEL`.
- **Repeated questions are free.** Answers are cached in the Cloudflare cache for ten
  minutes, so a second visitor asking the same thing costs nothing.

## Known limits

- The counters are in memory, so a Worker isolate restart resets them. They are a soft
  budget, not an accounting ledger. For a hard cap, move the daily counter to a KV
  namespace or a Durable Object.
- The worker streams the upstream answer through unchanged, so the caching works on the
  assembled body. The visitor sees the answer arrive a little later than a direct call,
  not token by token.
- `ALLOWED_ORIGIN = "*"` is for a local demo only. Set it to the deployed site's origin
  before publishing.
