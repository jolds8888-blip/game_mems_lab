/**
 * Reference Snippet: Responsive Playfield Metrics for Physics Suika Games
 * Dynamically preserves playable aspect ratio from 320px phones to 4K monitors.
 */
export function computePlayfieldMetrics(viewportW, viewportH, hudBottomY, bottomBarTopY) {
    const isCompact = viewportW <= 768 || viewportH <= 540;
    const floorY = bottomBarTopY
        ? Math.max(viewportH * 0.55, Math.min(viewportH - 68, bottomBarTopY - 10))
        : viewportH;

    const spawnY = isCompact
        ? Math.max(56, Math.min(82, (hudBottomY || 54) + 16))
        : Math.max(58, Math.min(78, viewportH * 0.095));

    const dangerY = isCompact
        ? Math.max(spawnY + 46, Math.min(145, floorY * 0.24))
        : Math.max(spawnY + 52, Math.min(150, viewportH * 0.19));

    let ballScale = 1.0;
    if (viewportW < 768 || viewportH < 680) {
        const widthScale = viewportW / 520;
        const heightScale = Math.max(220, floorY - dangerY) / 720;
        ballScale = Math.max(0.42, Math.min(1.0, Math.min(widthScale, heightScale)));
    }

    return { floorY, spawnY, dangerY, ballScale };
}
