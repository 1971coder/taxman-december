/**
 * Extracts a single string value from an Express query parameter,
 * which may be a string, string array, or undefined.
 */
export function getQueryValue(value: unknown): string | undefined {
  if (typeof value === "string") {
    return value;
  }
  if (Array.isArray(value) && value.length > 0 && typeof value[0] === "string") {
    return value[0];
  }
  return undefined;
}
