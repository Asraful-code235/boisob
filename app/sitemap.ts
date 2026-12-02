import type { MetadataRoute } from "next";
import { booksPath, navigation, siteUrl } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...navigation.map(({ href }) => href), booksPath].map((path) => ({ url: new URL(path, siteUrl).href }));
}
