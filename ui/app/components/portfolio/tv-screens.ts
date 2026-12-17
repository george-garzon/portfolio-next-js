export const TV_SCREENS = ["dvd", "chair", "runescape", "cruise", "wow"] as const;
export type OpeningTvScreen = typeof TV_SCREENS[number];
export type TvScreen = OpeningTvScreen | "player-two";
export type TvRotation = { last: OpeningTvScreen | null; remaining: OpeningTvScreen[] };
const key = "portfolio-tv-rotation";
let memory: TvRotation = { last: null, remaining: [] };
const isScreen = (value: unknown): value is OpeningTvScreen => TV_SCREENS.includes(value as OpeningTvScreen);

export function parseTvRotation(raw: string | null): TvRotation {
  try {
    const value = JSON.parse(raw ?? "null");
    if (!value || !Array.isArray(value.remaining)) return { last: null, remaining: [] };
    return { last: isScreen(value.last) ? value.last : null, remaining: [...new Set<OpeningTvScreen>(value.remaining.filter(isScreen))] };
  } catch { return { last: null, remaining: [] }; }
}

export function nextTvScreen(rotation: TvRotation, random: () => number = Math.random): TvRotation & { screen: OpeningTvScreen } {
  let remaining = rotation.remaining.filter(screen => screen !== rotation.last);
  if (!remaining.length) {
    remaining = [...TV_SCREENS];
    for (let i = remaining.length - 1; i > 0; i--) {
      const j = Math.min(i, Math.floor(random() * (i + 1)));
      [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
    }
    if (remaining[0] === rotation.last) [remaining[0], remaining[1]] = [remaining[1], remaining[0]];
  }
  const screen = remaining[0];
  return { screen, last: screen, remaining: remaining.slice(1) };
}

export function chooseTvScreen(): OpeningTvScreen {
  let rotation = memory;
  try { const stored = sessionStorage.getItem(key); if (stored) rotation = parseTvRotation(stored); } catch { /* Use memory if storage is blocked. */ }
  const next = nextTvScreen(rotation);
  memory = { last: next.last, remaining: next.remaining };
  try { sessionStorage.setItem(key, JSON.stringify(memory)); } catch { /* The in-memory shuffle still avoids repeats. */ }
  return next.screen;
}
