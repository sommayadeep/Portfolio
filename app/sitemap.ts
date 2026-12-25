import { base } from "../lib/seo";
import { catalog } from "../lib/github";
export const dynamic = "force-dynamic";
export default async function sitemap() {
  return [
    "/",
    "/projects",
    "/research",
    "/contact",
    "/resume",
    ...(await catalog()).projects
      .filter((p) => p.slug)
      .map((p) => "/projects/" + p.slug),
  ].map((path) => ({ url: base + path }));
}
