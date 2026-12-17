export const TV_VIDEO_LOOPS = {
  cruise: { src: "/portfolio/tv/cruise-balcony.mp4", poster: "/portfolio/tv/cruise-balcony.jpg", duration: 60, sourceStart: 0, fit: "cover", discovery: "tvCruise" },
  wow: { src: "/portfolio/tv/wow-classic.mp4", poster: "/portfolio/tv/wow-classic.jpg", duration: 30, sourceStart: 3, fit: "contain", discovery: "tvWow" },
} as const;
export type VideoTvScreen = keyof typeof TV_VIDEO_LOOPS;
export function isVideoScreen(screen: string): screen is VideoTvScreen { return Object.hasOwn(TV_VIDEO_LOOPS, screen); }
