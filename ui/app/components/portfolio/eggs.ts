"use client";
import { useMemo, useSyncExternalStore } from "react";
import { onTv } from "./embedded";

export const discoveries = {
  soon: { name: "Hard hat", hint: "Tap a Soon badge. Work in progress." },
  photo: { name: "A little hello", hint: "Tap my photo." },
  clock: { name: "Time around the world", hint: "Look a little closer at the footer clock." },
  slow: { name: "Slow motion", hint: "Hold Shift while moving between image previews. On touch, hold a preview and rest a second finger." },
  screensaver: { name: "An old TV", hint: "Leave the page alone, or press Z." },
  corner: { name: "The perfect bounce", hint: "Watch the screensaver. Can it hit a corner?" },
  tvLoot: { name: "Legendary drop", hint: "A bounce can drop loot on the TV. Catch it, tap it, or press Enter." },
  tvAfk: { name: "Still here?", hint: "Watch the TV for a while. Patience earns XP." },
  tvPong: { name: "A challenger appears", hint: "After a few bounces, the TV might find an opponent." },
  tvPortal: { name: "Fast travel", hint: "Sometimes the TV takes a shortcut through a purple portal." },
  tvAttract: { name: "At the arcade", hint: "Stay tuned long enough for a little snack-run demo." },
  tvCritical: { name: "Critical hit", hint: "An exact corner hit does extra damage." },
  tvPlayerTwo: { name: "Player two", hint: "Try the Konami code while the TV is on." },
  tvChair: { name: "The numbers", hint: "Move the mouse to look around the interrogation-room channel." },
  tvRunescape: { name: "Welcome back, adventurer", hint: "The TV sometimes tunes to a familiar login screen and its flames." },
  tvCruise: { name: "Balcony break", hint: "Catch a minute at sea on the TV." },
  tvWow: { name: "Through the Dark Portal", hint: "The TV has a familiar World of Warcraft login waiting for you." },
  lost: { name: "A lost channel", hint: "Find a page that doesn’t exist. Turn the TV below its first channel." },
  gaming: { name: "Player one", hint: "There’s a little purple player hiding in my hobbies." },
  family: { name: "Small moments", hint: "Make a little time for family." },
  food: { name: "Comfort food", hint: "Something tasty is hiding in the bio." },
  hobbies: { name: "Off the clock", hint: "Explore all three things I do away from work." },
  hello: { name: "Say hello", hint: "Type hello outside a text field." },
  lights: { name: "Lights out", hint: "Type goodnight. Escape brings the lights back." },
  grid: { name: "Blueprint", hint: "Type grid to look under the layout." },
  konami: { name: "Extra life", hint: "↑ ↑ ↓ ↓ ← → ← → B A. Or open the game in my bio." },
  copy: { name: "Take a little with you", hint: "Select a few words, then copy them." },
  away: { name: "Come back soon", hint: "Leave this tab for a moment, then come back." },
  offline: { name: "Off the grid", hint: "Stay on the page when your connection drops." },
  print: { name: "On paper", hint: "Open your browser’s print preview." },
  spin: { name: "Dizzy", hint: "Wiggle your pointer quickly from side to side." },
  scribble: { name: "Make your mark", hint: "Select my name." },
  console: { name: "Behind the scenes", hint: "Open the developer console and follow the purple hint." },
  txt: { name: "Just the words", hint: "There’s a plain-text view at /txt." },
  asleep: { name: "Night owl", hint: "Stop by late at night, Eastern time." },
} as const;
export type EggId = keyof typeof discoveries;
export const FOUND_EVENT = "portfolio:discovery";
export const OPEN_EVENT = "portfolio:eggs";
const key = "portfolio-discoveries";
let memory = "[]";
export function parseFound(raw: string): EggId[] {
  try { const value: unknown = JSON.parse(raw); return Array.isArray(value) ? [...new Set(value.filter((id): id is EggId => typeof id === "string" && Object.hasOwn(discoveries, id)))] : []; } catch { return []; }
}
function read() { try { return localStorage.getItem(key) || memory; } catch { return memory; } }
function subscribe(listener: () => void) {
  window.addEventListener(FOUND_EVENT, listener); window.addEventListener("storage", listener);
  return () => { window.removeEventListener(FOUND_EVENT, listener); window.removeEventListener("storage", listener); };
}
export function useFoundEggs() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  return useMemo(() => parseFound(raw), [raw]);
}
export function found(id: EggId) {
  if (typeof window === "undefined" || onTv()) return false;
  const list = parseFound(read());
  if (list.includes(id)) return false;
  memory = JSON.stringify([...list, id]);
  try { localStorage.setItem(key, memory); } catch { /* Keep progress for this visit. */ }
  window.dispatchEvent(new CustomEvent(FOUND_EVENT, { detail: id }));
  if (["gaming", "family", "food"].every(hobby => [...list, id].includes(hobby as EggId))) found("hobbies");
  return true;
}
