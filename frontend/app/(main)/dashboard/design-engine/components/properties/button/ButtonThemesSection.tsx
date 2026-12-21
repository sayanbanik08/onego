"use client";

import React from "react";
import type { ButtonElement, ButtonTheme } from "../../../types/button";

export const THEME_DEFAULT_STYLES: Record<
    string,
    { bgColor: string; textColor: string; borderColor: string }
> = {
    "button-1": {
        bgColor: "transparent",
        textColor: "#2c3e50",
        borderColor: "#3b82f6",
    },
    "button-3": {
        bgColor: "#000000",
        textColor: "#ffffff",
        borderColor: "#ffffff",
    },
    "button-4": {
        bgColor: "#252525",
        textColor: "#fafafa",
        borderColor: "#fafafa",
    },
    "button-5": {
        bgColor: "#ffffff",
        textColor: "#000000",
        borderColor: "#000000",
    },
    "button-6": {
        bgColor: "#3653f8",
        textColor: "#ffffff",
        borderColor: "#3653f8",
    },
    "button-7": {
        bgColor: "#975fff",
        textColor: "#ffffff",
        borderColor: "#975fff",
    },
    "button-8": {
        bgColor: "#212121",
        textColor: "#fefefe",
        borderColor: "#fefefe",
    },
    custom: {
        bgColor: "#3b82f6",
        textColor: "#ffffff",
        borderColor: "#3b82f6",
    },
};

export const BUTTON_THEME_OPTIONS: {
    value: ButtonTheme;
    aliases: string[];
    label: string;
    badge: string;
}[] = [
    {
        value: "button-1",
        aliases: ["button-1", "gamepad-3d"],
        label: "Controller",
        badge: "1",
    },
    {
        value: "button-3",
        aliases: ["button-3", "skew-slide"],
        label: "Skew Slide",
        badge: "2",
    },
    {
        value: "button-4",
        aliases: ["button-4", "neo-brutalist"],
        label: "Neo Brutal",
        badge: "3",
    },
    {
        value: "button-5",
        aliases: ["button-5", "stacked-3d"],
        label: "Layered 3D",
        badge: "4",
    },
    {
        value: "button-6",
        aliases: ["button-6", "letter-slide"],
        label: "Kinetic",
        badge: "5",
    },
    {
        value: "button-7",
        aliases: ["button-7", "jelly-pill"],
        label: "Jelly Pill",
        badge: "6",
    },
    {
        value: "button-8",
        aliases: ["button-8", "cyber-cut"],
        label: "Cyber Cut",
        badge: "7",
    },
    {
        value: "custom",
        aliases: ["custom"],
        label: "Custom",
        badge: "8",
    },
];

type ButtonThemesSectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonThemesSection({
    element,
    updateElement,
    isFloating = false,
}: ButtonThemesSectionProps) {
    const handleSelectTheme = (themeValue: ButtonTheme) => {
        const defaultStyles = THEME_DEFAULT_STYLES[themeValue] || {};
        updateElement({
            theme: themeValue,
            ...defaultStyles,
        });
    };

    return (
        <section className="space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Button Preset Themes</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            <div className="grid grid-cols-2 gap-2">
                {BUTTON_THEME_OPTIONS.map((theme) => {
                    const isSelected = theme.aliases.includes(element.theme);

                    return (
                        <button
                            key={theme.value}
                            type="button"
                            title={theme.label}
                            onClick={() => handleSelectTheme(theme.value)}
                            className={`flex items-center gap-2 border px-2.5 py-2 text-left transition hover:border-transparent active:border-transparent ${
                                isSelected
                                    ? "border-transparent bg-neutral-700 text-white"
                                    : "border-neutral-700 bg-neutral-950 text-gray-300 hover:bg-neutral-800"
                            }`}
                        >
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-neutral-600 bg-neutral-900 text-[10px] font-mono text-gray-300">
                                {theme.badge}
                            </span>
                            <span className="truncate text-xs font-medium">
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
