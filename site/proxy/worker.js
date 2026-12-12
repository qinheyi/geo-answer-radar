// GEO Answer Radar — publisher-funded LLM proxy (Cloudflare Worker).
//
// The site's default route is the runtime's browser mock, so the site works with no
// key and no network. This worker is the third mode: the site pays for the model.
//
// How it fits together:
//   - agent-manifest.json sets llm_router.publisher_funded = true,
//     llm_router.base_url = <this worker's address>/v1,
//     llm_router.byok_router = <a real OpenAI-compatible provider>.
//   - The two URLs must differ, so a visitor's own key never reaches this worker.
//   - The browser calls this worker directly. The worker holds the upstream key in a
//     secret, rewrites the model to the configured backend, and forwards the call.
//
// It is a proxy with a budget, not an open relay: daily request cap, per-IP rate
// limit, per-request token cap, and a response cache. Over the limit it returns a
// clear error instead of spending more.
//
// Configuration (wrangler.toml or the dashboard):
//   UPSTREAM_BASE_URL   OpenAI-compatible base of the backend, e.g.
//                       https://open.bigmodel.cn/api/paas/v4   (GLM-4.7-Flash, free)
//                       https://api.minimax.chat/v1             (MiniMax)
//                       https://openrouter.ai/api/v1           (OpenRouter)
//   UPSTREAM_MODEL      Model id sent upstream, e.g. glm-4.7-flash
//   LLM_API_KEY         Secret: the upstream key. Never shipped to the browser.
//   DAILY_REQUEST_CAP   Requests per day for the whole worker (default 300)
//   PER_MINUTE_PER_IP   Requests per minute per IP (default 6)
//   MAX_TOKENS         Ceiling for max_tokens on one request (default 2048)
//   ALLOWED_ORIGIN     Origin allowed to call the worker, e.g. https://geo-answer-radar.pages.dev
//                       Use "*" only for a local demo.

const DEFAULTS = {
  dailyCap: 300,
  perMinutePerIp: 6,
  maxTokens: 2048,
  cacheTtlSeconds: 600,
};

/** In-memory counters. A Worker isolate resets them, so they are a soft limit. */
const counters = {
  day: { key: "", count: 0 },
  minutes: new Map(),
};

function json(body, status, extra = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": extra.origin || "*",
      "Access-Control-Allow-Headers": "authorization, content-type",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      ...(extra.cacheControl ? { "Cache-Control": extra.cacheControl } : {}),
    },
  });
}

/** The origin allowed to call this worker. */
function allowedOrigin(request, env) {
  const configured = (env.ALLOWED_ORIGIN || "").trim();
  if (!configured || configured === "*") {
    return "*";
  }
  const origin = request.headers.get("Origin") || "";
  return origin === configured ? origin : null;
}

/** Count one request against the per-minute limit of this IP. */
function overMinuteLimit(ip, limit) {
  const minute = Math.floor(Date.now() / 60000);
  const bucket = counters.minutes.get(ip);
  if (!bucket || bucket.minute !== minute) {
    counters.minutes.set(ip, { minute, count: 1 });
    return false;
  }
  bucket.count += 1;
  return bucket.count > limit;
}

/** Count one request against the day cap. */
function overDailyLimit(dayKey, limit) {
  if (counters.day.key !== dayKey) {
    counters.day = { key: dayKey, count: 1 };
    return false;
  }
  counters.day.count += 1;
  return counters.day.count > limit;
}

/** A stable cache key for a chat request, without the key and without the identity. */
async function cacheKeyFor(request, body) {
  const payload = JSON.stringify({
    model: body.model,
    messages: body.messages,
    tools: body.tools || null,
  });
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(payload));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  const url = new URL(request.url);
  return new Request(`${url.origin}/__cache/${hex}`, { method: "GET" });
}

export default {
  /**
   * Handle one request to the proxy.
   *
   * @param {Request} request The incoming request.
   * @param {object} env The Worker environment and its secrets.
   * @param {object} ctx The Worker context, for the cache.
   * @return {Promise<Response>} The answer.
   */
  async fetch(request, env, ctx) {
    const origin = allowedOrigin(request, env);
    if (origin === null) {
      return json({ error: "origin_not_allowed" }, 403);
    }
    if (request.method === "OPTIONS") {
      return json({}, 204, { origin });
    }
    if (request.method !== "POST") {
      return json({ error: "method_not_allowed" }, 405, { origin });
    }

    const url = new URL(request.url);
    if (!url.pathname.endsWith("/chat/completions")) {
      return json({ error: "not_found" }, 404, { origin });
    }

    const upstreamBase = (env.UPSTREAM_BASE_URL || "").replace(/\/$/, "");
    const upstreamModel = env.UPSTREAM_MODEL || "glm-4.7-flash";
    if (!upstreamBase || !env.LLM_API_KEY) {
      return json({
        error: "proxy_not_configured",
        message: "Set UPSTREAM_BASE_URL, UPSTREAM_MODEL and the LLM_API_KEY secret before using the publisher-funded route.",
      }, 503, { origin });
    }

    let body;
    try {
      body = await request.json();
    } catch (error) {
      return json({ error: "bad_request", message: "The body is not JSON." }, 400, { origin });
    }
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return json({ error: "bad_request", message: "The request has no messages." }, 400, { origin });
    }

    const dailyCap = Number(env.DAILY_REQUEST_CAP || DEFAULTS.dailyCap);
    const perMinute = Number(env.PER_MINUTE_PER_IP || DEFAULTS.perMinutePerIp);
    const maxTokens = Number(env.MAX_TOKENS || DEFAULTS.maxTokens);
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const dayKey = new Date().toISOString().slice(0, 10);

    if (overMinuteLimit(ip, perMinute)) {
      return json({
        error: "rate_limited",
        message: `More than ${perMinute} requests per minute from this address. Wait a minute and try again.`,
      }, 429, { origin });
    }
    if (overDailyLimit(dayKey, dailyCap)) {
      return json({
        error: "daily_cap_reached",
        message: `The site's free model budget for today is used up (${dailyCap} requests). The assistant keeps working in mock mode with the published snapshot.`,
      }, 429, { origin });
    }
    if (Number(body.max_tokens || 0) > maxTokens) {
      body.max_tokens = maxTokens;
    }

    // The site decides the model, not the visitor: the worker's backend is the only
    // model this route can reach.
    body.model = upstreamModel;

    const cacheKey = await cacheKeyFor(request, body);
    const cached = await caches.default.match(cacheKey);
    if (cached) {
      const response = new Response(cached.body, cached);
      response.headers.set("X-Radar-Cache", "hit");
      response.headers.set("Access-Control-Allow-Origin", origin);
      return response;
    }

    let upstream;
    try {
      upstream = await fetch(`${upstreamBase}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.LLM_API_KEY}`,
        },
        body: JSON.stringify(body),
      });
    } catch (error) {
      return json({
        error: "upstream_unreachable",
        message: `The model endpoint did not answer: ${error.message}`,
      }, 502, { origin });
    }

    const text = await upstream.text();
    if (!upstream.ok) {
      // Pass the provider's own error on, with the key never involved.
      return json({
        error: "upstream_error",
        status: upstream.status,
        message: text.slice(0, 800),
      }, upstream.status === 429 ? 429 : 502, { origin });
    }

    // Cache the upstream answer, streamed or not, so a repeated question is free.
    ctx.waitUntil(caches.default.put(
      cacheKey,
      new Response(text, {
        headers: {
          "Content-Type": upstream.headers.get("Content-Type") || "text/event-stream",
          "Cache-Control": `public, max-age=${DEFAULTS.cacheTtlSeconds}`,
        },
      })
    ));

    return new Response(text, {
      status: 200,
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") || "text/event-stream",
        "Access-Control-Allow-Origin": origin,
        "X-Radar-Cache": "miss",
      },
    });
  },
};
