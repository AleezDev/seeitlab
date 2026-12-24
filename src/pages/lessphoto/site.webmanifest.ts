import { localePath, productIcon } from "../../data/site";

export function GET() {
  return new Response(JSON.stringify({
    name: "LessPhoto",
    short_name: "LessPhoto",
    description: "A private photo cleaner for iPhone.",
    start_url: localePath("en"),
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00be9e",
    icons: [{ src: productIcon("lessphoto"), sizes: "any", type: "image/svg+xml" }],
  }), { headers: { "Content-Type": "application/manifest+json" } });
}
