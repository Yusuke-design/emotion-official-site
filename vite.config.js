import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { resolve } from "node:path";

export default defineConfig({
  plugins: [vue()],
  // Keep the Vue starter separate from the existing static pages until they
  // are migrated intentionally. Cloudflare deployment still uses Wrangler.
  build: {
    outDir: "dist-vue",
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(process.cwd(), "vue.html"),
    },
  },
});
