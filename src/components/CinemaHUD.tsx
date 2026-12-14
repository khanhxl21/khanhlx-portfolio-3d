import React, { useEffect, useState } from 'react';
import { CINEMA_CLIPS, FEATURED_LINKS, PROFILE, SOCIAL_PROFILES } from '@/data/portfolio';
import { NAV_SCROLL_TARGETS } from '@/lib/scrollBeats';
import { cn } from '@/lib/utils';

export interface CinemaHUDProps {
  activeAct: 0 | 1 | 2;
  onNavigateSection: (sectionId: string) => void;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
}

const PRIMARY_NAV_ITEMS = NAV_SCROLL_TARGETS.filter(
  (item) => item.id !== 'section-contact'
);

export const CinemaHUD: React.FC<CinemaHUDProps> = ({
  activeAct,
  onNavigateSection,
  progressBarRef,
}) => {
  const activeClip = CINEMA_CLIPS[activeAct];
  const [linksOpen, setLinksOpen] = useState(false);

  useEffect(() => {
    if (!linksOpen) return;
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setLinksOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [linksOpen]);

  return (
    <header className="cinema-hud-arrive pointer-events-none fixed inset-x-0 top-0 z-40 pb-6">
      <a
        href="#cinema-runway"
        className="skip-link visually-hidden pointer-events-auto"
      >
        Skip to portfolio timeline
      </a>

      {/* Subtle hairline top scroll indicator */}
      <div className="h-[1.5px] w-full bg-white/[0.06]" aria-hidden="true">
        <div
          id="scroll-progress-bar"
          ref={progressBarRef}
          className="h-full w-full transition-colors duration-500"
          style={{
            backgroundColor: activeClip.accentHex,
          }}
        />
      </div>

      <div className="cinema-hud-bar mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 pt-4 sm:px-10">
        <button
          type="button"
          onClick={() => onNavigateSection('act-studio')}
          className="cinema-brand pointer-events-auto font-display text-base font-extrabold tracking-wide text-white transition hover:text-[color:var(--room-accent)] sm:text-xl [text-shadow:0_2px_12px_rgb(0_0_0/0.85)]"
        >
          {PROFILE.fullName}
        </button>

        <nav
          aria-label="Điều hướng chính"
          className="cinema-navigation pointer-events-auto flex items-center gap-5 sm:gap-7"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isHighlighted = activeAct === item.act;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className={cn(
                  'hidden min-h-9 font-sans text-xs tracking-wide transition lg:inline-flex lg:items-center [text-shadow:0_2px_10px_rgb(0_0_0/0.85)]',
                  isHighlighted
                    ? 'font-bold text-[color:var(--room-accent)]'
                    : 'font-medium text-slate-200/85 hover:text-white'
                )}
              >
                {item.label}
              </button>
            );
          })}

          <button
            type="button"
            className="mobile-links-toggle"
            aria-expanded={linksOpen}
            aria-controls={linksOpen ? "mobile-links-panel" : undefined}
            onClick={() => setLinksOpen((open) => !open)}
          >
            {linksOpen ? 'Đóng' : 'Tất cả link'}
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('section-contact')}
            className="cinema-link-action min-h-9 font-sans text-xs font-bold tracking-wide text-[color:var(--room-accent)] hover:text-white"
          >
            Liên hệ
          </button>
        </nav>
      </div>
      {linksOpen && (
        <div id="mobile-links-panel" className="mobile-links-panel pointer-events-auto" role="region" aria-label="Danh sách liên kết" data-lenis-prevent>
          <p className="mobile-links-heading">Dự án</p>
          <div className="mobile-links-list">
            {FEATURED_LINKS.map((project) => (
              <a key={project.href} href={project.href} target="_blank" rel="noopener noreferrer" onClick={() => setLinksOpen(false)}>
                {project.title} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <p className="mobile-links-heading">Mạng xã hội & liên hệ</p>
          <div className="mobile-links-list">
            {SOCIAL_PROFILES.map((profile) => (
              <a key={profile.href} href={profile.href} target="_blank" rel="noopener noreferrer" onClick={() => setLinksOpen(false)}>
                {profile.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
