import { describe, expect, it } from "vitest";
import { Config } from "../src/config.js";

describe("Config", () => {
  it("accepts an API key", () => {
    expect(new Config({ apiKey: "k" }).isOAuth).toBe(false);
  });

  it("accepts OAuth credentials", () => {
    expect(new Config({ clientId: "id", clientSecret: "secret" }).isOAuth).toBe(true);
  });

  it("rejects when nothing is provided", () => {
    expect(() => new Config({})).toThrow();
  });

  it("rejects mixing api key and OAuth", () => {
    expect(() => new Config({ apiKey: "k", clientId: "id" })).toThrow();
  });

  it("applies default timeouts", () => {
    const c = new Config({ apiKey: "k" });
    expect(c.connectTimeout).toBe(10_000);
    expect(c.requestTimeout).toBe(30_000);
  });
});
