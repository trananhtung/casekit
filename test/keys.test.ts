import { describe, it, expect } from "vitest";
import { camelKeys, snakeKeys, kebabKeys, constantKeys } from "../src/index.js";

describe("camelKeys", () => {
  it("converts top-level keys", () => {
    expect(camelKeys({ user_id: 1, first_name: "a" })).toEqual({
      userId: 1,
      firstName: "a",
    });
  });

  it("recurses into nested objects and arrays by default", () => {
    const input = {
      user_id: 1,
      home_address: { zip_code: "x", geo_point: { lat_deg: 1 } },
      order_items: [{ item_id: 1 }, { item_id: 2 }],
    };
    expect(camelKeys(input)).toEqual({
      userId: 1,
      homeAddress: { zipCode: "x", geoPoint: { latDeg: 1 } },
      orderItems: [{ itemId: 1 }, { itemId: 2 }],
    });
  });

  it("stays shallow with deep:false", () => {
    const input = { user_id: 1, nested_obj: { keep_me: 2 } };
    expect(camelKeys(input, { deep: false })).toEqual({
      userId: 1,
      nestedObj: { keep_me: 2 },
    });
  });

  it("passes through non-objects untouched", () => {
    expect(camelKeys(42)).toBe(42);
    expect(camelKeys("str")).toBe("str");
    expect(camelKeys(null)).toBe(null);
  });

  it("does not mutate the input", () => {
    const input = { a_b: { c_d: 1 } };
    const out = camelKeys(input) as { aB: { cD: number } };
    expect(input).toEqual({ a_b: { c_d: 1 } });
    expect(out.aB).not.toBe(input.a_b);
  });

  it("leaves non-plain values (Date) as references", () => {
    const d = new Date(0);
    const out = camelKeys({ created_at: d }) as { createdAt: Date };
    expect(out.createdAt).toBe(d);
  });

  it("drops prototype-pollution keys", () => {
    const malicious = JSON.parse('{"__proto__": {"polluted": true}, "safe_key": 1}');
    const out = camelKeys(malicious) as Record<string, unknown>;
    expect(out).toEqual({ safeKey: 1 });
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});

describe("other key transformers", () => {
  it("snakeKeys", () => {
    expect(snakeKeys({ userId: 1, homeAddress: { zipCode: "x" } })).toEqual({
      user_id: 1,
      home_address: { zip_code: "x" },
    });
  });

  it("kebabKeys", () => {
    expect(kebabKeys({ userId: 1 })).toEqual({ "user-id": 1 });
  });

  it("constantKeys", () => {
    expect(constantKeys({ userId: 1 })).toEqual({ USER_ID: 1 });
  });
});
