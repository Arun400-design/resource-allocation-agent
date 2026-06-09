/**
 * Returns a short unique suffix safe for test data names and external IDs.
 */
export function uniqueSuffix(prefix = 'AUTO'): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10_000)}`;
}

/**
 * Returns a random integer between the supplied inclusive bounds.
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
