"use client";

import React from "react";
import type { ButtonShadowPreset } from "../../../types/button";

type ShadowElement = {
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
};

type ImageShadowSectionProps<TElement extends ShadowElement> = {
    element: TElement;
    updateElement: (updates: Partial<TElement>) => void;
    appearance?: "default" | "neutral";
    isFloating?: boolean;
    title?: string;
};

const SHADOW_PRESETS: { label: string; value: ButtonShadowPreset }[] = [
    { label: "None", value: "none" },
    { label: "Subtle", value: "sm" },
    { label: "Medium", value: "md" },
    { label: "Large", value: "lg" },
    { label: "Deep", value: "xl" },
    { label: "Neon", value: "neon" },
    { label: "3D Offset", value: "3d-offset" },
    { label: "Steps", value: "layered-steps" },
    { label: "Custom", value: "custom" },
];

export default function ImageShadowSection<TElement extends ShadowElement>({
    element,
    updateElement,
    appearance = "default",
    isFloating = false,
    title,
}: ImageShadowSectionProps<TElement>) {
    const isCustom = element.shadow === "custom";
    const isNeutralAppearance = appearance === "neutral";
    const rangeAccentClass = isNeutralAppearance
        ? "accent-neutral-500"
        : "accent-blue-500";
    const detailLabelClass = isFloating
        ? "text-white"
        : isNeutralAppearance
            ? "text-gray-400"
            : "text-gray-300";

    const getValidHexColor = (colorStr?: string, defaultHex = "rgba(0, 0, 0, 0.35)") => {
        if (!colorStr || colorStr === "transparent") return defaultHex;
        if (colorStr.startsWith("#")) {
            if (colorStr.length >= 7) return colorStr.slice(0, 7);
            return colorStr;
        }
        return defaultHex;
    };

    return (
        <div
            className={
                isNeutralAppearance
                    ? "w-full min-w-0 max-w-full space-y-3"
                    : "w-full min-w-0 max-w-full space-y-3 overflow-hidden rounded-lg border border-gray-800 bg-gray-900/50 p-3"
            }
        >
            {isNeutralAppearance && (
                <h3 className="text-sm font-medium text-gray-200">
                    {title ?? "Shadow Effects"}
                </h3>
            )}
            <div
                className={
                    isNeutralAppearance
                        ? `space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`
                        : "space-y-3"
                }
            >
                {!isNeutralAppearance && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Shadow Effects
                    </span>
                )}

                {/* Presets Grid */}
                <div className="grid grid-cols-3 gap-1.5">
                    {SHADOW_PRESETS.map((preset) => {
                        const isSelected = element.shadow === preset.value;
                        return (
                            <button
                                key={preset.value}
                                type="button"
                                onClick={() => updateElement({ shadow: preset.value } as Partial<TElement>)}
                                className={`px-2 py-1.5 text-center text-xs transition ${
                                    isNeutralAppearance
                                        ? isSelected
                                            ? "bg-neutral-600 text-white font-semibold"
                                            : "bg-neutral-800 text-gray-400 hover:bg-neutral-700 hover:text-white"
                                        : `border ${
                                              isSelected
                                                  ? "border-blue-500 bg-blue-600/30 text-blue-300 font-semibold"
                                                  : "border-gray-800 bg-gray-900 text-gray-400 hover:border-gray-700 hover:text-white"
                                          }`
                                }`}
                            >
                                {preset.label}
                            </button>
                        );
                    })}
                </div>

                {/* Custom Shadow Sliders */}
                {isCustom && (
                    <div className="space-y-2.5 pt-2 border-t border-gray-800/80">
                        {/* Shadow Color */}
                        <div className="flex items-center justify-between">
                            <span className={`text-xs ${detailLabelClass}`}>Shadow Color</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={getValidHexColor(element.shadowColor, "#000000")}
                                    onChange={(e) =>
                                        updateElement({ shadowColor: e.target.value } as Partial<TElement>)
                                    }
                                    className="h-7 w-9 cursor-pointer rounded border border-gray-700 bg-gray-900"
                                />
                                <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"} truncate max-w-[70px]`}>
                                    {element.shadowColor}
                                </span>
                            </div>
                        </div>

                        {/* Shadow Blur */}
                        <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                                <span className={detailLabelClass}>Blur</span>
                                <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.shadowBlur ?? 12}px
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={50}
                                step={1}
                                value={element.shadowBlur ?? 12}
                                onChange={(e) => {
                                    updateElement({
                                        shadowBlur: Number(e.target.value),
                                    } as Partial<TElement>);
                                }
                                }
                                className={`w-full cursor-pointer ${rangeAccentClass}`}
                            />
                        </div>

                        {/* Offset X */}
                        <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                                <span className={detailLabelClass}>Offset X</span>
                                <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.shadowOffsetX ?? 0}px
                                </span>
                            </div>
                            <input
                                type="range"
                                min={-30}
                                max={30}
                                step={1}
                                value={element.shadowOffsetX ?? 0}
                                onChange={(e) => {
                                    updateElement({
                                        shadowOffsetX: Number(e.target.value),
                                    } as Partial<TElement>);
                                }
                                }
                                className={`w-full cursor-pointer ${rangeAccentClass}`}
                            />
                        </div>

                        {/* Offset Y */}
                        <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                                <span className={detailLabelClass}>Offset Y</span>
                                <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.shadowOffsetY ?? 4}px
                                </span>
                            </div>
                            <input
                                type="range"
                                min={-30}
                                max={30}
                                step={1}
                                value={element.shadowOffsetY ?? 4}
                                onChange={(e) => {
                                    updateElement({
                                        shadowOffsetY: Number(e.target.value),
                                    } as Partial<TElement>);
                                }
                                }
                                className={`w-full cursor-pointer ${rangeAccentClass}`}
                            />
                        </div>

                        {/* Spread */}
                        <div className="space-y-1">
                            <div className="flex items-center justify-between text-xs">
                                <span className={detailLabelClass}>Spread</span>
                                <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.shadowSpread ?? 0}px
                                </span>
                            </div>
                            <input
                                type="range"
                                min={-20}
                                max={30}
                                step={1}
                                value={element.shadowSpread ?? 0}
                                onChange={(e) => {
                                    updateElement({
                                        shadowSpread: Number(e.target.value),
                                    } as Partial<TElement>);
                                }
                                }
                                className={`w-full cursor-pointer ${rangeAccentClass}`}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
