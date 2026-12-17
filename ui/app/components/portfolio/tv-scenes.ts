import type { Box } from "./screensaver-logic";

// Authentic menu stills remain local; the camera motion and fire are live.
export class TvScenes {
  private image: HTMLImageElement;
  private look = { x: 0, y: 0 };
  private fire: HTMLCanvasElement;
  private fireContext: CanvasRenderingContext2D | null;
  private heat = new Uint8Array(64 * 96);
  private lastFire = -Infinity;
  constructor(private kind: "chair" | "runescape") {
    this.image = new Image();
    this.image.src = kind === "chair" ? "/portfolio/tv/black-ops-room.jpg" : "/portfolio/tv/runescape-login.png";
    this.fire = document.createElement("canvas"); this.fire.width = 64; this.fire.height = 96;
    this.fireContext = this.fire.getContext("2d");
  }
  private flames(now: number) {
    if (!this.fireContext || now - this.lastFire < 40) return;
    this.lastFire = now;
    const w = 64, h = 96;
    for (let x = 0; x < w; x++) this.heat[(h - 1) * w + x] = Math.random() > .2 ? 220 + Math.floor(Math.random() * 36) : 100;
    for (let y = 0; y < h - 1; y++) for (let x = 0; x < w; x++) {
      const wind = Math.round(Math.sin(now / 620 + y / 12));
      const below = Math.min(h - 1, y + 1) * w;
      const center = Math.max(0, Math.min(w - 1, x + wind));
      this.heat[y * w + x] = Math.max(0, (this.heat[below + center] + this.heat[below + Math.max(0, center - 1)] + this.heat[below + Math.min(w - 1, center + 1)] + this.heat[Math.min(h - 1, y + 2) * w + center]) / 4 - 3.1);
    }
    const pixels = this.fireContext.createImageData(w, h);
    for (let i = 0; i < this.heat.length; i++) {
      const value = this.heat[i], x = i % w, y = Math.floor(i / w);
      const center = w / 2 + Math.sin(now / 420 + y / 17) * 5;
      const taper = Math.max(0, 1 - (Math.abs(x - center) / (w / 2)) ** 2);
      const tip = 20 + Math.sin(x * .23 + now / 310) * 14 + Math.sin(x * .51 - now / 170) * 9;
      const tongue = Math.max(0, Math.min(1, (y - tip) / 12));
      pixels.data[i * 4] = Math.min(255, value * 3);
      pixels.data[i * 4 + 1] = Math.max(0, Math.min(255, (value - 80) * 2));
      pixels.data[i * 4 + 2] = Math.max(0, (value - 200) * 4);
      pixels.data[i * 4 + 3] = Math.min(240, Math.max(0, (value - 25) * 2)) * taper * tongue;
    }
    this.fireContext.putImageData(pixels, 0, 0);
  }
  draw(ctx: CanvasRenderingContext2D, area: Box, now: number, pointer: { x: number; y: number }, dt: number) {
    const image = this.image;
    if (!image.complete || !image.naturalWidth) return;
    ctx.save();
    if (this.kind === "chair") {
      const targetX = Number.isFinite(pointer.x) ? Math.max(-1, Math.min(1, pointer.x / area.width * 2 - 1)) : 0;
      const targetY = Number.isFinite(pointer.y) ? Math.max(-1, Math.min(1, pointer.y / area.height * 2 - 1)) : 0;
      this.look.x += (targetX - this.look.x) * Math.min(1, dt * 5);
      this.look.y += (targetY - this.look.y) * Math.min(1, dt * 5);
      const scale = Math.max(area.width / image.naturalWidth, area.height / image.naturalHeight) * 1.35;
      const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
      const x = (area.width - w) / 2 - this.look.x * (w - area.width) / 2;
      const y = (area.height - h) / 2 - this.look.y * (h - area.height) / 2;
      ctx.drawImage(image, x, y, w, h);
      ctx.fillStyle = `rgba(3,9,8,${.06 + Math.sin(now / 90) * .015})`;
      ctx.fillRect(0, 0, area.width, area.height);
    } else {
      const scale = Math.min(area.width / image.naturalWidth, (area.height - 66) / image.naturalHeight);
      const w = image.naturalWidth * scale, h = image.naturalHeight * scale;
      const x = (area.width - w) / 2, y = (area.height - h) / 2;
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(image, x, y, w, h);
      this.flames(now);
      for (const side of [0, 1]) {
        const fx = x + (side ? image.naturalWidth - 124 : 0) * scale;
        ctx.save();
        if (side) { ctx.translate(fx + 124 * scale, 0); ctx.scale(-1, 1); }
        ctx.drawImage(this.fire, side ? 0 : fx, y + 150 * scale, 124 * scale, 180 * scale);
        ctx.restore();
      }
    }
    ctx.restore();
  }
}
