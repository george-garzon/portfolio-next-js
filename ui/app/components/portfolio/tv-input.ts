export const TV_CHANNEL_EVENT = "portfolio:tv-channel";
export const TV_INTERACT_EVENT = "portfolio:tv-interact";
export type TvInteraction = { x?: number; y?: number; collect?: boolean; handled: boolean };

export const TV_CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"] as const;
export function nextTvCode(progress: number, key: string): number {
  const normalized = key.length === 1 ? key.toLowerCase() : key;
  return normalized === TV_CODE[progress] ? progress + 1 : normalized === TV_CODE[0] ? 1 : 0;
}

// Inverse screen lookup, matching the CRT shader's curved glass.
export function tvPointer(x: number, y: number, width: number, height: number) {
  const u = x / width * 2 - 1;
  const v = y / height * 2 - 1;
  return { x: (u * (1 + (Math.abs(v) / 5.6) ** 2) + 1) / 2,
    y: (v * (1 + (Math.abs(u) / 4.4) ** 2) + 1) / 2 };
}
