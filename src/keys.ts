import { camelCase, snakeCase, kebabCase, pascalCase, constantCase } from "./cases.js";

export interface KeysOptions {
  /** Recurse into nested objects and arrays. Default `true`. */
  deep?: boolean;
}

const FORBIDDEN = new Set<string>(["__proto__", "constructor", "prototype"]);

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== "object") return false;
  const proto = Object.getPrototypeOf(value) as object | null;
  return proto === Object.prototype || proto === null;
}

function transformKeys(
  value: unknown,
  convert: (key: string) => string,
  deep: boolean,
): unknown {
  if (Array.isArray(value)) {
    return deep ? value.map((item) => transformKeys(item, convert, deep)) : value;
  }
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      if (FORBIDDEN.has(key)) continue;
      out[convert(key)] = deep ? transformKeys(val, convert, deep) : val;
    }
    return out;
  }
  return value;
}

function keysTransformer(convert: (key: string) => string) {
  return <T = unknown>(value: T, options: KeysOptions = {}): unknown =>
    transformKeys(value, convert, options.deep ?? true);
}

/**
 * Recursively convert every object key to `camelCase`. Ideal for normalizing a
 * `snake_case` API payload into idiomatic JS. Non-objects pass through; arrays
 * are mapped. Prototype-pollution keys are dropped.
 *
 * ```ts
 * camelKeys({ user_id: 1, home_address: { zip_code: "x" } });
 * // { userId: 1, homeAddress: { zipCode: "x" } }
 * ```
 */
export const camelKeys = keysTransformer(camelCase);
/** Recursively convert every object key to `snake_case`. */
export const snakeKeys = keysTransformer(snakeCase);
/** Recursively convert every object key to `kebab-case`. */
export const kebabKeys = keysTransformer(kebabCase);
/** Recursively convert every object key to `PascalCase`. */
export const pascalKeys = keysTransformer(pascalCase);
/** Recursively convert every object key to `CONSTANT_CASE`. */
export const constantKeys = keysTransformer(constantCase);
