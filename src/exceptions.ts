/** Base class for all exceptions raised by this SDK. */
export class SendPulseError extends Error {
  constructor(message = "") {
    super(message);
    this.name = new.target.name;
  }
}

/** API-level error — carries HTTP status and raw response body. */
export class SendPulseException extends SendPulseError {
  readonly httpStatus: number;
  readonly rawBody: string;

  constructor(httpStatus: number, rawBody: string, message = "") {
    super(message || rawBody);
    this.httpStatus = httpStatus;
    this.rawBody = rawBody;
  }
}

/** 401 — wrong credentials. */
export class AuthException extends SendPulseException {}

/** 403 — insufficient permissions / tariff restriction. */
export class ForbiddenException extends SendPulseException {}

/** 429 — too many requests. */
export class RateLimitException extends SendPulseException {}

/** Any other 4xx / 5xx response from the API. */
export class ApiException extends SendPulseException {}

/** Transport-level error — connection refused, timeout, DNS failure, etc. */
export class NetworkException extends SendPulseError {}

/** Response received but could not be parsed (malformed JSON from the API). */
export class ProtocolException extends SendPulseError {}
