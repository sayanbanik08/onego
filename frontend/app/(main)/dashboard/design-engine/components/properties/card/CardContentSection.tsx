"use client";

import React from "react";
import type { CardElement } from "../../../types/card";

export function CardContentSection({
    element: el,
    updateElement,
    isFloating = false,
}: {
    element: CardElement;
    updateElement: (updates: Partial<CardElement>) => void;
    isFloating?: boolean;
}) {
    return (
        <>
            {/* Heading */}
            <section className="w-full min-w-0 max-w-full space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Heading</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Text
                        </div>
                        <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <textarea
                                rows={2}
                                value={el.heading}
                                onChange={(e) =>
                                    updateElement({ heading: e.target.value })
                                }
                                className="w-full resize-none border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Font Size
                        </div>
                        <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Adjust the heading text size
                            </span>
                            <div className="w-1/2 min-w-0 space-y-1">
                                <div className="flex justify-end text-xs">
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {el.headingFontSize}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={10}
                                    max={60}
                                    step={1}
                                    value={el.headingFontSize}
                                    onChange={(e) =>
                                        updateElement({
                                            headingFontSize: Number(e.target.value),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Font Weight
                        </div>
                        <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Select heading font weight
                            </span>
                            <select
                                value={el.headingFontWeight}
                                onChange={(e) =>
                                    updateElement({
                                        headingFontWeight: Number(e.target.value),
                                    })
                                }
                                className="w-1/4 min-w-0 max-w-full border border-neutral-500 bg-neutral-800 px-2 py-1 text-xs text-white outline-none focus:border-neutral-300"
                            >
                                <option value={300}>Light (300)</option>
                                <option value={400}>Regular (400)</option>
                                <option value={500}>Medium (500)</option>
                                <option value={600}>Semi-Bold (600)</option>
                                <option value={700}>Bold (700)</option>
                                <option value={800}>Extra-Bold (800)</option>
                                <option value={900}>Black (900)</option>
                            </select>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Color
                        </div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Color of the card heading
                            </span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={el.headingColor}
                                    onChange={(e) =>
                                        updateElement({ headingColor: e.target.value })
                                    }
                                    className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                />
                                <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {el.headingColor}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Body Text */}
            <section className="w-full min-w-0 max-w-full space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Body Text</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Text
                        </div>
                        <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <textarea
                                rows={3}
                                value={el.bodyText}
                                onChange={(e) =>
                                    updateElement({ bodyText: e.target.value })
                                }
                                className="w-full resize-none border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Font Size
                        </div>
                        <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Adjust the body text size
                            </span>
                            <div className="w-1/2 min-w-0 space-y-1">
                                <div className="flex justify-end text-xs">
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {el.bodyFontSize}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={10}
                                    max={32}
                                    step={1}
                                    value={el.bodyFontSize}
                                    onChange={(e) =>
                                        updateElement({
                                            bodyFontSize: Number(e.target.value),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Color
                        </div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Color of the card body text
                            </span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={el.bodyColor}
                                    onChange={(e) =>
                                        updateElement({ bodyColor: e.target.value })
                                    }
                                    className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                />
                                <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {el.bodyColor}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
