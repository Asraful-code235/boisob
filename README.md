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

The static site is generated in `out/`. Serve that directory on a host that supports directory indexes, including for `/books/`. The default canonical origin is `https://boisob.com`. Set `SITE_URL` when building for a different production origin so canonical URLs, social metadata, and the sitemap agree.
