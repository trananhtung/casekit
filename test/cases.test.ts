import { describe, it, expect } from "vitest";
import {
  words,
  camelCase,
  pascalCase,
  snakeCase,
  kebabCase,
  constantCase,
  dotCase,
  pathCase,
  titleCase,
  sentenceCase,
  noCase,
} from "../src/index.js";

describe("words — splitting", () => {
  it("splits common casings and separators", () => {
    expect(words("fooBar")).toEqual(["foo", "Bar"]);
    expect(words("foo_bar-baz qux")).toEqual(["foo", "bar", "baz", "qux"]);
    expect(words("PascalCase")).toEqual(["Pascal", "Case"]);
    expect(words("snake_case_value")).toEqual(["snake", "case", "value"]);
  });

  it("keeps acronym runs together", () => {
    expect(words("parseHTTPSResponse")).toEqual(["parse", "HTTPS", "Response"]);
    expect(words("XMLHttpRequest")).toEqual(["XML", "Http", "Request"]);
    expect(words("getURL")).toEqual(["get", "URL"]);
  });

  it("handles digits and empties", () => {
    expect(words("version2Point0")).toEqual(["version2", "Point0"]);
    expect(words("")).toEqual([]);
    expect(words("   ---  ")).toEqual([]);
  });
});

describe("case converters", () => {
  const samples = ["fooBar", "foo_bar", "foo-bar", "Foo Bar", "FOO_BAR"];

  it("camelCase", () => {
    for (const s of samples) expect(camelCase(s)).toBe("fooBar");
    expect(camelCase("parse HTTPS response")).toBe("parseHttpsResponse");
  });

  it("pascalCase", () => {
    for (const s of samples) expect(pascalCase(s)).toBe("FooBar");
  });

  it("snakeCase", () => {
    for (const s of samples) expect(snakeCase(s)).toBe("foo_bar");
    expect(snakeCase("parseHTTPSResponse")).toBe("parse_https_response");
  });

  it("kebabCase", () => {
    for (const s of samples) expect(kebabCase(s)).toBe("foo-bar");
  });

  it("constantCase", () => {
    for (const s of samples) expect(constantCase(s)).toBe("FOO_BAR");
  });

  it("dotCase / pathCase", () => {
    expect(dotCase("fooBar")).toBe("foo.bar");
    expect(pathCase("fooBar")).toBe("foo/bar");
  });

  it("titleCase / sentenceCase / noCase", () => {
    expect(titleCase("foo_bar-baz")).toBe("Foo Bar Baz");
    expect(sentenceCase("foo_bar-baz")).toBe("Foo bar baz");
    expect(noCase("fooBarBaz")).toBe("foo bar baz");
  });

  it("is idempotent on already-converted input", () => {
    expect(camelCase(camelCase("foo_bar"))).toBe("fooBar");
    expect(snakeCase(snakeCase("fooBar"))).toBe("foo_bar");
  });

  it("handles unicode letters", () => {
    expect(camelCase("café_münchen")).toBe("caféMünchen");
    expect(snakeCase("CaféMünchen")).toBe("café_münchen");
  });
});
