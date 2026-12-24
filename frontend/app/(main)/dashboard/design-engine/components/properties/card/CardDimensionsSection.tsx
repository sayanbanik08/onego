"use client";

import React from "react";
import type { CardElement } from "../../../types/card";

export function CardDimensionsSection({
    element: el,
    updateElement,
    isFloating = false,
}: {
    element: CardElement;
    updateElement: (updates: Partial<CardElement>) => void;
    isFloating?: boolean;
}) {
    const widthUnit = el.cardWidthUnit ?? "px";
    const heightUnit = el.cardMinHeightUnit ?? "px";
    const isWidthPx = widthUnit === "px";
    const isHeightPx = heightUnit === "px";
    const widthMin = isWidthPx ? 100 : 10;
    const widthMax = isWidthPx ? 1200 : 100;
    const heightMin = isHeightPx ? 100 : 10;
    const heightMax = isHeightPx ? 1400 : 100;

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Frame Dimensions</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Total Width</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min={widthMin}
                                max={widthMax}
                                value={el.cardWidth ?? 320}
                                onChange={(event) => {
                                    const value = Number(event.target.value);
                                    if (!Number.isNaN(value)) {
                                        updateElement({ cardWidth: Math.max(10, value) });
                                    }
                                }}
                                className="w-16 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                            />
                            <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!isWidthPx) {
                                            updateElement({
                                                cardWidthUnit: "px",
                                                cardWidth: Math.min(
                                                    1200,
                                                    Math.max(100, Math.round((el.cardWidth / 100) * 320))
                                                ),
                                            });
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        isWidthPx
                                            ? "bg-neutral-600 text-white font-medium"
                                            : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                    }`}
                                >
                                    PX
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isWidthPx) {
                                            updateElement({
                                                cardWidthUnit: "%",
                                                cardWidth: 100,
                                            });
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        !isWidthPx
                                            ? "bg-neutral-600 text-white font-medium"
                                            : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                    }`}
                                >
                                    %
                                </button>
                            </div>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={widthMin}
                        max={widthMax}
                        step={1}
                        value={el.cardWidth ?? 320}
                        onChange={(e) =>
                            updateElement({ cardWidth: Number(e.target.value) })
                        }
                        className="w-full cursor-pointer accent-neutral-400"
                    />
                </div>
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Total Height</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                min={heightMin}
                                max={heightMax}
                                value={el.cardMinHeight ?? 220}
                                onChange={(event) => {
                                    const value = Number(event.target.value);
                                    if (!Number.isNaN(value)) {
                                        updateElement({ cardMinHeight: Math.max(10, value) });
                                    }
                                }}
                                className="w-16 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                            />
                            <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (!isHeightPx) {
                                            updateElement({
                                                cardMinHeightUnit: "px",
                                                cardMinHeight: Math.min(
                                                    1400,
                                                    Math.max(100, Math.round((el.cardMinHeight / 100) * 220))
                                                ),
                                            });
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        isHeightPx
                                            ? "bg-neutral-600 text-white font-medium"
                                            : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                    }`}
                                >
                                    PX
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isHeightPx) {
                                            updateElement({
                                                cardMinHeightUnit: "%",
                                                cardMinHeight: 100,
                                            });
                                        }
                                    }}
                                    className={`px-1.5 py-0.5 text-[10px] ${
                                        !isHeightPx
                                            ? "bg-neutral-600 text-white font-medium"
                                            : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                    }`}
                                >
                                    %
                                </button>
                            </div>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={heightMin}
                        max={heightMax}
                        step={1}
                        value={el.cardMinHeight ?? 220}
                        onChange={(e) =>
                            updateElement({ cardMinHeight: Number(e.target.value) })
                        }
                        className="w-full cursor-pointer accent-neutral-400"
                    />
                </div>
            </div>
        </section>
    );
}
