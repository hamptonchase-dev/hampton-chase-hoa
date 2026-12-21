import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// Static output: Cloudflare Workers Static Assets serves the /dist folder.
export default defineConfig({
  site: "https://hamptonchase.net",
  output: "static",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
