import { words, capitalize, lower, upper } from "./words.js";

/** `camelCase` — first word lowercased, the rest capitalized, joined tight. */
export function camelCase(input: string): string {
  return words(input)
    .map((word, i) => (i === 0 ? lower(word) : capitalize(word)))
    .join("");
}

/** `PascalCase` — every word capitalized, joined tight. */
export function pascalCase(input: string): string {
  return words(input).map(capitalize).join("");
}

/** `snake_case` — lowercase words joined with underscores. */
export function snakeCase(input: string): string {
  return words(input).map(lower).join("_");
}

/** `kebab-case` — lowercase words joined with hyphens. */
export function kebabCase(input: string): string {
  return words(input).map(lower).join("-");
}

/** `CONSTANT_CASE` — uppercase words joined with underscores. */
export function constantCase(input: string): string {
  return words(input).map(upper).join("_");
}

/** `dot.case` — lowercase words joined with dots. */
export function dotCase(input: string): string {
  return words(input).map(lower).join(".");
}

/** `path/case` — lowercase words joined with forward slashes. */
export function pathCase(input: string): string {
  return words(input).map(lower).join("/");
}

/** `Title Case` — every word capitalized, joined with spaces. */
export function titleCase(input: string): string {
  return words(input).map(capitalize).join(" ");
}

/** `Sentence case` — first word capitalized, the rest lowercased, joined with spaces. */
export function sentenceCase(input: string): string {
  return words(input)
    .map((word, i) => (i === 0 ? capitalize(word) : lower(word)))
    .join(" ");
}

/** `no case` — lowercase words joined with spaces. */
export function noCase(input: string): string {
  return words(input).map(lower).join(" ");
}
