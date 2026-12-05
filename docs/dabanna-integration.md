# Dabanna mount preview

This branch uses Next basePath /names-of-god only for Cloudflare branch dabanna-nog-integration or explicit DABANNA_MOUNT=1 at build time. Main builds remain legacy by default. The existing Supabase configuration and source are untouched. Mounted builds are noindex; no legacy redirects yet.

Validate preview HTML, prefixed Next assets, API routes, RSC navigation, canonical slug redirects, query filters, learning journeys, Open Graph images, shared links and Supabase reads. Verify Cloudflare Pages static asset delivery with basePath. Mounted builds do not register NOG's service worker. Dabanna's root service worker must avoid intercepting NOG requests. Preview target must never be the production rewrite destination. After validation, deploy a stable mounted origin while keeping legacy site live until URL-by-URL migration. Only then switch the Vercel rewrite and canonicals/indexing with explicit release approval.
