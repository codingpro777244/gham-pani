/**
 * घाम पानी — Cloudflare Worker: Anthropic API proxy
 *
 * SETUP (one-time, free):
 * 1. Go to https://dash.cloudflare.com → Workers & Pages → Create Worker
 * 2. Paste this entire file into the editor and click Save & Deploy
 * 3. In your Worker settings → Variables → add a Secret:
 *      Name:  ANTHROPIC_API_KEY
 *      Value: sk-ant-...   (your Anthropic API key)
 * 4. Copy your Worker URL (e.g. https://gham-pani-horo.YOUR-NAME.workers.dev)
 * 5. In index.html, add before </body>:
 *      <script>window.HOROSCOPE_PROXY_URL = 'https://YOUR-WORKER-URL';</script>
 *
 * The worker accepts POST { prompt: string } and returns { text: string }.
 * Your API key never leaves Cloudflare's servers.
 */

export default {
  async fetch(request, env) {
    // ── CORS pre-flight ──────────────────────────────────────────────────────
    if (request.method === "OPTIONS") {
      return corsResponse(null, 204);
    }

    if (request.method !== "POST") {
      return corsResponse(JSON.stringify({ error: "Method not allowed" }), 405);
    }

    // ── Parse request body ───────────────────────────────────────────────────
    let body;
    try {
      body = await request.json();
    } catch {
      return corsResponse(JSON.stringify({ error: "Invalid JSON body" }), 400);
    }

    const { prompt } = body;
    if (!prompt || typeof prompt !== "string" || prompt.length > 4000) {
      return corsResponse(JSON.stringify({ error: "Missing or invalid prompt" }), 400);
    }

    // ── Rate-limit guard (simple: block absurdly large requests) ─────────────
    // Cloudflare's free tier handles real rate limiting; this is a sanity check.
    if (prompt.length > 2000) {
      return corsResponse(JSON.stringify({ error: "Prompt too long" }), 413);
    }

    // ── Call Anthropic ───────────────────────────────────────────────────────
    const apiKey = env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return corsResponse(
        JSON.stringify({ error: "Server misconfigured: ANTHROPIC_API_KEY secret not set" }),
        500
      );
    }

    let anthropicRes;
    try {
      anthropicRes = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type":         "application/json",
          "x-api-key":            apiKey,
          "anthropic-version":    "2023-06-01",
        },
        body: JSON.stringify({
          model:      "claude-sonnet-4-20250514",
          max_tokens: 400,
          messages:   [{ role: "user", content: prompt }],
        }),
      });
    } catch (err) {
      return corsResponse(
        JSON.stringify({ error: "Upstream request failed", detail: err.message }),
        502
      );
    }

    if (!anthropicRes.ok) {
      const errText = await anthropicRes.text().catch(() => "");
      return corsResponse(
        JSON.stringify({ error: `Anthropic API error ${anthropicRes.status}`, detail: errText }),
        anthropicRes.status
      );
    }

    const anthropicData = await anthropicRes.json();
    const text = anthropicData.content?.[0]?.text?.trim() ?? "";

    return corsResponse(JSON.stringify({ text }), 200);
  },
};

// ── Helpers ──────────────────────────────────────────────────────────────────
function corsResponse(body, status) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type":                "application/json",
      "Access-Control-Allow-Origin": "*",           // tighten to your domain in production
      "Access-Control-Allow-Methods":"POST, OPTIONS",
      "Access-Control-Allow-Headers":"Content-Type",
    },
  });
}
