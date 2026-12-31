import { describe, expect, it } from "vitest";
import { OPERATIONS } from "../src/generated/index.js";

const HTTP = new Set(["GET", "POST", "PUT", "PATCH", "DELETE"]);

describe("operation map integrity", () => {
  it("covers all 20 services", () => {
    const services = new Set(Object.keys(OPERATIONS).map((k) => k.split(".")[0]));
    expect(services).toEqual(
      new Set([
        "a360", "chatbot", "crm", "edu", "email", "facebook", "file-manager",
        "instagram", "live-chat", "popups", "sms", "smtp", "telegram", "tiktok",
        "verifier", "viber", "viber-chatbot", "web-push", "webhook", "whatsapp",
      ]),
    );
  });

  it("every key is 3-part and well-formed", () => {
    for (const [key, op] of Object.entries(OPERATIONS)) {
      expect(key.split(".")).toHaveLength(3);
      expect(HTTP.has(op.method)).toBe(true);
      expect(op.path.startsWith("/")).toBe(true);
    }
  });

  it("every {placeholder} in a path is a required param", () => {
    for (const [key, op] of Object.entries(OPERATIONS)) {
      for (const m of op.path.matchAll(/\{(\w+)\}/g)) {
        const name = m[1]!;
        expect(op.params?.[name], `${key} path param ${name}`).toBeDefined();
        expect(op.params![name]!.endsWith("!"), `${key} path param ${name} required`).toBe(true);
      }
    }
  });
});
