/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
    instagram: {
        color: '#E1306C',
        accentColor: '#C13584',
        icon: '📷',
        label: 'Instagram',
        shape: 'phone',
    },
    x: {
        color: '#000000',
        accentColor: '#14171A',
        icon: '𝕏',
        label: 'X (Twitter)',
        shape: 'monitor',
    },
    linkedin: {
        color: '#0077B5',
        accentColor: '#005E93',
        icon: 'in',
        label: 'LinkedIn',
        shape: 'monitor',
    },
    codrops: {
        color: '#0099FF',
        accentColor: '#0077CC',
        icon: '💧',
        label: 'Codrops',
        shape: 'monitor',
    },
};

// Sample content data - replace with real content later
const RAW_CONTENT_DATA = [
    // ============ 我的项目（门后房间里的显示器/电视上播放） ============
    {
        id: 'me-001',
        platform: 'blog',
        title: 'Multiverse / 多元宇宙相遇模拟器',
        description: '纯前端的多宇宙相遇模拟：缘分概率、星图与叙事引擎，零后端也能跑。GitHub Pages 上可直接体验。',
        frontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_multiverse.webp',
        paintedFrontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_multiverse_painted.webp',
        url: 'https://0x101008.github.io/multiverse/',
        date: '2026-07-15',
        views: 'live',
        duration: 'web',
    },
    {
        id: 'me-002',
        platform: 'blog',
        title: 'She Life / 她没有完整的一生',
        description: '一个只有一千个 token 的她。海面转场、真实的潮汐节奏，与一段会被自己忘记的对话。',
        frontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_shelife.webp',
        paintedFrontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_shelife_painted.webp',
        url: 'https://0x101008.github.io/she-life/',
        date: '2026-06-02',
        views: 'live',
        duration: 'web',
    },
    {
        id: 'me-003',
        platform: 'youtube',
        title: 'Sticker / 时光信笺',
        description: '写完就消失的纸条：附图、密码保护、一次性销毁，PHP 单文件部署，附 Nginx 防直读配置。',
        frontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_sticker.webp',
        paintedFrontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_sticker_painted.webp',
        url: 'https://0x101008.github.io/sticker/',
        date: '2026-05-18',
        views: 'php',
        duration: 'self-host',
    },
    {
        id: 'me-004',
        platform: 'youtube',
        title: '家庭云 / Homelab',
        description: '一台 PVE、一张显卡、一条隧道：家里跑着门户、阅读站、影视站、知识库与蜜罐，全部自己运维。',
        frontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_homelab.webp',
        paintedFrontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_homelab_painted.webp',
        url: 'https://github.com/0x101008',
        date: '2026-04-01',
        views: 'ops',
        duration: 'pve',
    },
    {
        id: 'me-005',
        platform: 'blog',
        title: 'Portfolio 2D / 手绘速写本',
        description: '手写 WebGL 撕纸转场的二维作品集，零依赖、首屏 87KB——这一版 3D 就是从它长出来的。',
        frontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_portfolio2d.webp',
        paintedFrontTexture: 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/mine_portfolio2d_painted.webp',
        url: 'https://0x101008.github.io/portfolio/',
        date: '2026-03-10',
        views: '2d',
        duration: 'sketch',
    },
];

const ytTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/tvfront_filmikprojektdlamultiego.webp', 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', 'https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['https://cdn.jsdelivr.net/gh/0x101008/portfolio-3d@main/cdn/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};
