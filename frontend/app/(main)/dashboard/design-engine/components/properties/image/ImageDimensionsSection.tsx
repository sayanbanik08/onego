"use client";

import React from "react";
import type { ImageDimensionUnit } from "../../../types/image";

type DimensionsElement = {
    width: number;
    widthUnit: ImageDimensionUnit;
    height: number;
    heightUnit: ImageDimensionUnit;
    iconSize?: number;
};

type ImageDimensionsSectionProps<TElement extends DimensionsElement> = {
    element: TElement;
    updateElement: (updates: Partial<TElement>) => void;
    defaultWidth?: number;
    defaultHeight?: number;
    appearance?: "default" | "neutral";
    isFloating?: boolean;
    hideDividers?: boolean;
    showIconSize?: boolean;
};

export default function ImageDimensionsSection<TElement extends DimensionsElement>({
    element,
    updateElement,
    defaultWidth = 140,
    defaultHeight = 140,
    appearance = "default",
    isFloating = false,
    hideDividers = false,
    showIconSize = false,
}: ImageDimensionsSectionProps<TElement>) {
    const widthUnit: ImageDimensionUnit = element.widthUnit || "px";
    const heightUnit: ImageDimensionUnit = element.heightUnit || "px";
    const width = element.width ?? defaultWidth;
    const height = element.height ?? defaultHeight;

    const isWidthPx = widthUnit === "px";
    const isHeightPx = heightUnit === "px";

    const widthMin = isWidthPx ? 20 : 10;
    const widthMax = isWidthPx ? 500 : 100;

    const heightMin = isHeightPx ? 20 : 10;
    const heightMax = isHeightPx ? 500 : 100;
    const isNeutralAppearance = appearance === "neutral";
    const numberInputBorderClass = isNeutralAppearance
        ? "border-neutral-500 hover:border-white focus:border-white"
        : "border-gray-700 focus:border-blue-500";
    const unitToggleClass = isNeutralAppearance
        ? "border-neutral-500 bg-neutral-950 hover:border-white"
        : "border-gray-800 bg-gray-950";
    const selectedUnitClass = isNeutralAppearance
        ? "bg-neutral-600 text-white font-medium"
        : "bg-blue-600 text-white font-medium";
    const unselectedUnitClass = isNeutralAppearance
        ? "text-gray-400 hover:bg-neutral-700 hover:text-white"
        : "text-gray-400 hover:text-white";
    const rangeAccentClass = isNeutralAppearance
        ? "accent-neutral-500"
        : "accent-blue-500";

    return (
        <div
            className={
                isNeutralAppearance
                    ? "w-full min-w-0 max-w-full space-y-3"
                    : "w-full min-w-0 max-w-full space-y-3.5 overflow-hidden rounded-lg border border-gray-800 bg-gray-900/50 p-3"
            }
        >
            {isNeutralAppearance && (
                <h3 className="text-sm font-medium text-gray-200">
                    Frame Dimensions
                </h3>
            )}
            <div
                className={
                    isNeutralAppearance
                        ? `space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`
                        : "space-y-3.5"
                }
            >
                {!isNeutralAppearance && (
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Frame Dimensions
                    </span>
                )}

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
                                value={width}
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    if (!isNaN(val)) {
                                        updateElement({ width: Math.max(1, val) } as Partial<TElement>);
                                    }
                                }}
                                className={`w-14 border bg-gray-950 px-1.5 py-0.5 text-right font-mono text-xs text-white focus:outline-none ${numberInputBorderClass}`}
                            />

                            {/* Unit Toggle (PX / %) */}
                            <div className={`flex border p-0.5 ${unitToggleClass}`}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (widthUnit !== "px") {
                                            updateElement({
                                                widthUnit: "px",
                                                width: Math.min(500, Math.max(20, Math.round((width / 100) * defaultWidth))),
                                            } as Partial<TElement>);
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        isWidthPx
                                            ? selectedUnitClass
                                            : unselectedUnitClass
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
                                            } as Partial<TElement>);
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        !isWidthPx
                                            ? selectedUnitClass
                                            : unselectedUnitClass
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
                        value={width}
                        onChange={(e) =>
                            updateElement({ width: Number(e.target.value) } as Partial<TElement>)
                        }
                        className={`w-full cursor-pointer ${rangeAccentClass}`}
                    />
                </div>

                {/* ── Height ────────────────────────────────────────────────── */}
                <div className={`space-y-2 ${hideDividers ? "" : "border-t pt-2.5"} ${
                    isFloating
                        ? "border-white/60"
                        : isNeutralAppearance
                            ? "border-neutral-700"
                            : "border-gray-800/80"
                }`}>
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Height</span>
                        <div className="flex items-center gap-2">
                            {/* Number Input */}
                            <input
                                type="number"
                                min={heightMin}
                                max={heightMax}
                                value={height}
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    if (!isNaN(val)) {
                                        updateElement({ height: Math.max(1, val) } as Partial<TElement>);
                                    }
                                }}
                                className={`w-14 border bg-gray-950 px-1.5 py-0.5 text-right font-mono text-xs text-white focus:outline-none ${numberInputBorderClass}`}
                            />

                            {/* Unit Toggle (PX / %) */}
                            <div className={`flex border p-0.5 ${unitToggleClass}`}>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (heightUnit !== "px") {
                                            updateElement({
                                                heightUnit: "px",
                                                height: Math.min(500, Math.max(20, Math.round((height / 100) * defaultHeight))),
                                            } as Partial<TElement>);
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        isHeightPx
                                            ? selectedUnitClass
                                            : unselectedUnitClass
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
                                            } as Partial<TElement>);
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        !isHeightPx
                                            ? selectedUnitClass
                                            : unselectedUnitClass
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
                        value={height}
                        onChange={(e) =>
                            updateElement({ height: Number(e.target.value) } as Partial<TElement>)
                        }
                        className={`w-full cursor-pointer ${rangeAccentClass}`}
                    />
                </div>
                {isNeutralAppearance && showIconSize && (
                    <div className={`space-y-2 ${hideDividers ? "" : `border-t pt-2.5 ${
                        isFloating
                            ? "border-white/60"
                            : "border-neutral-700"
                    }`}`}>
                        <div className="flex items-center justify-between text-xs">
                            <span className={isFloating ? "text-white" : "text-gray-400"}>
                                Icon size
                            </span>
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.iconSize ?? 35}%
                            </span>
                        </div>
                        <input
                            type="range"
                            min={10}
                            max={60}
                            step={1}
                            value={element.iconSize ?? 35}
                            onChange={(event) =>
                                updateElement({ iconSize: Number(event.target.value) } as Partial<TElement>)
                            }
                            aria-label="Icon size"
                            className={`w-full cursor-pointer ${rangeAccentClass}`}
                        />
                    </div>
                )}
            </div>
        </div>
    );
}
