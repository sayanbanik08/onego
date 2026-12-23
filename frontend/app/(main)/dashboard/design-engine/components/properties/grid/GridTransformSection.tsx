"use client";

import React from "react";
import type { GridElement } from "../../../types/grid";

type GridTransformSectionProps = {
    element: GridElement;
    updateElement: (updates: Partial<GridElement>) => void;
    isFloating?: boolean;
};

export default function GridTransformSection({
    element,
    updateElement,
    isFloating = false,
}: GridTransformSectionProps) {
    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Transform & Scale</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* ── 1. Overall Scale (Size) ─────────────────────────────────── */}
            <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Overall Scale (Size)</span>
                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {element.size ?? 100}%
                    </span>
                </div>
                <input
                    type="range"
                    min={10}
                    max={250}
                    step={1}
                    value={element.size ?? 100}
                    onChange={(e) =>
                        updateElement({ size: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>

            {/* ── 2. Rotation ─────────────────────────────────────────────── */}
            <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Rotation</span>
                    <div className={`flex items-center gap-1.5 font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                        <span>{element.rotation ?? 0}°</span>
                        {element.rotation !== 0 && (
                            <button
                                type="button"
                                onClick={() => updateElement({ rotation: 0 })}
                                className="text-[10px] text-gray-400 hover:text-white hover:underline"
                            >
                                Reset
                            </button>
                        )}
                    </div>
                </div>
                <input
                    type="range"
                    min={-180}
                    max={180}
                    step={1}
                    value={element.rotation ?? 0}
                    onChange={(e) =>
                        updateElement({ rotation: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>

            {/* ── 3. Opacity ──────────────────────────────────────────────── */}
            <div className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Opacity</span>
                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {Math.round((element.opacity ?? 1) * 100)}%
                    </span>
                </div>
                <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={element.opacity ?? 1}
                    onChange={(e) =>
                        updateElement({ opacity: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>
            </div>
        </section>
    );
}
