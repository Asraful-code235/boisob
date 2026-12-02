import type { MetadataRoute } from "next";
import { booksPath, siteUrl } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", booksPath].map((path) => ({ url: new URL(path, siteUrl).href }));
}
