"use client";

import React from "react";
import type { CardElement } from "../../../types/card";

export function CardStylingSection({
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
            <h3 className="text-sm font-medium text-gray-200">Card Styling</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Card Background</div>
                    <div className={`flex items-center justify-between border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Fill color behind the content</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={
                                    el.cardBg && el.cardBg !== "transparent"
                                        ? el.cardBg
                                        : "#0f0f1a"
                                }
                                onChange={(e) =>
                                    updateElement({ cardBg: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <button
                                type="button"
                                onClick={() => updateElement({ cardBg: "transparent" })}
                                className={`border px-1.5 py-0.5 text-[10px] transition ${
                                    el.cardBg === "transparent"
                                        ? "border-neutral-400 bg-neutral-700 text-white font-medium"
                                        : "border-neutral-700 bg-neutral-950 text-gray-400 hover:text-white"
                                }`}
                            >
                                Clear
                            </button>
                        </div>
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Accent Color</div>
                    <div className={`flex items-center justify-between border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Highlight color for the card design</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={el.accentColor || "#387ef0"}
                                onChange={(e) =>
                                    updateElement({ accentColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {el.accentColor || "#387ef0"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Border Radius */}
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Card Radius</div>
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Round the card corners</span>
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {el.borderRadius}%
                            </span>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={100}
                            step={1}
                            value={el.borderRadius}
                            onChange={(e) =>
                                updateElement({ borderRadius: Number(e.target.value) })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Border Style</div>
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-center justify-between gap-2">
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Choose the outline pattern
                            </span>
                            <select
                                value={el.cardBorderStyle || "solid"}
                                onChange={(e) =>
                                    updateElement({
                                        cardBorderStyle: e.target.value as NonNullable<CardElement["cardBorderStyle"]>,
                                    })
                                }
                                className="w-1/2 min-w-0 border border-neutral-500 bg-neutral-950 px-2 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                            >
                                <option value="dashed">Dashed</option>
                                <option value="solid">Solid</option>
                                <option value="dotted">Dotted</option>
                                <option value="none">None</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Border Width */}
                {el.cardBorderStyle !== "none" && (
                    <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-200">Border Width</div>
                        <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <div className="flex items-center justify-between text-xs">
                                <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Thickness of the card border</span>
                                <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {el.cardBorderWidth}px
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={8}
                                step={1}
                                value={el.cardBorderWidth}
                                onChange={(e) =>
                                    updateElement({
                                        cardBorderWidth: Number(e.target.value),
                                    })
                                }
                                className="w-full cursor-pointer accent-neutral-400"
                            />
                        </div>
                    </div>
                )}

                {el.cardBorderStyle !== "none" && (
                    <div className="space-y-1">
                        <div className="text-xs font-medium text-gray-200">Border Color</div>
                        <div className={`flex items-center justify-between border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>Outline color around the card</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={el.cardBorderColor || "#334155"}
                                    onChange={(e) =>
                                        updateElement({ cardBorderColor: e.target.value })
                                    }
                                    className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                />
                                <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {el.cardBorderColor || "#334155"}
                                </span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
