# SendPulse REST API SDK (JavaScript / TypeScript)

Official thin client for the [SendPulse REST API](https://sendpulse.com/integrations/api).
One package for both JavaScript and TypeScript — ships compiled JS (ESM + CJS)
with bundled type definitions, so TypeScript users get full autocomplete out of
the box. Node.js ≥ 18, zero runtime dependencies (uses the built-in `fetch`).

- **Chained endpoint surface** with IDE autocomplete — `client.crm.deals.getDeal({ dealId: 5 })`
- **20 services** generated from the OpenAPI specs
- Typed exception hierarchy; OAuth 2.0 (auto-managed token) or static API key

## Install

```sh
npm install sendpulse-api
```

## Authenticate

```ts
import { createClient } from "sendpulse-api";

// OAuth (recommended for production) — token is cached and refreshed automatically
const client = createClient({
  clientId: process.env.SENDPULSE_CLIENT_ID!,
  clientSecret: process.env.SENDPULSE_CLIENT_SECRET!,
});

// …or a static API key
const client2 = createClient({ apiKey: process.env.SENDPULSE_API_KEY! });
```

CommonJS works the same way:

```js
const { createClient } = require("sendpulse-api");
```

## Calling endpoints

Mapped endpoints are reachable as a chain — `service → resource → operation` —
with autocomplete for every segment and the parameter keys:

```ts
const campaigns = await client.email.campaigns.getCampaigns({ limit: 10 });
const deal = await client.crm.deals.getDeal({ dealId: 42 });

await client.smtp.emails.sendSmtpEmail({
  email: {
    subject: "Hello",
    from: { name: "Me", email: "me@example.com" },
    to: [{ name: "You", email: "you@example.com" }],
    html: Buffer.from("<p>Hi!</p>").toString("base64"),
  },
});
```

You pass **one object**. Path params (`{id}`) and declared query params are routed
automatically; **any other key goes to the JSON body** (for a `GET` it becomes a
query param). Every call returns the decoded JSON response (`object` or `array`),
or throws one of the exceptions below.

> **Hyphenated services** (`file-manager`, `live-chat`, `viber-chatbot`,
> `web-push`) aren't valid identifiers — reach them with bracket access:
> `client["file-manager"].directory.getDirectoryTree()`.

### Raw requests

For any endpoint not in the map — or when you want full control — call a path
directly:

```ts
await client.get("/campaigns", { limit: 10 });
await client.post("/smtp/emails", { email: { /* … */ } }); // put / patch / delete too
await client.request("GET", "/campaigns");
```

## Errors

Every failure throws a typed error (all extend `SendPulseError`):

| Exception | When |
|---|---|
| `AuthException` | 401 — invalid credentials |
| `ForbiddenException` | 403 — tariff / permission restriction |
| `RateLimitException` | 429 — rate limit exceeded |
| `ApiException` | other 4xx / 5xx |
| `NetworkException` | transport failure / timeout |
| `ProtocolException` | response could not be parsed |

`AuthException`, `ForbiddenException`, `RateLimitException` and `ApiException`
expose `.httpStatus` and `.rawBody`.

```ts
import { ApiException, RateLimitException } from "sendpulse-api";

try {
  await client.crm.deals.getDeal({ dealId: 42 });
} catch (e) {
  if (e instanceof RateLimitException) {/* back off */}
  else if (e instanceof ApiException) console.error(e.httpStatus, e.rawBody);
  else throw e;
}
```

## Services

`a360`, `chatbot`, `crm`, `edu`, `email`, `facebook`, `file-manager`,
`instagram`, `live-chat`, `popups`, `sms`, `smtp`, `telegram`, `tiktok`,
`verifier`, `viber`, `viber-chatbot`, `web-push`, `webhook`, `whatsapp`.

## Advanced

```ts
import { createClient, FetchHttpClient, InMemoryTokenStorage } from "sendpulse-api";

const client = createClient({
  clientId: "…",
  clientSecret: "…",
  requestTimeout: 15_000,           // ms
  cacheDir: "/var/cache/sendpulse", // OAuth token cache (default: os tmpdir)
  tokenStorage: new InMemoryTokenStorage(),
  httpClient: new FetchHttpClient(15_000),
});
```

## License

MIT
