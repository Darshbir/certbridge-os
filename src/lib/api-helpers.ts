/** Artificial latency to simulate real agent / MCP processing time. */
export const delay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Random integer between min and max (inclusive). */
export const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

/** Generate a short pseudo-random ID. */
export const mockId = () =>
  `mock-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
