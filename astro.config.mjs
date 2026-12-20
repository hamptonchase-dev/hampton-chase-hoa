import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static output: Cloudflare Pages serves the /dist folder.
export default defineConfig({
  site: "https://hamptonchasehoa.net",
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
