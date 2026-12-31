export interface ClientOptions {
  apiKey?: string;
  clientId?: string;
  clientSecret?: string;
  connectTimeout?: number;
  requestTimeout?: number;
  cacheDir?: string;
}

export class Config {
  readonly apiKey?: string;
  readonly clientId?: string;
  readonly clientSecret?: string;
  readonly connectTimeout: number;
  readonly requestTimeout: number;
  readonly cacheDir?: string;

  constructor(opts: ClientOptions) {
    this.apiKey = opts.apiKey;
    this.clientId = opts.clientId;
    this.clientSecret = opts.clientSecret;
    this.connectTimeout = opts.connectTimeout ?? 10_000;
    this.requestTimeout = opts.requestTimeout ?? 30_000;
    this.cacheDir = opts.cacheDir;

    const hasApiKey = Boolean(this.apiKey);
    const hasOAuth = Boolean(this.clientId) && Boolean(this.clientSecret);

    if (!hasApiKey && !hasOAuth) {
      throw new Error("Provide either apiKey or both clientId and clientSecret.");
    }
    if (hasApiKey && (this.clientId || this.clientSecret)) {
      throw new Error("Provide either apiKey or clientId+clientSecret, not both.");
    }
  }

  get isOAuth(): boolean {
    return this.clientId != null;
  }
}
