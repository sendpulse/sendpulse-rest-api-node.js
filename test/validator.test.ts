import { describe, expect, it } from "vitest";
import { ResponseValidator } from "../src/validator.js";
import {
  ApiException,
  AuthException,
  ForbiddenException,
  ProtocolException,
  RateLimitException,
} from "../src/exceptions.js";
import { res } from "./fakeHttp.js";

const v = new ResponseValidator();

describe("ResponseValidator", () => {
  it("decodes a 2xx JSON object", () => {
    expect(v.validate(res(200, '{"id":42}'))).toEqual({ id: 42 });
  });

  it("decodes a 2xx JSON array", () => {
    expect(v.validate(res(200, "[1,2]"))).toEqual([1, 2]);
  });

  it("returns {} for an empty body", () => {
    expect(v.validate(res(200, ""))).toEqual({});
  });

  it("maps 401 to AuthException", () => {
    expect(() => v.validate(res(401, "nope"))).toThrow(AuthException);
  });

  it("maps 403 to ForbiddenException", () => {
    expect(() => v.validate(res(403, "nope"))).toThrow(ForbiddenException);
  });

  it("maps 429 to RateLimitException", () => {
    expect(() => v.validate(res(429, "slow"))).toThrow(RateLimitException);
  });

  it("maps other 4xx/5xx to ApiException", () => {
    expect(() => v.validate(res(500, "boom"))).toThrow(ApiException);
  });

  it("throws ProtocolException on malformed JSON", () => {
    expect(() => v.validate(res(200, "{not json"))).toThrow(ProtocolException);
  });

  it("carries httpStatus and rawBody", () => {
    try {
      v.validate(res(422, "bad data"));
    } catch (e) {
      expect((e as ApiException).httpStatus).toBe(422);
      expect((e as ApiException).rawBody).toBe("bad data");
    }
  });
});
