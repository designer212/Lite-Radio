// Optional HTTPS relay for http-only radio streams (e.g. MBC Radio 1 & 2).
// Deploy as a Cloudflare Worker, then set PROXY in index.html to the worker URL.
// Only the hosts below are relayed, so it can't be abused as an open proxy.
const ALLOWED = ["radiostream.mbc.mw"];
export default {
  async fetch(req) {
    const t = new URL(req.url).searchParams.get("u");
    let u; try { u = new URL(t); } catch { return new Response("bad url", {status: 400}); }
    if (!ALLOWED.includes(u.hostname)) return new Response("host not allowed", {status: 403});
    const up = await fetch(u.toString(), {headers: {"User-Agent": "LiteRadio"}});
    const h = new Headers({"Content-Type": up.headers.get("Content-Type") || "audio/mpeg", "Access-Control-Allow-Origin": "*", "Cache-Control": "no-store"});
    return new Response(up.body, {status: up.status, headers: h});
  }
};
