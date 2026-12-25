import { onRequestGet as getMusic } from "../functions/api/music.js";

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

    // Static assets are served directly by Workers Static Assets. This also
    // provides the normal asset/missing-file behavior for Worker-routed paths.
    return env.ASSETS.fetch(request);
  },
};
