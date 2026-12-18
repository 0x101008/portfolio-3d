import { useScene } from '../../context/SceneContext';
import { ROOMS } from './guide';
import '../../styles/ScreenReaderOverlay.scss';

const projects = ['multiverse', 'she-life', 'sticker', 'portfolio'];

export default function ScreenReaderOverlay() {
    const { hasEntered, markEntered, isInRoom, currentRoom, teleportTo, requestExit, isTeleporting, overlayContent } = useScene();
    const room = isInRoom && ROOMS.find(({ id }) => id === currentRoom);
    const location = !hasEntered ? '入口' : room?.label || '走廊';
    return (
        <aside className="sr-overlay" aria-label="作品集无障碍导航" inert={overlayContent ? true : undefined}>
            <style>{`
                .sr-overlay:focus-within {z-index: 1900}
                #sr-main-nav:focus-within {
                    clip: auto !important; width: min(80vw, 26rem) !important; height: auto !important;
                    max-height: 75vh; overflow: auto !important; white-space: normal !important;
                    background: #fffbed; color: #201e1b; padding: 1rem !important; top: 3rem; left: 5vw;
                    border: 2px solid; pointer-events: auto;
                }
                #sr-main-nav :is(button, a) {display: inline-block; padding: 0.6rem; color: inherit; text-decoration: underline}
                #sr-main-nav :focus-visible {outline: 3px solid #a43b22}
            `}</style>
            <a href="#sr-main-nav" className="sr-only sr-focusable">跳到房间导航</a>
            <nav id="sr-main-nav" className="sr-only" aria-label="房间导航" tabIndex={-1}>
                <h1>0x101008 的纸上作品集</h1>
                <p aria-live="polite">{isTeleporting ? '正在切换房间' : `当前位置：${location}`}</p>
                {!hasEntered && <button type="button" onClick={markEntered}>跳过开门动画，进入走廊</button>}
                {room && <button type="button" onClick={requestExit}>返回走廊</button>}
                {hasEntered && ROOMS.filter(({ id }) => id !== room?.id).map(({ id, label }) => (
                    <button type="button" key={id} disabled={isTeleporting} onClick={() => teleportTo(id)}>前往{label}</button>
                ))}
                <h2>公开项目</h2>
                <ul>{projects.map(name => (
                    <li key={name}><a href={`https://github.com/0x101008/${name}`}>{name}</a></li>
                ))}</ul>
                <a href="https://github.com/0x101008">联系 0x101008 · GitHub</a>
            </nav>
        </aside>
    );
}
