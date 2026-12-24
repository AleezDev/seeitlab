import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

const base = process.env.PUBLIC_BASE_PATH || "/";
const basePrefix = base.replace(/\/$/, "");

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || "http://localhost:4322",
  base,
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [
    mdx(),
    sitemap({
      filter(url) {
        const path = new URL(url).pathname.slice(basePrefix.length);
        if (path.startsWith("/lessphoto/") && process.env.PUBLIC_LESSPHOTO_INDEXABLE !== "true") {
          return false;
        }
        return true;
      },
    }),
  ],
});
