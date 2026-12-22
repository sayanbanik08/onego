import type { ButtonShadowPreset } from "../../../../types/button";

type ShadowStyleElement = {
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
    borderColor?: string;
    accentColor?: string;
};

type ShadowLayer = {
    x: number;
    y: number;
    blur: number;
    spread: number;
    color: string;
};

function getElementShadowLayers(element: ShadowStyleElement): ShadowLayer[] {
    if (element.shadow === "none" || !element.shadow) return [];
    if (element.shadow === "sm") {
        return [{ x: 0, y: 2, blur: 6, spread: 0, color: "rgba(0, 0, 0, 0.25)" }];
    }
    if (element.shadow === "md") {
        return [{ x: 0, y: 6, blur: 16, spread: 0, color: "rgba(0, 0, 0, 0.35)" }];
    }
    if (element.shadow === "lg") {
        return [{ x: 0, y: 12, blur: 28, spread: 0, color: "rgba(0, 0, 0, 0.45)" }];
    }
    if (element.shadow === "xl") {
        return [{ x: 0, y: 20, blur: 48, spread: 0, color: "rgba(0, 0, 0, 0.55)" }];
    }
    if (element.shadow === "neon") {
        const glow = element.borderColor || element.accentColor || "#3b82f6";
        return [
            { x: 0, y: 0, blur: 16, spread: 0, color: `${glow}aa` },
            { x: 0, y: 0, blur: 32, spread: 0, color: `${glow}55` },
        ];
    }
    if (element.shadow === "3d-offset") {
        return [{ x: 4, y: 4, blur: 0, spread: 0, color: "rgba(0, 0, 0, 0.85)" }];
    }
    if (element.shadow === "layered-steps") {
        return [0.9, 0.75, 0.6, 0.45, 0.3, 0.2, 0.1].map((opacity, index) => ({
            x: (index + 1) * 2,
            y: (index + 1) * 2,
            blur: 0,
            spread: 0,
            color: `rgba(255, 255, 255, ${opacity})`,
        }));
    }
    if (element.shadow === "custom") {
        return [{
            x: element.shadowOffsetX ?? 0,
            y: element.shadowOffsetY ?? 4,
            blur: element.shadowBlur ?? 12,
            spread: element.shadowSpread ?? 0,
            color: element.shadowColor ?? "rgba(0,0,0,0.35)",
        }];
    }
    return [];
}

export function getElementShadow(element: ShadowStyleElement): string {
    const layers = getElementShadowLayers(element);
    if (layers.length === 0) return "none";
    return layers
        .map(({ x, y, blur, spread, color }) => `${x}px ${y}px ${blur}px ${spread}px ${color}`)
        .join(", ");
}

export function getElementDropShadow(element: ShadowStyleElement): string {
    const layers = getElementShadowLayers(element);
    if (layers.length === 0) return "none";
    return layers
        .map(({ x, y, blur, color }) => `drop-shadow(${x}px ${y}px ${blur}px ${color})`)
        .join(" ");
}

export function getElementTextShadow(element: ShadowStyleElement): string {
    if (element.shadow === "custom") {
        const offsetX = element.shadowOffsetX ?? 0;
        const offsetY = element.shadowOffsetY ?? 4;
        const blur = element.shadowBlur ?? 12;
        const spread = element.shadowSpread ?? 0;
        const color = element.shadowColor ?? "rgba(0,0,0,0.35)";
        const baseShadow = `${offsetX}px ${offsetY}px ${blur}px ${color}`;

        if (spread <= 0) return baseShadow;

        const spreadShadows = [];
        for (let index = 0; index < 16; index += 1) {
            const angle = (index * Math.PI * 2) / 16;
            const x = Math.round(Math.cos(angle) * spread * 10) / 10;
            const y = Math.round(Math.sin(angle) * spread * 10) / 10;
            spreadShadows.push(
                `${offsetX + x}px ${offsetY + y}px ${Math.max(0, blur - spread)}px ${color}`
            );
        }
        return [baseShadow, ...spreadShadows].join(", ");
    }

    const layers = getElementShadowLayers(element);
    if (layers.length === 0) return "none";
    return layers
        .map(({ x, y, blur, color }) => `${x}px ${y}px ${blur}px ${color}`)
        .join(", ");
}

// ── 2. REDIRECT HANDLER ─────────────────────────────────────────────────────
export function handleImageRedirect(link?: string) {
    if (!link) return;
    let url = link.trim();
    if (!url) return;
    if (!url.startsWith("http://") && !url.startsWith("https://")) {
        url = "https://" + url;
    }
    window.open(url, "_blank", "noopener,noreferrer");
}
