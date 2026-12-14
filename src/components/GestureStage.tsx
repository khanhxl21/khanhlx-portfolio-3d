import React from 'react';
import { ArrowDown, ArrowUp, ArrowUpRight } from 'lucide-react';
import { FEATURED_LINKS, PROFILE, SOCIAL_PROFILES, type CredentialItem, type ProjectItem } from '@/data/portfolio';
import { beatDataAttrs, span, type Gesture } from '@/lib/scrollBeats';

export interface GestureStageProps {
  onSelectProject: (item: ProjectItem) => void;
  onSelectCredential: (item: CredentialItem) => void;
  onBackToTop: () => void;
}

/**
 * Where a block sits. `side` anchors are in video-frame units so text tracks the footage:
 * u = horizontal distance from frame centre (0.29 ≈ just past a fingertip at 75% / 25%),
 * v = vertical position (0 top, 1 bottom) of the block's centre.
 */
type Place =
  | { kind: 'low' }
  | { kind: 'side'; side: 'left' | 'right'; u: number; v: number };

/** How a block appears, in place: plain fade, focus pull, directional wipe, or dot formation. */
type Fx = 'fade' | 'focus' | 'wipe' | 'dots';

interface BeatProps {
  t0: number;
  t1: number;
  fx: Fx;
  gesture: Gesture;
  place: Place;
  holdStart?: boolean;
  holdEnd?: boolean;
  id?: string;
  children: React.ReactNode;
}

const Beat: React.FC<BeatProps> = ({ t0, t1, fx, gesture, place, holdStart, holdEnd, id, children }) => {
  const align = place.kind === 'side' ? place.side : 'bottom';
  const anchorStyle =
    place.kind === 'side'
      ? ({ '--u': place.u, '--v': place.v } as React.CSSProperties)
      : undefined;

  return (
    <section
      id={id}
      className="gs-beat"
      data-fx={fx}
      data-align={align}
      data-act={Math.min(2, Math.floor(t0 / 10))}
      {...beatDataAttrs(span(t0, t1, { gesture, holdStart, holdEnd }))}
    >
      <div
        className={`gs-anchor gs-${place.kind}`}
        data-side={place.kind === 'side' ? place.side : undefined}
        style={anchorStyle}
      >
        <div
          data-beat-stage="true"
          className="cinema-flank-container pointer-events-auto"
        >
          {children}
        </div>
      </div>
    </section>
  );
};

/** Headline with the accented part wrapped in pipes, e.g. "Beyond the |screen|". */
const Title: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split('|').map((segment, s) =>
      s % 2 ? (
        <strong key={s} className="gs-accent">
          {segment}
        </strong>
      ) : (
        <React.Fragment key={s}>{segment}</React.Fragment>
      )
    )}
  </>
);

type FeaturedLink = (typeof FEATURED_LINKS)[number];
type Tip = { track: string; dir: 'left' | 'right' | 'up'; project: FeaturedLink };

const ProjectCard: React.FC<{ project: FeaturedLink }> = ({ project }) => (
  <a className="project-card" href={project.href} target="_blank" rel="noopener noreferrer" aria-label={`Mở ${project.title} (tab mới)`}>
    <img className="project-card-image" src={`${import.meta.env.BASE_URL}projects/${project.image}`} alt="" />
    <span className="project-card-content">
      <span className="project-card-title">{project.title} <ArrowUpRight size={16} aria-hidden="true" /></span>
      <span className="project-card-description">{project.subtitle}</span>
      <span className="project-card-action">Mở trải nghiệm ↗</span>
    </span>
  </a>
);

const TipBeat: React.FC<{ t0: number; t1: number; rise: number; lower: number; gesture: Gesture; tips: Tip[] }> = ({ t0, t1, rise, lower, gesture, tips }) => (
  <section className="gs-beat" data-fx="focus" data-tips="true" data-act={Math.min(2, Math.floor(t0 / 10))}
    {...beatDataAttrs(span(t0, t1, { gesture, formed: rise, fading: lower }))}>
    {tips.map((tip) => <React.Fragment key={tip.track}>
      <div className="gs-anchor gs-tip" data-tip={tip.track} data-dir={tip.dir}>
        <div data-beat-stage="true" className="cinema-flank-container pointer-events-auto"><ProjectCard project={tip.project} /></div>
      </div>
      <i className="gs-spark" aria-hidden="true" />
    </React.Fragment>)}
  </section>
);

export const GestureStage: React.FC<GestureStageProps> = ({ onBackToTop }) => (
  <>
    <Beat id="act-studio" t0={0} t1={1.75} fx="fade" gesture="wave" place={{ kind: 'low' }} holdStart>
      <p className="cinema-kicker">{PROFILE.location}</p>
      <h1 className="cinema-display-title cinema-hero-title mt-2"><Title text="Xin chào, tôi là |Lê Xuân Khánh.|" /></h1>
      <p className="cinema-subtitle mx-auto mt-3">Chào mừng bạn đến với trang cá nhân của tôi.</p>
      <p className="gs-cue mt-5" aria-live="polite"><span className="gs-cue-loading">Đang tải video…</span><span className="gs-cue-ready">Cuộn để khám phá <ArrowDown size={13} aria-hidden="true" /></span></p>
    </Beat>
    <Beat t0={2} t1={4.9} fx="focus" gesture="turn" place={{ kind: 'side', side: 'right', u: 0.16, v: 0.47 }}>
      <p className="cinema-kicker">{PROFILE.fullName} · {PROFILE.handle}</p>
      <h2 className="cinema-display-title cinema-scene-title mt-2"><Title text="Kết nối & |chia sẻ|" /></h2>
      <p className="cinema-subtitle mt-3">Khám phá các kênh của tôi và cùng trò chuyện.</p>
    </Beat>
    <Beat t0={5.1} t1={9.75} fx="wipe" gesture="calm" place={{ kind: 'side', side: 'left', u: 0.17, v: 0.5 }}>
      <p className="cinema-kicker">ZyPage · @donation</p>
      <h2 className="cinema-display-title cinema-scene-title mt-2"><Title text="Cùng nhau |sáng tạo|" /></h2>
      <a className="cinema-link-action gs-link mt-3" href="https://zypage.com/donation" target="_blank" rel="noopener noreferrer">Ghé thăm ZyPage <ArrowUpRight size={14} /></a>
    </Beat>
    <Beat id="act-works" t0={10.25} t1={10.9} fx="focus" gesture="calm" place={{ kind: 'low' }}>
      <p className="cinema-kicker">Các dự án của Khánh</p>
      <h2 className="cinema-display-title cinema-hero-title mt-2"><Title text="Khám phá |dự án|" /></h2>
    </Beat>
    <TipBeat t0={11} rise={11.4} lower={12} t1={12.25} gesture="point-right" tips={[{ track: 'office-right', dir: 'right', project: FEATURED_LINKS[0] }]} />
    <TipBeat t0={12.4} rise={12.7} lower={13.65} t1={14} gesture="point-left" tips={[{ track: 'office-left', dir: 'left', project: FEATURED_LINKS[1] }]} />
    <TipBeat t0={14.05} rise={14.4} lower={15.15} t1={15.4} gesture="point-right" tips={[{ track: 'office-low-right', dir: 'right', project: FEATURED_LINKS[2] }]} />
    <TipBeat t0={15.5} rise={15.8} lower={16.5} t1={16.8} gesture="point-up" tips={[{ track: 'office-up-left', dir: 'left', project: FEATURED_LINKS[3] }]} />
    <TipBeat t0={16.9} rise={17.25} lower={17.8} t1={18.05} gesture="point-right" tips={[{ track: 'office-late-right', dir: 'right', project: FEATURED_LINKS[4] }]} />
    <Beat t0={18.1} t1={19.8} fx="fade" gesture="calm" place={{ kind: 'low' }}>
      <p className="cinema-kicker">Các trải nghiệm trực tuyến</p>
      <h2 className="cinema-display-title cinema-scene-title mt-2"><Title text="Tất cả |dự án|" /></h2>
      <div className="gs-row gs-link-list mt-4" data-lenis-prevent>{FEATURED_LINKS.map((p) => <a key={p.href} className="cinema-link-action gs-link" href={p.href} target="_blank" rel="noopener noreferrer">{p.title} <ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>
    </Beat>
    <Beat id="act-credentials" t0={20.3} t1={20.9} fx="dots" gesture="calm" place={{ kind: 'low' }}>
      <p className="cinema-kicker">Các trò chơi & trải nghiệm</p>
      <h2 className="cinema-display-title cinema-scene-title mt-2"><Title text="Cùng |khám phá|" /></h2>
    </Beat>
    <TipBeat t0={21} rise={21.5} lower={22} t1={22.35} gesture="point-right" tips={[{ track: 'lab-right', dir: 'right', project: FEATURED_LINKS[5] }]} />
    <TipBeat t0={22.6} rise={23} lower={23.6} t1={23.9} gesture="point-left" tips={[{ track: 'lab-left', dir: 'left', project: FEATURED_LINKS[6] }]} />
    <TipBeat t0={24} rise={24.3} lower={25} t1={25.3} gesture="both" tips={[{ track: 'lab-both-l', dir: 'left', project: FEATURED_LINKS[9] }, { track: 'lab-both-r', dir: 'right', project: FEATURED_LINKS[7] }]} />
    <TipBeat t0={25.5} rise={25.9} lower={26.6} t1={26.9} gesture="point-up" tips={[{ track: 'lab-up-left', dir: 'left', project: FEATURED_LINKS[8] }]} />
    <TipBeat t0={29} rise={29.5} lower={30} t1={30.35} gesture="point-right" tips={[{ track: 'final-right', dir: 'right', project: FEATURED_LINKS[10] }]} />
    <TipBeat t0={30.6} rise={31} lower={31.6} t1={31.9} gesture="point-left" tips={[{ track: 'final-left', dir: 'left', project: FEATURED_LINKS[11] }]} />
    <TipBeat t0={32} rise={32.3} lower={33} t1={33.3} gesture="both" tips={[
      { track: 'final-both-l', dir: 'left', project: FEATURED_LINKS[12] },
      { track: 'final-both-r', dir: 'right', project: FEATURED_LINKS[13] },
    ]} />
    <TipBeat t0={33.5} rise={33.9} lower={34.6} t1={34.9} gesture="point-up" tips={[{ track: 'final-up-left', dir: 'left', project: FEATURED_LINKS[14] }]} />
    <Beat t0={35.2} t1={36.6} fx="wipe" gesture="calm" place={{ kind: 'low' }}>
      <p className="cinema-kicker">Các kênh của tôi</p>
      <h2 className="cinema-display-title cinema-scene-title mt-2"><Title text="Cùng |kết nối|" /></h2>
      <div className="gs-row gs-link-list mt-4" data-lenis-prevent>{SOCIAL_PROFILES.map((s) => <a key={s.label} className="cinema-link-action gs-link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>
    </Beat>
    <Beat id="section-contact" t0={36.8} t1={38.08} fx="focus" gesture="calm" place={{ kind: 'low' }} holdEnd>
      <p className="cinema-kicker">Liên hệ</p>
      <h2 className="cinema-display-title cinema-hero-title mt-2"><Title text="Hãy cùng |trò chuyện|" /></h2>
      <div className="gs-row gs-link-list mt-4" data-lenis-prevent>{SOCIAL_PROFILES.map((s) => <a key={s.label} className="cinema-link-action gs-link" href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight size={13} aria-hidden="true" /></a>)}</div>
      <p className="gs-row mt-2"><button type="button" className="cinema-link-action gs-link" onClick={onBackToTop}><ArrowUp size={13} aria-hidden="true" /> Về đầu trang</button></p>
    </Beat>
  </>
);
