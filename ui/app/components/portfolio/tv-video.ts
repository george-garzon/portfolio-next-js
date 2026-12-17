import type { Box } from "./screensaver-logic";
import { TV_VIDEO_LOOPS, type VideoTvScreen } from "./tv-videos";

// Local, muted clips are drawn into the CRT's own picture. They receive
// exactly the same curved glass, edge fade and power-off as every channel.
export class TvVideo {
  readonly video = document.createElement("video");
  readonly poster = new Image();
  private started = false;
  private disposed = false;
  private leaving = false;
  state = "loading";
  constructor(readonly screen: VideoTvScreen, onPlaying: () => void) {
    const clip = TV_VIDEO_LOOPS[screen];
    const video = this.video;
    video.muted = true; video.loop = true; video.playsInline = true;
    video.preload = "auto";
    video.src = clip.src;
    this.poster.src = clip.poster;
    video.onplaying = () => {
      if (this.disposed) return;
      this.state = "playing";
      if (!this.started) { this.started = true; onPlaying(); }
    };
    video.onerror = () => { if (!this.disposed) this.state = "unavailable"; };
    video.oncanplay = () => this.play();
    document.addEventListener("visibilitychange", this.onVisibility);
    this.play();
  }
  private play() {
    if (this.disposed || this.leaving || document.hidden) return;
    this.video.play().catch(() => { if (!this.disposed && !this.leaving && this.state !== "unavailable") this.state = "paused"; });
  }
  private onVisibility = () => { if (document.hidden) this.video.pause(); else this.play(); };
  draw(ctx: CanvasRenderingContext2D, area: Box, leaving: boolean) {
    if (leaving && !this.leaving) { this.leaving = true; this.video.pause(); }
    const ready = this.video.readyState >= 2 && this.video.videoWidth > 0;
    const frame = ready ? this.video : this.poster;
    const w = ready ? this.video.videoWidth : this.poster.naturalWidth;
    const h = ready ? this.video.videoHeight : this.poster.naturalHeight;
    if (!w || !h) return;
    const fit = TV_VIDEO_LOOPS[this.screen].fit;
    const scale = (fit === "cover" ? Math.max : Math.min)(area.width / w, area.height / h);
    ctx.drawImage(frame, (area.width - w * scale) / 2, (area.height - h * scale) / 2, w * scale, h * scale);
  }
  dispose() {
    this.disposed = true;
    document.removeEventListener("visibilitychange", this.onVisibility);
    this.video.onplaying = this.video.oncanplay = this.video.onerror = null;
    this.video.pause(); this.video.removeAttribute("src"); this.video.load();
  }
}
