"use client";

import React from "react";
import type { IconElement, IconDimensionUnit } from "../../../types/icon-types";

type IconDimensionsSectionProps = {
    element: IconElement;
    updateElement: (updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

export default function IconDimensionsSection({
    element,
    updateElement,
    isFloating = false,
}: IconDimensionsSectionProps) {
    const widthUnit: IconDimensionUnit = element.widthUnit || "px";
    const heightUnit: IconDimensionUnit = element.heightUnit || "px";

    const isWidthPx = widthUnit === "px";
    const isHeightPx = heightUnit === "px";

    const widthMin = isWidthPx ? 20 : 10;
    const widthMax = isWidthPx ? 300 : 100;

    const heightMin = isHeightPx ? 20 : 10;
    const heightMax = isHeightPx ? 300 : 100;

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Frame Dimensions</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* ── Width ─────────────────────────────────────────────────── */}
            <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Width</span>
                    <div className="flex items-center gap-2">
                        {/* Number Input */}
                        <input
                            type="number"
                            min={widthMin}
                            max={widthMax}
                            value={element.width ?? 64}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                if (!isNaN(val)) {
                                    updateElement({ width: Math.max(1, val) });
                                }
                            }}
                            className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                        />

                        {/* Unit Toggle (PX / %) */}
                        <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                            <button
                                type="button"
                                onClick={() => {
                                    if (widthUnit !== "px") {
                                        updateElement({
                                            widthUnit: "px",
                                            width: Math.min(300, Math.max(20, Math.round((element.width / 100) * 100))),
                                        });
                                    }
                                }}
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    isWidthPx
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                PX
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (widthUnit !== "%") {
                                        updateElement({
                                            widthUnit: "%",
                                            width: 100,
                                        });
                                    }
                                }}
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    !isWidthPx
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                %
                            </button>
                        </div>
                    </div>
                </div>

                {/* Slider */}
                <input
                    type="range"
                    min={widthMin}
                    max={widthMax}
                    step={1}
                    value={element.width ?? 64}
                    onChange={(e) =>
                        updateElement({ width: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>

            {/* ── Height ────────────────────────────────────────────────── */}
            <div className="space-y-2 pt-2.5">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Height</span>
                    <div className="flex items-center gap-2">
                        {/* Number Input */}
                        <input
                            type="number"
                            min={heightMin}
                            max={heightMax}
                            value={element.height ?? 64}
                            onChange={(e) => {
                                const val = Number(e.target.value);
                                if (!isNaN(val)) {
                                    updateElement({ height: Math.max(1, val) });
                                }
                            }}
                            className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                        />

                        {/* Unit Toggle (PX / %) */}
                        <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                            <button
                                type="button"
                                onClick={() => {
                                    if (heightUnit !== "px") {
                                        updateElement({
                                            heightUnit: "px",
                                            height: Math.min(300, Math.max(20, Math.round((element.height / 100) * 100))),
                                        });
                                    }
                                }}
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    isHeightPx
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                PX
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (heightUnit !== "%") {
                                        updateElement({
                                            heightUnit: "%",
                                            height: 100,
                                        });
                                    }
                                }}
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    !isHeightPx
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:text-white"
                                }`}
                            >
                                %
                            </button>
                        </div>
                    </div>
                </div>

                {/* Slider */}
                <input
                    type="range"
                    min={heightMin}
                    max={heightMax}
                    step={1}
                    value={element.height ?? 64}
                    onChange={(e) =>
                        updateElement({ height: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
                </div>
                </div>
        </section>
    );
}
