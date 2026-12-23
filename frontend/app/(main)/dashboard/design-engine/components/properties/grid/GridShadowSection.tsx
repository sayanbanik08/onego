"use client";

import React from "react";
import type { GridElement } from "../../../types/grid";
import type { ButtonShadowPreset } from "../../../types/button";

type GridShadowSectionProps = {
    element: GridElement;
    updateElement: (updates: Partial<GridElement>) => void;
    isFloating?: boolean;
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

export default function GridShadowSection({
    element,
    updateElement,
    isFloating = false,
}: GridShadowSectionProps) {
    const isCustom = element.shadow === "custom";

    const getValidHexColor = (colorStr?: string, defaultHex = "rgba(0, 0, 0, 0.35)") => {
        if (!colorStr || colorStr === "transparent") return defaultHex;
        if (colorStr.startsWith("#")) {
            if (colorStr.length >= 7) return colorStr.slice(0, 7);
            return colorStr;
        }
        return defaultHex;
    };

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Shadow Effects</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* Presets Grid */}
            <div className="grid grid-cols-3 gap-1.5">
                {SHADOW_PRESETS.map((preset) => {
                    const isSelected = element.shadow === preset.value;
                    return (
                        <button
                            key={preset.value}
                            type="button"
                            onClick={() => updateElement({ shadow: preset.value })}
                            className={`border px-2 py-1.5 text-center text-xs transition ${
                                isSelected
                                    ? "border-neutral-400 bg-neutral-700 text-white font-semibold"
                                    : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-neutral-400 hover:text-white"
                            }`}
                        >
                            {preset.label}
                        </button>
                    );
                })}
            </div>

            {/* Custom Shadow Sliders */}
            {isCustom && (
                <div className={`space-y-3 border-t pt-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    {/* Shadow Color */}
                    <div className="flex items-center justify-between">
                        <span className={isFloating ? "text-xs text-white" : "text-xs text-gray-400"}>Shadow Color</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={getValidHexColor(element.shadowColor, "#000000")}
                                onChange={(e) =>
                                    updateElement({ shadowColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`max-w-[70px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.shadowColor}
                            </span>
                        </div>
                    </div>

                    {/* Shadow Blur */}
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={isFloating ? "text-white" : "text-gray-400"}>Blur</span>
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
                            onChange={(e) =>
                                updateElement({
                                    shadowBlur: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    {/* Offset X */}
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={isFloating ? "text-white" : "text-gray-400"}>Offset X</span>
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
                            onChange={(e) =>
                                updateElement({
                                    shadowOffsetX: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    {/* Offset Y */}
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={isFloating ? "text-white" : "text-gray-400"}>Offset Y</span>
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
                            onChange={(e) =>
                                updateElement({
                                    shadowOffsetY: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    {/* Spread */}
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={isFloating ? "text-white" : "text-gray-400"}>Spread</span>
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
                            onChange={(e) =>
                                updateElement({
                                    shadowSpread: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            )}
            </div>
        </section>
    );
}
