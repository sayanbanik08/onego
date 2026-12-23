"use client";

import React from "react";
import { LayoutGrid, Plus, Minus } from "lucide-react";
import type { GridElement, GridLayoutPreset } from "../../../types/grid";

type GridLayoutSectionProps = {
    element: GridElement;
    updateElement: (updates: Partial<GridElement>) => void;
    isFloating?: boolean;
};

const GRID_PRESETS: {
    id: GridLayoutPreset;
    label: string;
    description: string;
    defaultCols: number;
    defaultRows: number;
    defaultGap: number;
    defaultCount: number;
    previewBadge: string;
}[] = [
    {
        id: "pinterest-masonry",
        label: "Pinterest Masonry",
        description: "Staggered waterfall columns with dynamic card heights",
        defaultCols: 3,
        defaultRows: 3,
        defaultGap: 14,
        defaultCount: 6,
        previewBadge: "📌",
    },
    {
        id: "bento-modern",
        label: "Bento Box",
        description: "Modern Apple/Vercel asymmetric feature grid",
        defaultCols: 4,
        defaultRows: 3,
        defaultGap: 12,
        defaultCount: 6,
        previewBadge: "🍱",
    },
    {
        id: "featured-split",
        label: "Split Hero",
        description: "Tall featured vertical hero on left with 2x2 cards",
        defaultCols: 3,
        defaultRows: 2,
        defaultGap: 12,
        defaultCount: 5,
        previewBadge: "🪟",
    },
    {
        id: "editorial-magazine",
        label: "Editorial Magazine",
        description: "Full-width header banner with 3 cards below",
        defaultCols: 3,
        defaultRows: 2,
        defaultGap: 14,
        defaultCount: 4,
        previewBadge: "📰",
    },
    {
        id: "classic-uniform",
        label: "Classic Uniform",
        description: "Balanced symmetrical rows and columns",
        defaultCols: 3,
        defaultRows: 3,
        defaultGap: 12,
        defaultCount: 9,
        previewBadge: "▦",
    },
    {
        id: "custom",
        label: "Custom Grid",
        description: "Set rows and columns; cells fill the grid automatically",
        defaultCols: 3,
        defaultRows: 2,
        defaultGap: 12,
        defaultCount: 6,
        previewBadge: "⚙️",
    },
];

export default function GridLayoutSection({
    element,
    updateElement,
    isFloating = false,
}: GridLayoutSectionProps) {
    const handleSelectPreset = (preset: (typeof GRID_PRESETS)[0]) => {
        updateElement({
            layoutPreset: preset.id,
            columns: preset.defaultCols,
            rows: preset.defaultRows,
            gap: preset.defaultGap,
            cellCount: preset.id === "bento-modern" ||
                preset.id === "featured-split" ||
                preset.id === "editorial-magazine"
                ? preset.defaultCols * preset.defaultRows
                : preset.defaultCount,
        });
    };

    const updateGridDimension = (
        dimension: "columns" | "rows",
        value: number
    ) => {
        const nextColumns =
            dimension === "columns" ? value : element.columns ?? 3;
        const nextRows =
            dimension === "rows" ? value : element.rows ?? 3;
        const updates: Partial<GridElement> = { [dimension]: value };

        if (element.layoutPreset !== "pinterest-masonry") {
            updates.cellCount = nextColumns * nextRows;
        }
        if (
            element.layoutPreset !== "custom" &&
            element.layoutPreset !== "pinterest-masonry" &&
            element.layoutPreset !== "bento-modern" &&
            element.layoutPreset !== "featured-split" &&
            element.layoutPreset !== "editorial-magazine" &&
            element.layoutPreset !== "classic-uniform"
        ) {
            updates.layoutPreset = "custom";
        }

        updateElement(updates);
    };

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            {/* Header */}
            <h3 className="text-sm font-medium text-gray-200">
                Grid Layout & Presets
            </h3>
            <div className={`w-full min-w-0 max-w-full space-y-3.5 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                        <LayoutGrid
                            size={14}
                            className={`shrink-0 ${isFloating ? "text-white" : "text-gray-400"}`}
                        />
                        <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Selected preset
                        </span>
                    </div>
                    <span className={`truncate text-xs capitalize ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {element.layoutPreset.replace("-", " ")}
                    </span>
                </div>

                {/* Presets Grid */}
                <div className="grid grid-cols-2 gap-1.5">
                    {GRID_PRESETS.map((preset) => {
                        const isSelected = element.layoutPreset === preset.id;
                        return (
                            <button
                                key={preset.id}
                                type="button"
                                onClick={() => handleSelectPreset(preset)}
                                className={`flex min-w-0 items-center justify-between border p-2 text-left transition ${
                                    isSelected
                                        ? "border-neutral-400 bg-neutral-700 text-white"
                                        : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-neutral-400 hover:text-white"
                                }`}
                            >
                                <span className="mr-1 truncate text-xs font-medium text-white">
                                    {preset.label}
                                </span>
                                <span className="shrink-0 text-xs">
                                    {preset.previewBadge}
                                </span>
                            </button>
                        );
                    })}
                </div>

            {/* Grid Columns, Rows & Count Controls */}
                <div className="space-y-3">
                {/* Columns */}
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Columns</div>
                    <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Number of vertical columns</div>
                        <div className="flex items-center border border-neutral-500 bg-neutral-950 p-0.5">
                        <button
                            type="button"
                            onClick={() => {
                                const nextCols = Math.max(1, (element.columns ?? 3) - 1);
                                updateGridDimension("columns", nextCols);
                            }}
                            className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                            title="Decrease columns"
                        >
                            <Minus size={13} />
                        </button>
                        <input
                            type="number"
                            min={1}
                            value={element.columns ?? 3}
                            onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                updateGridDimension(
                                    "columns",
                                    isNaN(val) ? 1 : Math.max(1, val)
                                );
                            }}
                            className="w-14 bg-transparent text-center font-mono text-xs text-white focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <button
                            type="button"
                            onClick={() => {
                                const nextCols = (element.columns ?? 3) + 1;
                                updateGridDimension("columns", nextCols);
                            }}
                            className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                            title="Increase columns"
                        >
                            <Plus size={13} />
                        </button>
                        </div>
                    </div>
                </div>

                {/* Rows (applicable to non-pinterest layouts) */}
                {element.layoutPreset !== "pinterest-masonry" && (
                    <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-200">Rows</div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <div className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Number of horizontal rows</div>
                            <div className="flex items-center border border-neutral-500 bg-neutral-950 p-0.5">
                            <button
                                type="button"
                                onClick={() => {
                                    const nextRows = Math.max(1, (element.rows ?? 3) - 1);
                                    updateGridDimension("rows", nextRows);
                                }}
                                className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                                title="Decrease rows"
                            >
                                <Minus size={13} />
                            </button>
                            <input
                                type="number"
                                min={1}
                                value={element.rows ?? 3}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateGridDimension(
                                        "rows",
                                        isNaN(val) ? 1 : Math.max(1, val)
                                    );
                                }}
                                className="w-14 bg-transparent text-center font-mono text-xs text-white focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    const nextRows = (element.rows ?? 3) + 1;
                                    updateGridDimension("rows", nextRows);
                                }}
                                className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                                title="Increase rows"
                            >
                                <Plus size={13} />
                            </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Number of Skeleton Pins */}
                {element.layoutPreset === "pinterest-masonry" && (
                    <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-200">
                            Total Pins
                        </div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <div className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Pins in waterfall layout
                            </div>
                            <div className="flex items-center border border-neutral-500 bg-neutral-950 p-0.5">
                            <button
                                type="button"
                                onClick={() => {
                                    const nextCount = Math.max(1, (element.cellCount ?? 6) - 1);
                                    updateElement({ cellCount: nextCount });
                                }}
                                className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                                title="Decrease total count"
                            >
                                <Minus size={13} />
                            </button>
                            <input
                                type="number"
                                min={1}
                                value={element.cellCount ?? 6}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateElement({
                                        cellCount: isNaN(val) ? 1 : Math.max(1, val),
                                    });
                                }}
                                className="w-14 bg-transparent text-center font-mono text-xs text-white focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    const nextCount = (element.cellCount ?? 6) + 1;
                                    updateElement({ cellCount: nextCount });
                                }}
                                className="flex h-7 w-7 items-center justify-center text-gray-400 transition hover:bg-neutral-800 hover:text-white active:scale-95"
                                title="Increase total count"
                            >
                                <Plus size={13} />
                            </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Gap Slider */}
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Grid Gap</div>
                    <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-center justify-between gap-2">
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Space between grid cells</span>
                            <div className="flex items-center gap-1">
                            <input
                                type="number"
                                min={0}
                                value={element.gap ?? 14}
                                onChange={(e) => {
                                    const val = parseInt(e.target.value, 10);
                                    updateElement({ gap: isNaN(val) ? 0 : Math.max(0, val) });
                                }}
                                className="w-12 border border-neutral-500 bg-neutral-950 px-1 py-0.5 text-center font-mono text-xs text-white focus:border-neutral-300 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            />
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                px
                            </span>
                            </div>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={60}
                            step={1}
                            value={element.gap ?? 14}
                            onChange={(e) =>
                                updateElement({ gap: Number(e.target.value) })
                            }
                            className="mt-2 w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
                </div>
            </div>
        </section>
    );
}
