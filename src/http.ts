import { NetworkException } from "./exceptions.js";

export interface SpRequest {
  method: string;
  uri: string;
  headers: Record<string, string>;
  body?: string | null;
  params?: Record<string, unknown> | null;
}

export interface SpResponse {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
}

/** Pluggable transport. Implement this to swap the HTTP layer (proxy, mocks). */
export interface HttpClient {
  send(request: SpRequest): Promise<SpResponse>;
}

/** Default transport over the global fetch (Node >= 18). */
export class FetchHttpClient implements HttpClient {
  constructor(private readonly requestTimeout = 30_000) {}

  async send(request: SpRequest): Promise<SpResponse> {
    const url = new URL(request.uri);
    if (request.params) {
      for (const [k, v] of Object.entries(request.params)) {
        if (v == null) continue;
        if (Array.isArray(v)) v.forEach((item) => url.searchParams.append(k, String(item)));
        else url.searchParams.append(k, String(v));
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.requestTimeout);

    try {
      const res = await fetch(url, {
        method: request.method,
        headers: request.headers,
        body: request.body ?? undefined,
        signal: controller.signal,
        redirect: "manual",
      });
      const headers: Record<string, string> = {};
      res.headers.forEach((value, key) => {
        headers[key] = value;
      });
      return { statusCode: res.status, headers, body: await res.text() };
    } catch (e) {
      throw new NetworkException(e instanceof Error ? e.message : String(e));
    } finally {
      clearTimeout(timer);
    }
  }
}
