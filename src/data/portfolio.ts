export type ActId = 'studio' | 'penthouse' | 'lab';

export interface CinemaClipConfig {
  id: ActId;
  clipIndex: 0 | 1 | 2;
  actRoman: string;
  label: string;
  sceneTitle: string;
  subtitle: string;
  frameDir: string;
  frameCount: number;
  accentHex: string;
  accentSoft: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: 'Local Systems' | 'Computer Vision' | 'IoT & Mobile' | 'Spatial Web';
  year: string;
  highlightMetric: string;
  summary: string;
  architectureNotes: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent: 'amber' | 'cyan' | 'silver';
}

export interface CredentialItem {
  id: string;
  category: 'Certifications' | 'MUN & Debate' | 'Hackathons & Leadership';
  title: string;
  issuer: string;
  year: string;
  badge: string;
  summary: string;
  details: string[];
  signatories?: string;
}

export const PROFILE = {
  fullName: 'Lê Xuân Khánh',
  handle: '@xuankhanh1612',
  location: 'Việt Nam',
};

export const CINEMA_CLIPS: CinemaClipConfig[] = [
  {
    id: 'studio',
    clipIndex: 0,
    actRoman: 'ACT I',
    label: 'The Studio Turntable',
    sceneTitle: 'Giới thiệu',
    subtitle: 'Khám phá trang cá nhân của Lê Xuân Khánh.',
    frameDir: `${import.meta.env.BASE_URL}frames/clip1`,
    frameCount: 240,
    accentHex: '#e2e8f0',
    accentSoft: 'rgba(226, 232, 240, 0.22)',
  },
  {
    id: 'penthouse',
    clipIndex: 1,
    actRoman: 'ACT II',
    label: 'The Glass Office',
    sceneTitle: 'Ý tưởng',
    subtitle: 'Game giáo dục 2D, 3D và VR.',
    frameDir: `${import.meta.env.BASE_URL}frames/clip2`,
    frameCount: 240,
    accentHex: '#f59e0b',
    accentSoft: 'rgba(245, 158, 11, 0.25)',
  },
  {
    id: 'lab',
    clipIndex: 2,
    actRoman: 'ACT III',
    label: 'Kết nối',
    sceneTitle: 'Kết nối',
    subtitle: 'Theo dõi và kết nối trên mạng xã hội.',
    frameDir: `${import.meta.env.BASE_URL}frames/clip3`,
    frameCount: 240,
    accentHex: '#2dd4bf',
    accentSoft: 'rgba(45, 212, 191, 0.25)',
  },
];

export const SOCIAL_PROFILES = [
  { label: 'Facebook', handle: 'khanh161282', href: 'https://facebook.com/khanh161282' },
  { label: 'YouTube', handle: '@xuankhanh1612', href: 'https://youtube.com/@xuankhanh1612' },
  { label: 'TikTok', handle: '@xuankhanhsupertech', href: 'https://tiktok.com/@xuankhanhsupertech' },
  { label: 'Telegram', handle: '@KhanhLX', href: 'https://t.me/KhanhLX' },
  { label: 'Zalo', handle: 'xuankhanh1612', href: 'https://zalo.me/xuankhanh1612' },
  { label: 'X', handle: '@Khanh1612', href: 'https://x.com/Khanh1612' },
  { label: 'GitHub', handle: '@xuankhanh1612', href: 'https://github.com/xuankhanh1612' },
  { label: 'ZyPage', handle: '@donation', href: 'https://zypage.com/donation' },
];

/** Live experiences shared by Khánh. Thumbnails are locally hosted illustrations. */
export const FEATURED_LINKS = [
  { title: 'AI Coding Dictionary', subtitle: 'Từ điển thuật ngữ AI coding', href: 'https://dictionary-of-ai-coding.vercel.app/', image: 'dictionary.svg' },
  { title: 'HandChord', subtitle: 'Chơi nhạc bằng cử chỉ tay', href: 'https://xuankhanh1612.github.io/handchord/', image: 'handchord.svg' },
  { title: 'AITuber OnAir', subtitle: 'Trò chuyện cùng avatar Miko', href: 'https://khanhlx6.github.io/aituber-onair/mesh-avatar-chat/', image: 'aituber.svg' },
  { title: 'Mesh Avatar Studio', subtitle: 'Điều khiển avatar trên trình duyệt', href: 'https://khanhlegood12.github.io/mesh-avatar-studio/play/', image: 'mesh-avatar.svg' },
  { title: 'Campus 3D', subtitle: 'Khám phá thế giới 3D', href: 'https://khanh-campus-3d.vercel.app/', image: 'campus.svg' },
  { title: 'Photomates', subtitle: 'Chụp ảnh cùng bạn bè', href: 'https://syntblockchain.github.io/photomates/', image: 'photomates.svg' },
  { title: 'Tankmates', subtitle: 'Đấu xe tăng cùng bạn bè', href: 'https://syntblockchain.github.io/tankmates/', image: 'tankmates.svg' },
  { title: 'Steel Storm', subtitle: 'Trò chơi xe tăng', href: 'https://syntblockchain.github.io/tank-game-steel-storm/', image: 'steel-storm.svg' },
  { title: 'Pacmates', subtitle: 'Trò chơi mê cung cùng bạn bè', href: 'https://syntblockchain.github.io/pacmates/', image: 'pacmates.svg' },
  { title: 'Candymates', subtitle: 'Ghép kẹo cùng bạn bè', href: 'https://syntblockchain.github.io/candymates/', image: 'candymates.svg' },
  { title: 'Game9K', subtitle: 'Thư viện trò chơi được tuyển chọn', href: 'https://game9k-theme.vercel.app/', image: 'game9k.svg' },
  { title: 'Theme9K', subtitle: 'Khám phá chủ đề thiết kế', href: 'https://theme9k.vercel.app/', image: 'theme9k.svg' },
  { title: 'WikiRace', subtitle: 'Đua khám phá Wikipedia cùng bạn bè', href: 'https://khanhlegood2.github.io/WikiRace/', image: 'wikirace.svg' },
  { title: '9K Highlights', subtitle: 'Đọc, đánh dấu và đặt câu hỏi', href: 'https://9k-highlights.vercel.app/', image: 'highlights.svg' },
  { title: 'Game9K.com', subtitle: 'Khám phá Game9K', href: 'http://game9k.com/', image: 'game9k.svg' },
] as const;
