import { createRequire } from "node:module";

import { AuthException, ProtocolException } from "./exceptions.js";
import type { HttpClient } from "./http.js";

// Lazy access to Node built-ins: importing this module must NOT pull in
// node:fs/crypto/os, so the package still loads on edge runtimes (Cloudflare
// Workers, bundlers) when only InMemoryTokenStorage / API-key auth is used.
// The Node modules are required on first actual use.
const nodeRequire = createRequire(import.meta.url);
const sha256Hex = (s: string): string =>
  (nodeRequire("node:crypto") as typeof import("node:crypto")).createHash("sha256").update(s).digest("hex");

export interface TokenData {
  accessToken: string;
  tokenType: string;
  expiresAt: number; // epoch seconds
}

export interface TokenStorage {
  get(key: string): TokenData | null;
  set(key: string, token: TokenData): void;
  delete(key: string): void;
}

export class InMemoryTokenStorage implements TokenStorage {
  private store = new Map<string, TokenData>();
  get(key: string) {
    return this.store.get(key) ?? null;
  }
  set(key: string, token: TokenData) {
    this.store.set(key, token);
  }
  delete(key: string) {
    this.store.delete(key);
  }
}

export class FileTokenStorage implements TokenStorage {
  private readonly dir: string;
  constructor(cacheDir?: string) {
    const fs = nodeRequire("node:fs") as typeof import("node:fs");
    const os = nodeRequire("node:os") as typeof import("node:os");
    const path = nodeRequire("node:path") as typeof import("node:path");
    this.dir = cacheDir ?? path.join(os.tmpdir(), "sendpulse");
    fs.mkdirSync(this.dir, { recursive: true });
  }
  private path(key: string) {
    const path = nodeRequire("node:path") as typeof import("node:path");
    return path.join(this.dir, `sp_token_${key}.json`);
  }
  get(key: string): TokenData | null {
    const fs = nodeRequire("node:fs") as typeof import("node:fs");
    try {
      const data = JSON.parse(fs.readFileSync(this.path(key), "utf8")) as TokenData;
      if (typeof data?.accessToken === "string" && typeof data?.expiresAt === "number") return data;
    } catch {
      /* missing / unreadable → no token */
    }
    return null;
  }
  set(key: string, token: TokenData) {
    const fs = nodeRequire("node:fs") as typeof import("node:fs");
    fs.writeFileSync(this.path(key), JSON.stringify(token), { mode: 0o600 });
  }
  delete(key: string) {
    const fs = nodeRequire("node:fs") as typeof import("node:fs");
    try {
      fs.unlinkSync(this.path(key));
    } catch {
      /* already gone */
    }
  }
}

export interface Authentication {
  getAuthorizationHeader(): Promise<string>;
  invalidate(): void;
  supportsRefresh(): boolean;
}

export class ApiKeyAuth implements Authentication {
  constructor(private readonly apiKey: string) {}
  async getAuthorizationHeader() {
    return `Bearer ${this.apiKey}`;
  }
  invalidate() {}
  supportsRefresh() {
    return false;
  }
}

export class TokenManager {
  private static readonly EXPIRY_BUFFER = 300;
  private readonly storageKey: string;
  private invalidated = false;
  private pending: Promise<string> | null = null;

  constructor(
    private readonly http: HttpClient,
    private readonly clientId: string,
    private readonly clientSecret: string,
    private readonly baseUrl: string,
    private readonly storage: TokenStorage,
  ) {
    this.storageKey = sha256Hex(clientId);
  }

  async getToken(): Promise<string> {
    if (!this.invalidated) {
      const cached = this.storage.get(this.storageKey);
      if (cached && cached.expiresAt > Date.now() / 1000 + TokenManager.EXPIRY_BUFFER) {
        return cached.accessToken;
      }
    }
    // Coalesce concurrent fetches.
    if (!this.pending) this.pending = this.fetchAndStore().finally(() => (this.pending = null));
    return this.pending;
  }

  invalidate() {
    this.invalidated = true;
    this.storage.delete(this.storageKey);
  }

  private async fetchAndStore(): Promise<string> {
    const body = JSON.stringify({
      grant_type: "client_credentials",
      client_id: this.clientId,
      client_secret: this.clientSecret,
    });
    const res = await this.http.send({
      method: "POST",
      uri: `${this.baseUrl}/oauth/access_token`,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body,
    });
    if (res.statusCode < 200 || res.statusCode >= 300) {
      throw new AuthException(res.statusCode, res.body, "Failed to obtain access token");
    }
    let data: { access_token?: string; token_type?: string; expires_in?: number };
    try {
      data = JSON.parse(res.body);
    } catch (e) {
      throw new ProtocolException(`Malformed token response: ${e instanceof Error ? e.message : e}`);
    }
    if (!data.access_token) throw new AuthException(res.statusCode, res.body, "No access_token in response");

    const token: TokenData = {
      accessToken: data.access_token,
      tokenType: data.token_type ?? "Bearer",
      expiresAt: Math.floor(Date.now() / 1000) + (data.expires_in ?? 3600),
    };
    this.invalidated = false;
    this.storage.set(this.storageKey, token);
    return token.accessToken;
  }
}

export class OAuthAuth implements Authentication {
  constructor(private readonly tokenManager: TokenManager) {}
  async getAuthorizationHeader() {
    return `Bearer ${await this.tokenManager.getToken()}`;
  }
  invalidate() {
    this.tokenManager.invalidate();
  }
  supportsRefresh() {
    return true;
  }
}
