/**
 * Utilities for generating mock data used in tests.
 *
 * All helpers are pure and deterministic except for their randomised output.
 * No I/O or external dependencies are required, which keeps unit tests fast and
 * predictable.
 */

/** Pick a random value from an array. */
export function randomItem<T>(array: readonly T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

export const wait = (ms?: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms ?? 1000));
