import { describe, expect, it } from "vitest";
import { Client, createClient } from "../src/client.js";
import { AuthException } from "../src/exceptions.js";
import { InMemoryTokenStorage } from "../src/auth.js";
import { FakeHttpClient, ok, res, tokenRes } from "./fakeHttp.js";

const oauth = (http: FakeHttpClient) =>
  new Client({ clientId: "id", clientSecret: "s", httpClient: http, tokenStorage: new InMemoryTokenStorage() });

const apiKeyClient = (http: FakeHttpClient) =>
  new Client({ apiKey: "k", httpClient: http });

describe("Client raw verbs", () => {
  it("sends GET with query params and bearer auth", async () => {
    const http = new FakeHttpClient();
    http.enqueue(ok({ ok: true }));
    const c = apiKeyClient(http);

    const r = await c.get("/balance", { limit: 2 });

    expect(r).toEqual({ ok: true });
    const sent = http.sent[0]!;
    expect(sent.method).toBe("GET");
    expect(sent.uri).toBe("https://api.sendpulse.com/balance");
    expect(sent.headers.Authorization).toBe("Bearer k");
    expect(sent.params).toEqual({ limit: 2 });
  });

  it("JSON-encodes a POST body", async () => {
    const http = new FakeHttpClient();
    http.enqueue(ok({}));
    await apiKeyClient(http).post("/x", { a: 1 });
    expect(http.sent[0]!.body).toBe('{"a":1}');
  });
});

describe("Client.callOperation", () => {
  const map = {
    "crm.deals.getDeal": { method: "GET", path: "/crm/v1/deals/{dealId}", params: { dealId: "string!" } },
    "crm.deals.createDeal": { method: "POST", path: "/crm/v1/deals", params: {} },
  };
  const withMap = (http: FakeHttpClient) => {
    const c = new Client({ apiKey: "k", httpClient: http });
    (c as unknown as { operations: unknown }).operations = map;
    return c;
  };

  it("substitutes path params", async () => {
    const http = new FakeHttpClient();
    http.enqueue(ok({}));
    await withMap(http).callOperation("crm.deals.getDeal", { dealId: 5 });
    expect(http.sent[0]!.uri).toBe("https://api.sendpulse.com/crm/v1/deals/5");
  });

  it("throws on a missing required param", async () => {
    await expect(withMap(new FakeHttpClient()).callOperation("crm.deals.getDeal", {})).rejects.toThrow(
      /Missing required parameter 'dealId'/,
    );
  });

  it("throws on an unknown operation", async () => {
    await expect(withMap(new FakeHttpClient()).callOperation("crm.deals.nope")).rejects.toThrow(/Unknown operation/);
  });

  it("routes undeclared params to the body for POST", async () => {
    const http = new FakeHttpClient();
    http.enqueue(ok({}));
    await withMap(http).callOperation("crm.deals.createDeal", { name: "Acme" });
    expect(http.sent[0]!.body).toBe('{"name":"Acme"}');
  });
});

describe("401 retry", () => {
  it("OAuth refreshes the token and retries once", async () => {
    const http = new FakeHttpClient();
    http.enqueue(tokenRes("tok1"), res(401, "Unauthorized"), tokenRes("tok2"), ok({ ok: true }));
    const c = oauth(http);

    const r = await c.send({ method: "GET", uri: "/test", headers: {}, body: null, params: null });

    expect(r).toEqual({ ok: true });
    expect(http.callCount()).toBe(4); // token + original + refresh + retry
  });

  it("preserves the body across the retry", async () => {
    const http = new FakeHttpClient();
    http.enqueue(tokenRes("tok1"), res(401, "Unauthorized"), tokenRes("tok2"), ok({ ok: true }));
    const c = oauth(http);

    const body = JSON.stringify({ foo: "bar" });
    await c.send({ method: "POST", uri: "/test", headers: {}, body, params: null });

    const business = http.sent.filter((r) => r.body === body);
    expect(business).toHaveLength(2);
  });

  it("API key does not retry on 401", async () => {
    const http = new FakeHttpClient();
    http.enqueue(res(401, "Unauthorized"));
    const c = new Client({ apiKey: "k", httpClient: http });

    await expect(c.send({ method: "GET", uri: "/test", headers: {}, body: null, params: null })).rejects.toThrow(
      AuthException,
    );
    expect(http.callCount()).toBe(1);
  });
});

describe("chained surface", () => {
  it("dispatches client.service.resource.operation to the right key", async () => {
    const http = new FakeHttpClient();
    http.enqueue(ok({ reached: true }));
    const c = createClient({ apiKey: "k", httpClient: http });
    (c as unknown as { operations: unknown }).operations = {
      "crm.deals.getDeal": { method: "GET", path: "/crm/v1/deals/{dealId}", params: { dealId: "string!" } },
    };

    const r = await c.crm.deals.getDeal({ dealId: 7 });

    expect(r).toEqual({ reached: true });
    expect(http.sent[0]!.uri).toBe("https://api.sendpulse.com/crm/v1/deals/7");
  });
});
