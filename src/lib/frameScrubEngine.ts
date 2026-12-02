import { CINEMA_CLIPS } from '@/data/portfolio';

export interface ScrubFrameState {
  activeClip: 0 | 1 | 2;
  secondaryClip: 0 | 1 | 2 | null;
  blendAlpha: number;
  clipProgress: [number, number, number];
  frameIndex: number;
  totalFrames: number;
  globalProgress: number;
}

declare global {
  interface Window {
    /** Set by the inline script in index.html: the start reel for this device. */
    __reel?: { url: string };
  }
}

/** Use the same updated reel on every device. */
export const pickReelUrl = (): string => window.__reel?.url ?? `${import.meta.env.BASE_URL}video/aayush-reel-1080.mp4?v=20261202-reel`;

/** All devices use the same updated reel so gestures stay in sync. */
export function pickUpgradeUrl(): string | null {
  return null;
}

export const HERO_POSTER_URL = `${import.meta.env.BASE_URL}frames/clip1/khanh-opening.webp?v=20261202-reel`;

export function getClipMeta(clipIndex: 0 | 1 | 2) {
  return CINEMA_CLIPS[clipIndex];
}
