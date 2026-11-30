// GHOST Hosting – Cloudflare Worker
const ORIGIN = "https://dieghost371-cmyk.github.io/Ghost-hosting";
const ROOT = "ghostxhosting.dpdns.org";

export default {
  async fetch(req) {
    const url = new URL(req.url);
    const host = url.hostname;
    const sub = host.endsWith("." + ROOT) ? host.slice(0, -ROOT.length - 1) : "";
    const path = url.pathname;

    // Main website (ghostxhosting.dpdns.org)
    if (!sub || sub === "www") {
      return fetch(ORIGIN + (path === "/" ? "/index.html" : path) + url.search);
    }
    // User sites (name.ghostxhosting.dpdns.org): scripts/styles + site viewer
    if (path.startsWith("/js/") || path.startsWith("/css/")) {
      return fetch(ORIGIN + path);
    }
    return fetch(ORIGIN + "/site.html");
  }
};
