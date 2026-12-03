import { defineConfig } from "astro/config";

export default defineConfig({
  // GitHub Actions supplies these from configure-pages for this repository or any fork.
  site: process.env.PUBLIC_SITE_URL || "http://localhost:4322",
  base: process.env.PUBLIC_BASE_PATH || "/",
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
});
