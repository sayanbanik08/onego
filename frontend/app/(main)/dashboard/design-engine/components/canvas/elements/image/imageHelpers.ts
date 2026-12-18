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

export function getElementShadow(element: ShadowStyleElement): string {
    if (element.shadow === "none") return "none";
    if (element.shadow === "sm") return "0 2px 6px rgba(0, 0, 0, 0.25)";
    if (element.shadow === "md") return "0 6px 16px rgba(0, 0, 0, 0.35)";
    if (element.shadow === "lg") return "0 12px 28px rgba(0, 0, 0, 0.45)";
    if (element.shadow === "xl") return "0 20px 48px rgba(0, 0, 0, 0.55)";
    if (element.shadow === "neon") {
        const glow = element.borderColor || element.accentColor || "#3b82f6";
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

    const boxShadow = getElementShadow(element);
    return boxShadow === "none" ? "none" : boxShadow;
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
