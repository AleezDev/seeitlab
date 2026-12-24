import { SITE_URL, withBase } from "../data/site";

export function GET() {
  return new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL(withBase("sitemap-index.xml"), SITE_URL)}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
