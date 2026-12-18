export const PLATFORM_CONFIG = {
    github: { color: '#324146', accentColor: '#dd8057', icon: 'GH', label: 'GitHub', shape: 'monitor' },
};

export const CONTENT_DATA = [
    {
        id: 'multiverse', title: 'MULTIVERSE', device: 'monitor',
        description: 'Change the odds of a meeting, then trace the lives that cross on a star map.',
        stack: ['js', 'html', 'css'],
    },
    {
        id: 'she-life', title: 'SHE LIFE', device: 'tv',
        description: 'A chat companion with a lifetime of one million tokens. Every reply spends a little more.',
        stack: ['js', 'node', 'css'],
    },
    {
        id: 'sticker', title: 'STICKER', device: 'tv',
        description: 'Seal a note with a password, add a picture and choose when the message disappears.',
        stack: ['php', 'js', 'css'],
    },
    {
        id: 'portfolio', title: 'PORTFOLIO', device: 'phone',
        description: 'My flat sketchbook. Tear through paper with a WebGL transition to turn the page.',
        stack: ['js', 'gl', 'css'],
    },
].map(project => ({
    ...project,
    platform: 'github',
    url: `https://github.com/0x101008/${project.id}`,
    frontTexture: `./textures/studio/${project.id}.webp`,
    paintedFrontTexture: `./textures/studio/${project.id}_painted.webp`,
}));
