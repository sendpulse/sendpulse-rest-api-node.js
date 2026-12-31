# Changelog

All notable changes to this project are documented here.

## 2.0.0

Complete rewrite as a **thin client**. This is a breaking change.

### Added
- **Chained endpoint surface** backed by a generated operation map:
  `client.crm.deals.getDeal({ dealId: 5 })`. One object per call; path and
  declared query params are routed automatically, everything else is sent as the
  JSON body. Hyphenated services via bracket access:
  `client["file-manager"].directory.getDirectoryTree()`.
- **20 services, 876 operations** generated from the OpenAPI specs (email, smtp,
  sms, crm, chatbots, a360, edu, facebook, file-manager, instagram, live-chat,
  popups, telegram, tiktok, verifier, viber, viber-chatbot, web-push, webhook,
  whatsapp).
- **TypeScript types** for the whole chained surface — autocomplete for services,
  resources, operations and their parameters. Ships as one package for both JS
  and TS (ESM + CJS builds with bundled `.d.ts`).
- Raw HTTP verbs for any endpoint: `client.get/post/put/patch/delete`,
  `client.request(...)`.
- Typed exception hierarchy under `SendPulseError`: `AuthException` (401),
  `ForbiddenException` (403), `RateLimitException` (429), `ApiException`
  (other 4xx/5xx), `NetworkException`, `ProtocolException`.
- OAuth 2.0 with automatic token caching and one-shot refresh on `401`; static
  API-key auth; swappable HTTP client and token storage.
- Node.js ≥ 18, zero runtime dependencies (built-in `fetch`).
- Edge/serverless friendly — Node built-ins (`fs`, `crypto`) are loaded lazily, so
  importing the package needs no filesystem. With `InMemoryTokenStorage` it runs on
  Cloudflare Workers, read-only filesystems (Firebase) and bundlers.

### Removed
- The old callback-based API (`sendpulse.init(...)`, `listAddressBooks(...)`,
  and the per-method functions). Use the chained surface or raw verbs instead.

### Changed
- Entry point is now `createClient({ ... })` returning a promise-based client.
