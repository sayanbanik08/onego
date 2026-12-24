"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import type { CardElement } from "../../../types/card";

export function CardButtonSection({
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
            <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-medium text-gray-200">Button (Optional)</h3>
                <button
                    type="button"
                    role="switch"
                    aria-checked={el.showButton}
                    onClick={() =>
                        updateElement({ showButton: !el.showButton })
                    }
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 transition-colors ${
                        el.showButton
                            ? "border-neutral-300 bg-neutral-600"
                            : "border-neutral-500 bg-neutral-800"
                    }`}
                    title={el.showButton ? "Button Enabled" : "Button Disabled"}
                >
                    <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                            el.showButton ? "translate-x-5" : "translate-x-0"
                        }`}
                    />
                </button>
            </div>
            <div className={`${el.showButton ? "space-y-3 border p-3" : "hidden"} ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            {el.showButton && (
                <div className="space-y-3">
                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Map To (Redirect Link)
                        </div>
                        <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <div className="flex items-center gap-2">
                                <input
                                    type="text"
                                    placeholder="https://example.com"
                                    value={el.buttonLink}
                                    onChange={(e) =>
                                        updateElement({
                                            buttonLink: e.target.value,
                                        })
                                    }
                                    className="min-w-0 flex-1 border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                                />
                                {el.buttonLink && (
                                    <a
                                        href={
                                            el.buttonLink.startsWith("http")
                                                ? el.buttonLink
                                                : `https://${el.buttonLink}`
                                        }
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-500 bg-neutral-900 text-gray-400 transition hover:text-white"
                                        title="Open link"
                                    >
                                        <ExternalLink size={14} />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Button Text
                        </div>
                        <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <input
                                type="text"
                                value={el.buttonText}
                                onChange={(e) =>
                                    updateElement({ buttonText: e.target.value })
                                }
                                className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Font Size
                        </div>
                        <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Adjust the button text size
                            </span>
                            <div className="w-1/2 min-w-0 space-y-1">
                                <div className="flex justify-end text-xs">
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {el.buttonFontSize}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={10}
                                    max={24}
                                    step={1}
                                    value={el.buttonFontSize}
                                    onChange={(e) =>
                                        updateElement({
                                            buttonFontSize: Number(e.target.value),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Padding (X / Y)
                        </div>
                        <div className={`border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <div className="flex gap-2">
                                <div className="flex-1 min-w-0">
                                    <input
                                        type="number"
                                        min={4}
                                        max={48}
                                        value={el.buttonPaddingX}
                                        onChange={(e) =>
                                            updateElement({
                                                buttonPaddingX: Number(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-sm text-white outline-none focus:border-neutral-300"
                                        placeholder="Padding X"
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <input
                                        type="number"
                                        min={2}
                                        max={24}
                                        value={el.buttonPaddingY}
                                        onChange={(e) =>
                                            updateElement({
                                                buttonPaddingY: Number(
                                                    e.target.value
                                                ),
                                            })
                                        }
                                        className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-sm text-white outline-none focus:border-neutral-300"
                                        placeholder="Padding Y"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Button Radius
                        </div>
                        <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Round the button corners
                            </span>
                            <div className="w-1/2 min-w-0 space-y-1">
                                <div className="flex justify-end text-xs">
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {el.buttonBorderRadius}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={40}
                                    step={2}
                                    value={el.buttonBorderRadius}
                                    onChange={(e) =>
                                        updateElement({
                                            buttonBorderRadius: Number(
                                                e.target.value
                                            ),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Button Background
                        </div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Fill color for the button
                            </span>
                            <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={el.buttonBgColor}
                                onChange={(e) =>
                                    updateElement({
                                        buttonBgColor: e.target.value,
                                    })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {el.buttonBgColor}
                            </span>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-1">
                        <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Button Text Color
                        </div>
                        <div className={`flex items-center justify-between gap-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Color of the button label
                            </span>
                            <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={el.buttonTextColor}
                                onChange={(e) =>
                                    updateElement({
                                        buttonTextColor: e.target.value,
                                    })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {el.buttonTextColor}
                            </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            </div>
        </section>
    );
}
