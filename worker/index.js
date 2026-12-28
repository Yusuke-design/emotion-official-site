import { onRequestGet as getMusic } from "../functions/api/music.js";
import { handleAdminApi } from "./admin-api.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/music") {
      if (request.method !== "GET") {
        return new Response(JSON.stringify({ error: "Method not allowed." }), {
          status: 405,
          headers: {
            "content-type": "application/json; charset=utf-8",
            allow: "GET",
          },
        });
      }

      // Reuse the existing Pages Function's D1 query and response handling.
      return getMusic({ request, env });
    }

    if (url.pathname === "/api/admin/songs" || url.pathname.startsWith("/api/admin/songs/")) {
      return handleAdminApi(request, env);
    }

    // Keep the Vue verification URL stable while serving its compiled bundle.
    // Source SFC files remain excluded from static assets and are never exposed.
    if (url.pathname === "/vue.html") {
      const previewUrl = new URL(request.url);
      previewUrl.pathname = "/dist-vue/vue.html";
      return env.ASSETS.fetch(new Request(previewUrl, request));
    }

    // Static assets are served directly by Workers Static Assets. This also
    // provides the normal asset/missing-file behavior for Worker-routed paths.
    return env.ASSETS.fetch(request);
  },
};
