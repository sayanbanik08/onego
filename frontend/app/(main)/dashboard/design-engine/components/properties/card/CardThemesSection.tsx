"use client";

import React from "react";
import type { CardElement, CardStyle } from "../../../types/card";

export const CARD_DESIGNS: { value: CardStyle; label: string; emoji: string }[] = [
    { value: "neon-glow", label: "Neon Glow", emoji: "⚡" },
    { value: "corner-fold", label: "Corner Fold", emoji: "📐" },
    { value: "neumorphic", label: "Neumorphic", emoji: "🟤" },
    { value: "social-marquee", label: "Social Marquee", emoji: "🌐" },
];

export function CardThemesSection({
    element: el,
    updateElement,
    isFloating = false,
}: {
    element: CardElement;
    updateElement: (updates: Partial<CardElement>) => void;
    isFloating?: boolean;
}) {
    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Card Themes</h3>
            <div className={`w-full min-w-0 max-w-full border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="grid grid-cols-2 gap-1.5">
                    {CARD_DESIGNS.map((d) => {
                        const isSelected = el.design === d.value;
                        return (
                            <button
                                key={d.value}
                                type="button"
                                onClick={() => updateElement({ design: d.value })}
                                className={`flex min-w-0 items-center gap-2 border px-2.5 py-2 text-left transition ${
                                    isSelected
                                        ? "border-neutral-400 bg-neutral-700 text-white"
                                        : "border-neutral-700 bg-neutral-950 text-gray-300 hover:border-neutral-400 hover:bg-neutral-800"
                                }`}
                            >
                                <span className="text-base">{d.emoji}</span>
                                <span className="truncate text-xs font-medium">
                                    {d.label}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
