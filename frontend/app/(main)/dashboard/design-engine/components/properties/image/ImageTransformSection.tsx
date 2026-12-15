"use client";

import React from "react";

type TransformElement = {
    size: number;
    rotation: number;
    opacity: number;
};

type ImageTransformSectionProps<TElement extends TransformElement> = {
    element: TElement;
    updateElement: (updates: Partial<TElement>) => void;
    appearance?: "default" | "neutral";
    isFloating?: boolean;
};

export default function ImageTransformSection<TElement extends TransformElement>({
    element,
    updateElement,
    appearance = "default",
    isFloating = false,
}: ImageTransformSectionProps<TElement>) {
    const isNeutralAppearance = appearance === "neutral";
    const rangeAccentClass = isNeutralAppearance
        ? "accent-neutral-500"
        : "accent-blue-500";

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
                    Transform & Scale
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
                        Transform & Scale
                    </span>
                )}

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
                            updateElement({ size: Number(e.target.value) } as Partial<TElement>)
                        }
                        className={`w-full cursor-pointer ${rangeAccentClass}`}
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
                                    onClick={() => updateElement({ rotation: 0 } as Partial<TElement>)}
                                    className="text-[10px] text-blue-400 hover:underline"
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
                            updateElement({ rotation: Number(e.target.value) } as Partial<TElement>)
                        }
                        className={`w-full cursor-pointer ${rangeAccentClass}`}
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
                            updateElement({ opacity: Number(e.target.value) } as Partial<TElement>)
                        }
                        className={`w-full cursor-pointer ${rangeAccentClass}`}
                    />
                </div>
            </div>
        </div>
    );
}
