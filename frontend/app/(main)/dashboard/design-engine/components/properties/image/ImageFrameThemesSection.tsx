"use client";

import React from "react";
import type { ImageElement, ImageFrameTheme } from "../../../types/image";

type ImageFrameThemesSectionProps = {
    element: ImageElement;
    updateElement: (updates: Partial<ImageElement>) => void;
    isFloating?: boolean;
};

const FRAME_THEMES: {
    id: ImageFrameTheme;
    label: string;
    defaultBg: string;
    defaultBorder: string;
    defaultBorderWidth: number;
    previewBadgeClass: string;
}[] = [
    {
        id: "minimal-clean",
        label: "Minimal Clean",
        defaultBg: "#18181b",
        defaultBorder: "#27272a",
        defaultBorderWidth: 1,
        previewBadgeClass: "bg-zinc-800 text-white border border-zinc-700",
    },
    {
        id: "polaroid",
        label: "Polaroid",
        defaultBg: "#ffffff",
        defaultBorder: "#e4e4e7",
        defaultBorderWidth: 1,
        previewBadgeClass: "bg-white text-zinc-800 border border-zinc-300 shadow-sm",
    },
    {
        id: "film-strip",
        label: "Film Strip",
        defaultBg: "#09090b",
        defaultBorder: "#27272a",
        defaultBorderWidth: 2,
        previewBadgeClass: "bg-black text-white border border-zinc-700",
    },
    {
        id: "neon-border",
        label: "Neon Cyber",
        defaultBg: "#050510",
        defaultBorder: "#06b6d4",
        defaultBorderWidth: 2,
        previewBadgeClass: "bg-black text-cyan-400 border border-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]",
    },
    {
        id: "gradient-glow",
        label: "Gradient Glow",
        defaultBg: "#18181b",
        defaultBorder: "#a855f7",
        defaultBorderWidth: 2,
        previewBadgeClass: "bg-gradient-to-tr from-purple-500 to-pink-500 text-white",
    },
    {
        id: "glassmorphic",
        label: "Glassmorphic",
        defaultBg: "#ffffff",
        defaultBorder: "rgba(255, 255, 255, 0.3)",
        defaultBorderWidth: 1,
        previewBadgeClass: "bg-white/10 text-white border border-white/30 backdrop-blur-sm",
    },
    {
        id: "shadow-lift",
        label: "Shadow Lift",
        defaultBg: "#18181b",
        defaultBorder: "#3f3f46",
        defaultBorderWidth: 1,
        previewBadgeClass: "bg-zinc-800 text-white shadow-lg border border-zinc-600",
    },
    {
        id: "double-border",
        label: "Double Ring",
        defaultBg: "#18181b",
        defaultBorder: "#eab308",
        defaultBorderWidth: 2,
        previewBadgeClass: "bg-zinc-900 text-amber-400 border-2 border-amber-400 ring-1 ring-amber-300",
    },
    {
        id: "rustic-wood",
        label: "Rustic Wood",
        defaultBg: "#c49258",
        defaultBorder: "#8c5828",
        defaultBorderWidth: 0,
        previewBadgeClass: "bg-amber-700 text-amber-100 border border-amber-600 shadow-sm",
    },
];

export default function ImageFrameThemesSection({
    element,
    updateElement,
    isFloating = false,
}: ImageFrameThemesSectionProps) {
    const handleSelectTheme = (themeDef: (typeof FRAME_THEMES)[0]) => {
        updateElement({
            theme: themeDef.id,
            frameColor: themeDef.defaultBg,
            borderColor: themeDef.defaultBorder,
            borderWidth: themeDef.defaultBorderWidth,
        });
    };

    return (
        <section className="w-full min-w-0 max-w-full space-y-3 overflow-hidden">
            <h3 className="text-sm font-medium text-gray-200">Frame Themes</h3>
            <div className={`space-y-2.5 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            <div className="grid grid-cols-3 gap-1.5">
                {FRAME_THEMES.map((theme) => {
                    const isSelected = element.theme === theme.id;
                    return (
                        <button
                            key={theme.id}
                            type="button"
                            onClick={() => handleSelectTheme(theme)}
                            title={theme.label}
                            className={`flex min-w-0 items-center justify-center gap-1 px-2 py-1.5 text-xs transition ${
                                isSelected
                                    ? "bg-neutral-600 font-semibold text-white"
                                    : "bg-neutral-800 text-gray-400 hover:bg-neutral-700 hover:text-white"
                            }`}
                        >
                            <span
                                className={`h-4 w-4 shrink-0 rounded-full flex items-center justify-center text-[9px] ${theme.previewBadgeClass}`}
                            >
                                🖼
                            </span>
                            <span className="min-w-0 truncate text-center">
                                {theme.label}
                            </span>
                        </button>
                    );
                })}
            </div>
            </div>
        </section>
    );
}
