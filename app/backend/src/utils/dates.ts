/**
 * Formats a Date to an ISO date string (YYYY-MM-DD).
 */
export function toISODate(value: Date): string {
  return value.toISOString().slice(0, 10);
}
