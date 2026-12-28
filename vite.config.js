import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "node:path";

export default defineConfig(({ command }) => ({
  // The Worker serves the built preview from /dist-vue while Vite development
  // keeps using its normal root paths.
  base: command === "build" ? "/dist-vue/" : "/",
  plugins: [vue()],
  // During Vue page development, send API requests to the existing local Worker.
  // This proxy is used only by Vite's dev server and does not affect production.
  server: {
    proxy: {
      "/api": "http://127.0.0.1:8787",
    },
  },
  // Keep the Vue starter separate from the existing static pages until they
  // are migrated intentionally. Cloudflare deployment still uses Wrangler.
  build: {
    outDir: "dist-vue",
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(process.cwd(), "vue.html"),
    },
  },
}));
