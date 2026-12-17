import type { Box, Drifter } from "./screensaver-logic";
import type { TvSurprises } from "./tv-surprises";

const GREEN = "#96ffb4";
const PURPLE = "#b693ff";
function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size = 11, color = GREEN, align: CanvasTextAlign = "center") {
  ctx.font = `bold ${size}px ui-monospace, Menlo, monospace`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = "top";
  ctx.fillText(value, x, y);
}
function panel(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = "#171527";
  ctx.strokeStyle = "#51416d";
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 6); ctx.fill(); ctx.stroke();
}
function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - size); ctx.lineTo(x + size * .3, y - size * .3);
  ctx.lineTo(x + size, y); ctx.lineTo(x + size * .3, y + size * .3);
  ctx.lineTo(x, y + size); ctx.lineTo(x - size * .3, y + size * .3);
  ctx.lineTo(x - size, y); ctx.lineTo(x - size * .3, y - size * .3);
  ctx.closePath(); ctx.fill();
}

const PLAYER = ["..p......p..", "..pppppppp..", ".pppppppppp.", "ppwwppwwpppp", "ppwdppwdpppp", "pppppppppppp", "dddddddddddd", "..dd....dd..", "..dd....dd.."];
function player(ctx: CanvasRenderingContext2D, x: number, y: number, unit: number, color: string) {
  for (let row = 0; row < PLAYER.length; row++) for (let col = 0; col < PLAYER[row].length; col++) {
    const pixel = PLAYER[row][col];
    if (pixel === ".") continue;
    ctx.fillStyle = pixel === "w" ? "#fff" : pixel === "d" ? "#4d346f" : color;
    ctx.fillRect(Math.round(x + col * unit), Math.round(y + row * unit), Math.ceil(unit), Math.ceil(unit));
  }
}

// The same ten-by-seven snack grid and purple player as the bio's arcade.
// Build an automatic route once; never randomize positions every frame.
const DEMO_ROUTE = (() => {
  const goals = [{ x: 7, y: 2 }, { x: 0, y: 4 }, { x: 3, y: 6 }, { x: 6, y: 1 }, { x: 1, y: 5 }];
  const route: { x: number; y: number; score: number; snack: { x: number; y: number } }[] = [];
  let x = 1, y = 5, score = 0;
  for (const goal of goals) {
    while (x !== goal.x || y !== goal.y) {
      route.push({ x, y, score, snack: goal });
      if (x !== goal.x) x += Math.sign(goal.x - x);
      else y += Math.sign(goal.y - y);
    }
    score++;
  }
  return route;
})();

function demo(ctx: CanvasRenderingContext2D, elapsed: number, area: Box, two: boolean) {
  ctx.fillStyle = "#0d0f15";
  ctx.fillRect(0, 36, area.width, Math.max(0, area.height - 76));
  const width = Math.min(340, Math.max(100, (area.height - 150) / .7));
  const cell = width / 10, height = cell * 7;
  const left = (area.width - width) / 2, top = (area.height - height) / 2;
  panel(ctx, left - 12, top - 30, width + 24, height + 60);
  text(ctx, two ? "PLAYER TWO · SECRET CHANNEL" : "ATTRACT MODE · SNACK RUN", area.width / 2, top - 21, 11, PURPLE);
  ctx.strokeStyle = "#27243a";
  ctx.lineWidth = 1;
  for (let x = 0; x <= 10; x++) { ctx.beginPath(); ctx.moveTo(left + x * cell, top); ctx.lineTo(left + x * cell, top + height); ctx.stroke(); }
  for (let y = 0; y <= 7; y++) { ctx.beginPath(); ctx.moveTo(left, top + y * cell); ctx.lineTo(left + width, top + y * cell); ctx.stroke(); }
  const step = Math.floor(elapsed / 240);
  const frame = DEMO_ROUTE[step % DEMO_ROUTE.length];
  const score = Math.floor(step / DEMO_ROUTE.length) * 5 + frame.score;
  player(ctx, left + frame.x * cell + cell * .12, top + frame.y * cell + cell * .18, cell / 16, PURPLE);
  if (two) {
    const other = DEMO_ROUTE[(step + 13) % DEMO_ROUTE.length];
    player(ctx, left + other.x * cell + cell * .12, top + other.y * cell + cell * .18, cell / 16, GREEN);
  }
  const sx = left + (frame.snack.x + .5) * cell, sy = top + (frame.snack.y + .5) * cell;
  // A tiny pixel burger, drawn without fonts or an image download.
  ctx.fillStyle = "#efbb68"; ctx.fillRect(sx - cell * .28, sy - cell * .22, cell * .56, cell * .18);
  ctx.fillStyle = "#96cf73"; ctx.fillRect(sx - cell * .32, sy - cell * .04, cell * .64, cell * .09);
  ctx.fillStyle = "#9f5946"; ctx.fillRect(sx - cell * .28, sy + cell * .05, cell * .56, cell * .12);
  ctx.fillStyle = "#efbb68"; ctx.fillRect(sx - cell * .28, sy + cell * .17, cell * .56, cell * .09);
  text(ctx, `SNACKS ${String(score).padStart(2, "0")}  ·  ${two ? "P1 + P2" : "CPU DEMO"}`, area.width / 2, top + height + 10, 10);
}

export function drawTvSurprises(ctx: CanvasRenderingContext2D, surprises: TvSurprises, now: number, area: Box, d: Drifter, logo: Box) {
  const event = surprises.event;
  ctx.save();
  if (event) {
    const elapsed = now - event.at;
    ctx.globalAlpha = Math.min(1, elapsed / 250, Math.max(0, (event.until - now) / 500));
    if (event.kind === "loot") {
      if (event.collectedAt === null) {
        const bob = Math.sin(elapsed / 220) * 3;
        ctx.shadowColor = PURPLE; ctx.shadowBlur = 18;
        sparkle(ctx, event.x, event.y + bob, 12, PURPLE);
        sparkle(ctx, event.x + 14, event.y - 15 + bob, 3, "#ffe4a0");
        ctx.shadowBlur = 0;
        text(ctx, "RARE DROP", event.x, event.y + 20, 9, PURPLE);
        text(ctx, "CATCH · TAP · ENTER", area.width / 2, area.height - 47, 9, PURPLE);
      } else {
        panel(ctx, area.width / 2 - 108, 52, 216, 48);
        text(ctx, "LEGENDARY DROP", area.width / 2, 61, 13, "#ffc96c");
        text(ctx, "+1 INVENTORY", area.width / 2, 80, 10, PURPLE);
      }
    } else if (event.kind === "afk") {
      panel(ctx, area.width / 2 - 139, 52, 278, 54);
      text(ctx, "ACHIEVEMENT UNLOCKED", area.width / 2, 62, 10, PURPLE);
      text(ctx, "STILL HERE?  +100 XP", area.width / 2, 80, 14, "#ffc96c");
    } else if (event.kind === "pong") {
      ctx.strokeStyle = "#96ffb425"; ctx.setLineDash([4, 8]);
      ctx.beginPath(); ctx.moveTo(area.width / 2, 58); ctx.lineTo(area.width / 2, area.height - 58); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = GREEN; ctx.shadowColor = GREEN; ctx.shadowBlur = 10;
      ctx.fillRect(event.side < 0 ? 27 : area.width - 33, event.y - 36, 6, 72);
      ctx.shadowBlur = 0;
      text(ctx, `PONG CHALLENGER · RETURNS ${event.returns}`, area.width / 2, 42, 10);
    } else if (event.kind === "portal") {
      for (const side of [-1, 1]) {
        const x = side < 0 ? 18 : area.width - 18;
        const y = side === event.side ? event.y : event.teleportedAt === null ? area.height - event.y : d.y + logo.height / 2;
        ctx.fillStyle = "#281440"; ctx.strokeStyle = PURPLE; ctx.lineWidth = 3;
        ctx.shadowColor = "#a456ff"; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.ellipse(x, y, 12, 55, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;
        for (let i = 0; i < 8; i++) {
          const angle = elapsed / 450 + i * Math.PI / 4;
          sparkle(ctx, x + Math.cos(angle) * 17, y + Math.sin(angle) * 60, 2, i % 2 ? PURPLE : "#eee1ff");
        }
      }
      text(ctx, event.teleportedAt === null ? "A PORTAL OPENS..." : "FAST TRAVEL UNLOCKED", area.width / 2, 42, 10, PURPLE);
    } else demo(ctx, elapsed, area, event.kind === "player-two");
  }
  ctx.restore();
  const critical = surprises.critical;
  if (critical && now - critical.at < 2400) {
    const age = now - critical.at;
    ctx.save();
    ctx.globalAlpha = Math.min(1, (2400 - age) / 600);
    const y = area.height / 2 - 20 - age / 85;
    text(ctx, "CRITICAL HIT!", area.width / 2, y, 22, "#ffc96c");
    text(ctx, `-${critical.damage.toLocaleString("en-US")}`, area.width / 2, y + 29, 18, "#fff1c9");
    ctx.restore();
  }
}
