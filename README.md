# Boisob

A two-page Next.js bookstore site built with Bun. It introduces Boisob and its IELTS collection, with Facebook handling order inquiries.

## Local development

```sh
bun install
bun run dev
```

## Production build

```sh
bun run build
```

The static site is generated in `out/`. Serve that directory on a host that supports directory indexes, including for `/books/`. The default canonical origin is `https://boisob.com.bd`. Set `SITE_URL` when building for a different production origin so canonical URLs, social metadata, and the sitemap agree.

## Search and sharing

The production build includes `sitemap.xml`, `robots.txt`, page-specific canonical URLs, social previews, and branded icons. Build with the same `SITE_URL` used by your production host. If you use Google Search Console's HTML tag verification, set `GOOGLE_SITE_VERIFICATION` to the supplied token before building. Submit `/sitemap.xml` from the deployed site after verifying ownership.
