import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static output: Cloudflare Pages serves the /dist folder.
// After the custom domain is live, add:  site: "https://hamptonchasehoa.net",
export default defineConfig({
  output: "static",
  vite: { plugins: [tailwindcss()] },
});
