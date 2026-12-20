import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static output: Cloudflare Pages serves the /dist folder.
export default defineConfig({
  site: "https://hamptonchase.net",
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
