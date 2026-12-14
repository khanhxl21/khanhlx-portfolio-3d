/** Source-level signals only. This is not a browser, accessibility or visual audit. */
import { readFileSync } from 'node:fs';
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const html = read('index.html');
const css = read('src/index.css');
const hud = read('src/components/CinemaHUD.tsx');
const stage = read('src/components/GestureStage.tsx');
const app = read('src/App.tsx');
const data = read('src/data/portfolio.ts');
const checks = [
  ['Responsive viewport without disabled zoom', /name="viewport"[^>]*width=device-width/.test(html) && !/user-scalable\s*=\s*no|maximum-scale\s*=\s*1(?:[",\s]|$)/i.test(html)],
  ['Safe-area support', /viewport-fit=cover/.test(html) && /safe-area-inset/.test(css)],
  ['Touch target sizing', /min-height:\s*44px/.test(css) && /touch-action:\s*manipulation/.test(css)],
  ['Mobile and tablet layout rules', /max-width:\s*699px/.test(css) && /max-width:\s*1023px/.test(css)],
  ['Landscape layout rules', /max-height:\s*500px/.test(css)],
  ['Keyboard focus styling', /:focus-visible/.test(css)],
  ['Reduced motion handling', /prefers-reduced-motion:\s*reduce/.test(css) && /prefers-reduced-motion:\s*reduce/.test(app)],
  ['Project and social links available in mobile directory', /FEATURED_LINKS\.map/.test(hud) && /SOCIAL_PROFILES\.map/.test(hud)],
  ['Native external project links', /href=\{project\.href\}/.test(stage) && /noopener noreferrer/.test(stage)],
  ['Project links include destinations and thumbnails', /https:\/\//.test(data) && /image:\s*'[^']+'/.test(data)],
];
const score = checks.filter(([, ok]) => ok).length * 10;
console.log('Mobile design source checklist (not a visual or accessibility audit)');
for (const [label, ok] of checks) console.log(`${ok ? 'PASS' : 'WARNING'} ${label}`);
console.log(`Source checklist: ${score}/100`);
if (score < 80) console.warn('WARNING: below 80/100. Fix failed checks before shipping.');
console.warn('MANUAL CHECK REQUIRED: real iOS/Android touch, contrast, zoom, overflow, video and tablet/laptop layouts are not evaluated.');
