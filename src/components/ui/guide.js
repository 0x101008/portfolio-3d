export const ROOMS = [
    { id: 'about', label: '关于', x: 43, y: 38 },
    { id: 'gallery', label: '作品', x: 43, y: 72 },
    { id: 'contact', label: '联系', x: 57, y: 25 },
    { id: 'studio', label: '工作室', x: 57, y: 55 },
];

export const ACHIEVEMENTS = Object.fromEntries([
    ['corridor_enter', '推开纸门', '点门进入走廊'],
    ['corridor_explore', '沿廊漫步', '滚动或滑动，看看两边的门'],
    ['about_fly', '纸上飞行', '滚动浏览关于我的手记'],
    ['studio_interact', '转动视角', '拖动屏幕，浏览工作室'],
    ['gallery_inspect', '翻看作品', '点选作品，查看详情'],
    ['contact_choose', '寄出一封信', '选择一种联系方式'],
].map(([id, title, label]) => [id, { id, title, label }]));
