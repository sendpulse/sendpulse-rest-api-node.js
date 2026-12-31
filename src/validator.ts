import {
  ApiException,
  AuthException,
  ForbiddenException,
  ProtocolException,
  RateLimitException,
} from "./exceptions.js";
import type { SpResponse } from "./http.js";

export type JsonValue = Record<string, unknown> | unknown[];

export class ResponseValidator {
  validate(response: SpResponse): JsonValue {
    const status = response.statusCode;

    if (status >= 200 && status < 300) return this.decode(response);
    if (status === 401) throw new AuthException(status, response.body);
    if (status === 403) throw new ForbiddenException(status, response.body);
    if (status === 429) throw new RateLimitException(status, response.body);
    throw new ApiException(status, response.body);
  }

  private decode(response: SpResponse): JsonValue {
    if (!response.body) return {};
    let data: unknown;
    try {
      data = JSON.parse(response.body);
    } catch (e) {
      throw new ProtocolException(
        `Failed to decode response body: ${e instanceof Error ? e.message : String(e)}`,
      );
    }
    if (data !== null && (typeof data === "object" || Array.isArray(data))) {
      return data as JsonValue;
    }
    return {};
  }
}
