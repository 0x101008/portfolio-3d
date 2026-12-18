import { useEffect, useRef } from 'react';
import { useScene } from '../context/SceneContext';

/**
 * useDocumentMeta — Dynamic Meta Tags & Virtual Routing (History API)
 * 
 * Updates the browser URL, page title, and meta description
 * whenever the user enters/exits a 3D room. Also handles the
 * browser back/forward buttons for seamless navigation.
 */

// 站点根路径：从当前地址推，而不是用 BASE_URL —— 后者在「HTML 在 Pages、资源走 CDN」
// 的混合部署里是绝对 CDN 地址，写进 history.replaceState 会抛 SecurityError。
const BASE = (() => {
    const dir = location.pathname.replace(/[^/]*$/, '').replace(/\/$/, '');
    return dir;
})();

const ROOM_META = {
    null: {
        path: BASE + '/',
        title: '0x101008 — 手绘 3D 作品集',
        description: '一条手绘的三维走廊，四扇门通向我自己做的东西：多元宇宙、她、时光信笺与家里的那台服务器。',
    },
    about: {
        path: BASE + '/about',
        title: '关于 — 0x101008',
        description: '我是 0x101008：写前端、跑家庭服务器，喜欢把纸和铅笔的感觉搬进浏览器。',
    },
    gallery: {
        path: BASE + '/gallery',
        title: '作品 — 0x101008',
        description: '四件东西挂在手绘的墙上：多元宇宙、她没有完整的一生、时光信笺、家庭云。',
    },
    studio: {
        path: BASE + '/studio',
        title: '在工作 — 0x101008',
        description: '漂浮的显示器上滚动着我在做的东西：工具、AI 应用与一些自建的小实验。',
    },
    contact: {
        path: BASE + '/contact',
        title: '联系 — 0x101008',
        description: '想聊就聊：GitHub、门户、或者直接看我在跑什么。',
    },
};

// Map URL paths back to room IDs for deep linking
const PATH_TO_ROOM = {
    '/': null,
    '/about': 'about',
    '/gallery': 'gallery',
    '/studio': 'studio',
    '/contact': 'contact',
};

/**
 * Returns the room ID that the initial URL points to (for deep linking).
 * Call this once at app startup to determine if we need to auto-teleport.
 */
export function getInitialRoomFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_ROOM[path] !== undefined ? PATH_TO_ROOM[path] : null;
}

export function useDocumentMeta() {
    const { currentRoom, teleportTo, hasEntered } = useScene();
    const isHandlingPopState = useRef(false);
    const lastPushedRoom = useRef(undefined); // Track what we last pushed to avoid duplicates

    // Update document meta and URL when room changes
    useEffect(() => {
        const roomKey = currentRoom === null ? 'null' : currentRoom;
        const meta = ROOM_META[roomKey] || ROOM_META['null'];

        // Update the page title
        document.title = meta.title;

        // Update meta description
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }

        // Update OG meta tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', meta.title);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', meta.description);

        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', `${window.location.origin}${meta.path}`);

        // Update canonical link to ensure virtual routes are correctly indexable as separate pages
        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', `${window.location.origin}${meta.path}`);
        }

        // Push to browser history (only if not handling a popstate event and room actually changed)
        if (!isHandlingPopState.current && lastPushedRoom.current !== currentRoom) {
            // Use replaceState for the very first load, pushState for subsequent navigations
            if (lastPushedRoom.current === undefined) {
                try { window.history.replaceState({ room: currentRoom }, '', meta.path); } catch (e) { /* 跨源/沙箱限制下忽略 */ }
            } else {
                try { window.history.pushState({ room: currentRoom }, '', meta.path); } catch (e) { /* 同上 */ }
            }
            lastPushedRoom.current = currentRoom;
        }

        isHandlingPopState.current = false;
    }, [currentRoom]);

    // Handle browser back/forward buttons
    useEffect(() => {
        const handlePopState = (event) => {
            isHandlingPopState.current = true;
            const targetRoom = event.state?.room ?? null;
            lastPushedRoom.current = targetRoom;

            if (targetRoom === null) {
                // Going back to corridor — we don't teleport, just need to trigger exit
                // The SceneContext requestExit will handle the animation
                // For now, we update meta immediately
                const meta = ROOM_META['null'];
                document.title = meta.title;
            } else if (hasEntered) {
                // Teleport to the target room
                teleportTo(targetRoom);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [teleportTo, hasEntered]);
}
