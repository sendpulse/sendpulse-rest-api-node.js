import {
  ApiKeyAuth,
  FileTokenStorage,
  OAuthAuth,
  TokenManager,
  type Authentication,
  type TokenStorage,
} from "./auth.js";
import { Config, type ClientOptions } from "./config.js";
import { FetchHttpClient, type HttpClient, type SpRequest } from "./http.js";
import { OPERATIONS } from "./generated/index.js";
import type { SendPulseServices } from "./generated/types.js";
import type { OperationMap } from "./operations.js";
import { ResponseValidator, type JsonValue } from "./validator.js";

const BASE_URL = "https://api.sendpulse.com";

export interface ClientInit extends ClientOptions {
  tokenStorage?: TokenStorage;
  httpClient?: HttpClient;
}

export class Client {
  private readonly config: Config;
  private readonly http: HttpClient;
  private readonly auth: Authentication;
  private readonly validator = new ResponseValidator();
  private readonly operations: OperationMap = OPERATIONS;

  constructor(init: ClientInit) {
    this.config = new Config(init);
    this.http = init.httpClient ?? new FetchHttpClient(this.config.requestTimeout);
    this.auth = this.buildAuth(init.tokenStorage);
  }

  // ── Mapped operation dispatch ───────────────────────────────────────────────
  async callOperation(key: string, params: Record<string, unknown> = {}): Promise<JsonValue> {
    const op = this.operations[key];
    if (!op) throw new Error(`Unknown operation: ${key}`);

    let path = op.path;
    const method = op.method;
    const query: Record<string, unknown> = {};
    const body: Record<string, unknown> = {};
    const declared = op.params ?? {};

    for (const [name, type] of Object.entries(declared)) {
      const inPath = path.includes(`{${name}}`);
      const required = inPath || type.endsWith("!");
      if (!(name in params)) {
        if (required) throw new Error(`Missing required parameter '${name}' for ${key}`);
        continue;
      }
      const value = params[name];
      if (inPath) {
        if (!["string", "number", "boolean"].includes(typeof value)) {
          throw new Error(`Path parameter '${name}' for ${key} must be scalar`);
        }
        path = path.replace(`{${name}}`, encodeURIComponent(String(value)));
      } else if (method === "GET") {
        query[name] = value;
      } else {
        body[name] = value;
      }
    }

    // Pass undeclared params through untouched (query for GET, body otherwise).
    for (const [name, value] of Object.entries(params)) {
      if (name in declared) continue;
      if (method === "GET") query[name] = value;
      else body[name] = value;
    }

    switch (method) {
      case "GET":
        return this.get(path, query);
      case "POST":
        return this.post(path, body);
      case "PUT":
        return this.put(path, body);
      case "PATCH":
        return this.patch(path, body);
      case "DELETE":
        return this.delete(path, body);
      default:
        throw new Error(`Unsupported method '${method}' for ${key}`);
    }
  }

  // ── Raw HTTP verbs ──────────────────────────────────────────────────────────
  get(path: string, query?: Record<string, unknown>, headers?: Record<string, string>) {
    return this.request("GET", path, { params: query, headers });
  }
  post(path: string, body?: Record<string, unknown>, headers?: Record<string, string>) {
    return this.request("POST", path, { body: this.encodeBody(body), headers });
  }
  put(path: string, body?: Record<string, unknown>, headers?: Record<string, string>) {
    return this.request("PUT", path, { body: this.encodeBody(body), headers });
  }
  patch(path: string, body?: Record<string, unknown>, headers?: Record<string, string>) {
    return this.request("PATCH", path, { body: this.encodeBody(body), headers });
  }
  delete(path: string, body?: Record<string, unknown>, headers?: Record<string, string>) {
    return this.request("DELETE", path, { body: this.encodeBody(body), headers });
  }

  request(
    method: string,
    path: string,
    opts: { body?: string | null; params?: Record<string, unknown>; headers?: Record<string, string> } = {},
  ): Promise<JsonValue> {
    return this.send({
      method: method.toUpperCase(),
      uri: path,
      headers: opts.headers ?? {},
      body: opts.body ?? null,
      params: opts.params ?? null,
    });
  }

  private encodeBody(body?: Record<string, unknown>): string | null {
    return body && Object.keys(body).length ? JSON.stringify(body) : null;
  }

  // ── Transport ───────────────────────────────────────────────────────────────
  async send(request: SpRequest): Promise<JsonValue> {
    let authed = await this.withAuth(request);
    let response = await this.http.send(authed);

    if (response.statusCode === 401 && this.auth.supportsRefresh()) {
      this.auth.invalidate();
      authed = await this.withAuth(request);
      response = await this.http.send(authed);
    }
    return this.validator.validate(response);
  }

  private async withAuth(request: SpRequest): Promise<SpRequest> {
    const uri = request.uri.replace(/^\/+/, "");
    if (/^[a-z][a-z0-9+.-]*:\/\//i.test(uri)) {
      throw new Error(`Request URI must be a relative path, got: ${uri}`);
    }
    return {
      method: request.method,
      uri: `${BASE_URL}/${uri}`,
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...request.headers,
        Authorization: await this.auth.getAuthorizationHeader(),
      },
      body: request.body,
      params: request.params,
    };
  }

  private buildAuth(tokenStorage?: TokenStorage): Authentication {
    if (!this.config.isOAuth) return new ApiKeyAuth(this.config.apiKey ?? "");
    const storage = tokenStorage ?? new FileTokenStorage(this.config.cacheDir);
    const manager = new TokenManager(
      this.http,
      this.config.clientId ?? "",
      this.config.clientSecret ?? "",
      BASE_URL,
      storage,
    );
    return new OAuthAuth(manager);
  }
}

/** Reserved own-member names that must not be treated as chained services. */
const OWN = new Set([
  "callOperation", "get", "post", "put", "patch", "delete", "request", "send", "then",
]);

/** A chained resource accessor: client.crm.deals.getDeal({...}). */
type Resource = {
  (params?: Record<string, unknown>): Promise<JsonValue>;
  [key: string]: Resource;
};

function makeResource(client: Client, prefix: string): Resource {
  const fn = ((params: Record<string, unknown> = {}) => client.callOperation(prefix, params)) as Resource;
  return new Proxy(fn, {
    get(_t, name: string) {
      if (typeof name !== "string" || name === "then") return undefined as never;
      return makeResource(client, `${prefix}.${name}`);
    },
  });
}

/**
 * Create a SendPulse client with the chained operation surface:
 *   const client = createClient({ clientId, clientSecret });
 *   await client.crm.deals.getDeal({ dealId: 5 });
 *   await client.get("/sms/senders");
 */
export function createClient(init: ClientInit): Client & SendPulseServices {
  const client = new Client(init);
  return new Proxy(client, {
    get(target, name: string, receiver) {
      if (typeof name !== "string" || name.startsWith("_") || OWN.has(name) || name in target) {
        return Reflect.get(target, name, receiver);
      }
      return makeResource(client, name);
    },
  }) as Client & SendPulseServices;
}
