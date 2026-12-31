import type { HttpClient, SpRequest, SpResponse } from "../src/http.js";

export class FakeHttpClient implements HttpClient {
  private queue: SpResponse[] = [];
  readonly sent: SpRequest[] = [];

  enqueue(...responses: SpResponse[]): void {
    this.queue.push(...responses);
  }

  async send(request: SpRequest): Promise<SpResponse> {
    this.sent.push(request);
    const res = this.queue.shift();
    if (!res) throw new Error("FakeHttpClient: no response queued");
    return res;
  }

  callCount(): number {
    return this.sent.length;
  }
}

export const res = (statusCode: number, body: string): SpResponse => ({
  statusCode,
  headers: {},
  body,
});

export const ok = (obj: unknown): SpResponse => res(200, JSON.stringify(obj));

export const tokenRes = (token: string): SpResponse =>
  res(200, JSON.stringify({ access_token: token, token_type: "Bearer", expires_in: 3600 }));
