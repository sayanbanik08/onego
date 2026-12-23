import type { GridElement } from "../../../../types/grid";

export function getGridRenderedCellCount(element: GridElement): number {
    if (element.layoutPreset === "pinterest-masonry") {
        const cols = Math.max(1, element.columns || 3);
        return Math.max(cols, element.cellCount || 6);
    }

    if (element.layoutPreset === "bento-modern") {
        return Math.max(1, element.columns || 4) * Math.max(1, element.rows || 3);
    }

    if (element.layoutPreset === "featured-split") {
        const cols = Math.max(1, element.columns || 3);
        const rows = Math.max(1, element.rows || 2);
        const featuredColumnSpan =
            rows === 1 && cols > 2 ? Math.ceil(cols / 2) : 1;
        const featuredRowSpan =
            cols > 1 && rows > 1
                ? rows
                : cols === 1 && rows > 2
                    ? Math.ceil(rows / 2)
                    : 1;

        return cols * rows - featuredColumnSpan * featuredRowSpan + 1;
    }

    if (element.layoutPreset === "editorial-magazine") {
        const cols = Math.max(1, element.columns || 3);
        const rows = Math.max(1, element.rows || 2);
        return cols * rows - cols + 1;
    }

    const cols = Math.max(1, element.columns || 3);
    const rows = Math.max(1, element.rows || 3);
    return cols * rows;
}

export function getGridShadow(element: GridElement): string {
    if (element.shadow === "none") return "none";
    if (element.shadow === "sm") return "0 2px 6px rgba(0, 0, 0, 0.25)";
    if (element.shadow === "md") return "0 6px 16px rgba(0, 0, 0, 0.35)";
    if (element.shadow === "lg") return "0 12px 28px rgba(0, 0, 0, 0.45)";
    if (element.shadow === "xl") return "0 20px 48px rgba(0, 0, 0, 0.55)";
    if (element.shadow === "neon") {
        const glow = element.cellBorderColor || "#3b82f6";
        return `0 0 16px ${glow}aa, 0 0 32px ${glow}55`;
    }
    if (element.shadow === "3d-offset") {
        return "4px 4px 0px rgba(0, 0, 0, 0.85)";
    }
    if (element.shadow === "layered-steps") {
        return [
            "2px 2px 0px rgba(255, 255, 255, 0.9)",
            "4px 4px 0px rgba(255, 255, 255, 0.75)",
            "6px 6px 0px rgba(255, 255, 255, 0.6)",
            "8px 8px 0px rgba(255, 255, 255, 0.45)",
            "10px 10px 0px rgba(255, 255, 255, 0.3)",
            "12px 12px 0px rgba(255, 255, 255, 0.2)",
            "14px 14px 0px rgba(255, 255, 255, 0.1)",
        ].join(", ");
    }
    if (element.shadow === "custom") {
        return `${element.shadowOffsetX ?? 0}px ${element.shadowOffsetY ?? 4}px ${element.shadowBlur ?? 12}px ${element.shadowSpread ?? 0}px ${element.shadowColor ?? "rgba(0,0,0,0.35)"}`;
    }
    return "none";
}
