import type { Box, Drifter } from "./screensaver-logic";

export type TvEventKind = "loot" | "afk" | "pong" | "portal" | "attract" | "player-two";
export type TvDiscovery = "tvLoot" | "tvAfk" | "tvPong" | "tvPortal" | "tvAttract" | "tvCritical" | "tvPlayerTwo";
export type TvEvent = {
  kind: TvEventKind; at: number; until: number; x: number; y: number;
  side: -1 | 1; collectedAt: number | null; teleportedAt: number | null; returns: number;
};
export type TvWorld = { area: Box; logo: Box; drifter: Drifter; pointer: { x: number; y: number }; hitX: boolean; hitY: boolean; corner: boolean; dt: number };
const DURATIONS: Record<TvEventKind, number> = { loot: 7000, afk: 4500, pong: 11000, portal: 12000, attract: 14000, "player-two": 20000 };
const DISCOVERIES: Partial<Record<TvEventKind, TvDiscovery>> = { afk: "tvAfk", pong: "tvPong", attract: "tvAttract", "player-two": "tvPlayerTwo" };
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(high, n));

// One surprise at a time, with a quiet gap. Prefer unseen eligible events,
// then shuffle again without repeating the previous event immediately.
export class TvSurprises {
  event: TvEvent | null = null;
  critical: { at: number; damage: number } | null = null;
  readonly startedAt: number;
  nextAt: number;
  bounces = 0;
  private pending: TvEventKind | null = null;
  private last: TvEventKind | null = null;
  private seen = new Set<TvEventKind>();
  private discoveries: TvDiscovery[] = [];
  constructor(now: number, private random: () => number = Math.random) {
    this.startedAt = now;
    this.nextAt = now + this.gap();
  }
  private gap() { return 16000 + this.random() * 16000; }
  private found(id: TvDiscovery) { this.discoveries.push(id); }
  start(kind: TvEventKind, now: number, world: TvWorld) {
    const { area, logo, drifter: d } = world;
    this.event = { kind, at: now, until: now + DURATIONS[kind],
      x: clamp(d.x + logo.width / 2, 32, area.width - 32),
      y: clamp(d.y + logo.height / 2, 52, area.height - 58),
      side: kind === "portal" ? (d.vx < 0 ? -1 : 1) : (this.random() < .5 ? -1 : 1),
      collectedAt: null, teleportedAt: null, returns: 0 };
    this.pending = null;
    this.last = kind;
    this.seen.add(kind);
    const id = DISCOVERIES[kind];
    if (id) this.found(id);
  }
  collect(now: number, point?: { x: number; y: number }): boolean {
    const event = this.event;
    if (!event || event.kind !== "loot" || event.collectedAt !== null || now >= event.until) return false;
    if (point && (!Number.isFinite(point.x) || !Number.isFinite(point.y) || Math.hypot(point.x - event.x, point.y - event.y) > 32)) return false;
    event.collectedAt = now;
    event.until = now + 2200;
    this.found("tvLoot");
    return true;
  }
  step(now: number, world: TvWorld): { drifter: Drifter; discoveries: TvDiscovery[] } {
    const d = { ...world.drifter };
    const { area, logo } = world;
    if (world.hitX || world.hitY) this.bounces++;
    if (world.corner && (!this.critical || now - this.critical.at > 3000)) {
      this.critical = { at: now, damage: 1200 + Math.floor(this.random() * 8800) };
      this.found("tvCritical");
    }
    if (this.event && now >= this.event.until) {
      this.event = null;
      this.nextAt = now + this.gap();
    }
    if (!this.event && now >= this.nextAt) {
      if (!this.pending) {
        const eligible: TvEventKind[] = ["loot", "portal"];
        if (this.bounces >= 6) eligible.push("pong");
        if (now - this.startedAt >= 60000 && !this.seen.has("afk")) eligible.push("afk");
        if (now - this.startedAt >= 90000) eligible.push("attract");
        const unseen = eligible.filter(kind => !this.seen.has(kind));
        const pool = unseen.length ? unseen : eligible.filter(kind => kind !== this.last);
        this.pending = pool[Math.min(pool.length - 1, Math.floor(this.random() * pool.length))] ?? "portal";
      }
      // Loot really drops on a bounce rather than appearing on a timer.
      if (this.pending !== "loot" || world.hitX || world.hitY) this.start(this.pending, now, world);
    }
    const event = this.event;
    if (event?.kind === "loot") this.collect(now, world.pointer);
    if (event?.kind === "pong") {
      const target = clamp(d.y + logo.height / 2, 75, area.height - 75);
      event.y += clamp(target - event.y, -world.dt * 160, world.dt * 160);
      const plane = event.side < 0 ? 36 : area.width - 36 - logo.width;
      const approaching = event.side < 0 ? d.x <= plane && d.vx < 0 : d.x >= plane && d.vx > 0;
      if (approaching && Math.abs(d.y + logo.height / 2 - event.y) < 36 + logo.height / 2) {
        d.x = plane;
        d.vx = Math.abs(d.vx) * -event.side;
        event.returns++;
      }
    }
    if (event?.kind === "portal" && event.teleportedAt === null) {
      event.y = d.y + logo.height / 2;
      const entryHit = world.hitX && (event.side < 0 ? d.x < area.width / 2 : d.x > area.width / 2);
      if (entryHit) {
        event.teleportedAt = now;
        event.until = now + 2500;
        d.x = event.side > 0 ? 24 : Math.max(0, area.width - logo.width - 24);
        d.y = clamp(this.random() * (area.height - logo.height - 100) + 50, 32, area.height - logo.height - 32);
        d.vx = Math.abs(d.vx) * event.side;
        this.found("tvPortal");
      }
    }
    const discoveries = this.discoveries.splice(0);
    return { drifter: d, discoveries };
  }
}
