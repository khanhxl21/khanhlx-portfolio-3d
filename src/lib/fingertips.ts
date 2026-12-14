/// <reference types="vite/client" />
/**
 * Approximate index-fingertip positions sampled from the updated reel.
 * Each sample is [seconds, x, y] with x/y as fractions of the 16:9 video frame.
 * Blocks tagged data-tip="<name>" settle beside the point where the finger holds;
 * the spark follows the interpolated fingertip frame by frame.
 */
type Sample = readonly [t: number, x: number, y: number];

// Approximate fingertip positions sampled from the updated 30 fps reel.
const TRACKS: Record<string, readonly Sample[]> = {
  'office-right': [[11.0, .64, .48], [11.4, .71, .33], [11.7, .73, .35], [12.0, .73, .37], [12.25, .72, .46]],
  'office-left': [[12.4, .28, .42], [12.7, .29, .25], [12.9, .30, .22], [13.4, .28, .20], [13.8, .29, .24], [14.0, .35, .45]],
  'office-low-right': [[14.0, .58, .60], [14.4, .66, .72], [14.8, .68, .76], [15.2, .68, .76], [15.35, .64, .72]],
  'office-up-left': [[15.5, .36, .24], [15.8, .37, .12], [16.0, .375, .11], [16.5, .34, .14], [16.8, .36, .23]],
  'office-late-right': [[16.9, .61, .57], [17.3, .66, .60], [17.5, .66, .60], [17.9, .64, .62], [18.1, .61, .67]],
  'lab-right': [[21.0, .60, .67], [21.5, .68, .55], [21.8, .67, .56], [22.1, .66, .56], [22.35, .62, .64]],
  'lab-left': [[22.6, .28, .62], [23.0, .19, .58], [23.1, .17, .58], [23.5, .17, .58], [23.85, .16, .60]],
  'lab-both-l': [[24.0, .15, .62], [24.3, .14, .60], [24.7, .13, .60], [25.0, .14, .63], [25.3, .17, .67]],
  'lab-both-r': [[24.0, .79, .67], [24.3, .84, .62], [24.7, .85, .60], [25.0, .84, .63], [25.3, .80, .68]],
  'lab-up-left': [[25.5, .30, .43], [25.9, .28, .25], [26.2, .28, .25], [26.6, .28, .25], [26.9, .30, .38]],
  'final-right': [[29.0, .61, .67], [29.5, .69, .57], [29.8, .69, .56], [30.1, .68, .56], [30.35, .64, .64]],
  'final-left': [[30.6, .28, .62], [31.0, .20, .56], [31.1, .185, .565], [31.5, .19, .57], [31.85, .21, .60]],
  'final-both-l': [[32.0, .20, .58], [32.3, .16, .60], [32.7, .15, .62], [33.0, .16, .63], [33.3, .18, .66]],
  'final-both-r': [[32.0, .76, .59], [32.3, .82, .61], [32.7, .83, .61], [33.0, .82, .62], [33.3, .80, .65]],
  'final-up-left': [[33.5, .32, .40], [33.9, .34, .23], [34.2, .345, .23], [34.6, .34, .24], [34.9, .35, .35]],
};

/** Linear interpolation along a track, clamped to its first and last sample. */
export function fingertipAt(track: string, t: number): [x: number, y: number] | null {
  const samples = TRACKS[track];
  if (!samples) return null;
  if (t <= samples[0][0]) return [samples[0][1], samples[0][2]];
  for (let i = 1; i < samples.length; i++) {
    const [t1, x1, y1] = samples[i];
    if (t <= t1) {
      const [t0, x0, y0] = samples[i - 1];
      const k = (t - t0) / (t1 - t0);
      return [x0 + (x1 - x0) * k, y0 + (y1 - y0) * k];
    }
  }
  const last = samples[samples.length - 1];
  return [last[1], last[2]];
}

/** Where the finger rests during the gesture: the sample nearest the middle of the track. */
function holdPoint(track: string): [x: number, y: number] | null {
  const samples = TRACKS[track];
  if (!samples) return null;
  return fingertipAt(track, (samples[0][0] + samples[samples.length - 1][0]) / 2);
}

/**
 * How far the hand has dropped from its hold toward its last sample, 0..1.
 * The block is erased by this amount, so it leaves exactly as fast as the hand does.
 */
function dropAt(track: string, t: number): number {
  const samples = TRACKS[track];
  const hold = holdPoint(track);
  const now = fingertipAt(track, t);
  if (!samples || !hold || !now) return 0;
  if (t <= (samples[0][0] + samples[samples.length - 1][0]) / 2) return 0;
  const slack = 0.015; // the finger drifts a little while holding; that is not a drop
  const span = samples[samples.length - 1][2] - hold[1] - slack;
  return span > 0 ? Math.min(1, Math.max(0, (now[1] - hold[1] - slack) / span)) : 0;
}

type Fit = 'beside' | 'above' | 'dock';

/**
 * Pin every visible fingertip block to its finger for reel time `t`.
 * Chooses how the block sits by the room actually left on screen:
 *   beside – next to the finger, on the side it points to
 *   above  – compact, directly over the hand (window too narrow to fit beside);
 *            when the finger is raised near the top bar, just the title beside the finger
 *   dock   – bottom of the screen (phones: the hands are cropped out of frame)
 */
export function applyFingertips(t: number): void {
  const W = document.documentElement.clientWidth;
  const H = document.documentElement.clientHeight;
  // rendered box of the object-cover 16:9 video, positioned at 50% 24%
  const vidW = Math.max(W, (H * 16) / 9);
  const vidH = Math.max(H, (W * 9) / 16);
  const gap = Math.min(34, Math.max(14, W * 0.022));
  const margin = W * 0.024;

  const sections = document.querySelectorAll<HTMLElement>('.gs-beat[data-tips]');
  for (let s = 0; s < sections.length; s++) {
    const section = sections[s];
    if (section.style.visibility === 'hidden') continue;

    const anchors = section.querySelectorAll<HTMLElement>('.gs-tip');
    const placed: Array<{ el: HTMLElement; sx: number; sy: number; hx: number; hy: number; room: number; fit: Fit; tight: boolean }> = [];
    let anyDock = false;

    for (let i = 0; i < anchors.length; i++) {
      const el = anchors[i];
      const point = fingertipAt(el.dataset.tip ?? '', t);
      if (!point) continue;
      const sx = W / 2 + (point[0] - 0.5) * vidW;
      const sy = (H - vidH) * 0.24 + point[1] * vidH;
      // The layout is chosen from where the finger HOLDS, not where it is this frame,
      // so a block never jumps between layouts while the hand is moving.
      const hold = holdPoint(el.dataset.tip ?? '') ?? point;
      const hx = W / 2 + (hold[0] - 0.5) * vidW;
      const hy = (H - vidH) * 0.24 + hold[1] * vidH;
      const room = (el.dataset.dir === 'left' ? hx : W - hx) - gap - margin;
      const fit: Fit = W < 700 || W / H <= 5 / 4 || hx <= 0 || hx >= W ? 'dock' : room >= 190 ? 'beside' : 'above';
      if (fit === 'dock') anyDock = true;
      // tight: too little space between the top bar and the finger to stack a block over the hand
      placed.push({ el, sx, sy, hx, hy, room, fit, tight: fit === 'above' && hy - 48 < 200 });
    }

    const dock = anyDock ? String(placed.length) : '';
    if ((section.dataset.dock ?? '') !== dock) {
      if (dock) section.dataset.dock = dock;
      else delete section.dataset.dock;
    }

    for (const p of placed) {
      const fit: Fit = anyDock ? 'dock' : p.fit;
      const isLeft = p.el.dataset.dir === 'left';
      // text runs away from the finger when beside it, and hugs the screen edge when stacked above
      const text = fit === 'dock' ? 'start' : (fit === 'beside') === isLeft ? 'end' : 'start';
      const spark = p.el.nextElementSibling as HTMLElement | null;
      // text settles where the finger holds and stays put; the spark rides the live fingertip
      const pin = (node: HTMLElement | null, x: number, y: number): void => {
        if (!node) return;
        node.style.setProperty('--fx', `${x.toFixed(1)}px`);
        node.style.setProperty('--fxr', `${(W - x).toFixed(1)}px`);
        node.style.setProperty('--fy', `${y.toFixed(1)}px`);
        node.style.setProperty('--fyb', `${(H - y).toFixed(1)}px`);
        if (node.dataset.fit !== fit) node.dataset.fit = fit;
      };
      pin(p.el, p.hx, p.hy);
      pin(spark, p.sx, p.sy);
      p.el.style.setProperty('--room', `${Math.max(0, p.room).toFixed(0)}px`);
      p.el.style.setProperty('--gap', `${gap.toFixed(0)}px`);
      p.el.style.setProperty('--drop', dropAt(p.el.dataset.tip ?? '', t).toFixed(3));
      if (p.el.dataset.text !== text) p.el.dataset.text = text;
      // tight: only the title and its link fit between the top bar and a raised finger
      p.el.toggleAttribute('data-tight', fit === 'above' && p.tight);
    }
  }
}

// Self-check: tracks are time-ordered and stay inside the frame (dev only)
if (import.meta.env.DEV) {
  for (const [name, samples] of Object.entries(TRACKS)) {
    samples.forEach(([t, x, y], i) => {
      console.assert(i === 0 || t > samples[i - 1][0], `fingertips: ${name} not time-ordered at ${t}`);
      console.assert(x > 0 && x < 1 && y > 0 && y < 1, `fingertips: ${name} leaves the frame at ${t}`);
    });
  }
}
