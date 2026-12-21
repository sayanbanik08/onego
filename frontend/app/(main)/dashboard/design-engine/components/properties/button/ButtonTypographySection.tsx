"use client";

import React from "react";
import { ExternalLink } from "lucide-react";
import type { ButtonElement } from "../../../types/button";
import { BUTTON_FONT_FAMILIES, handleButtonRedirect } from "../../canvas/elements/button/buttonHelpers";

type ButtonTypographySectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonTypographySection({
    element,
    updateElement,
    isFloating = false,
}: ButtonTypographySectionProps) {
    const boxClassName = `border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`;
    const isButtonTextVisible =
        !element.drawnShape?.hasDrawnShape ||
        (element.drawnShape.showButtonText ?? true);

    return (
        <section className="space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Button Content Settings</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* 1. Button Text */}
            {isButtonTextVisible && (
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Button Text</span>
                    <div className={boxClassName}>
                        <input
                            type="text"
                            value={element.text}
                            onChange={(e) => updateElement({ text: e.target.value })}
                            placeholder="Enter button label..."
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        />
                    </div>
                </div>
            )}

            {/* 2. Map To (Redirect Link) */}
            <div className="space-y-1">
                <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Map To (Redirect Link)</span>
                <div className={boxClassName}>
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="https://example.com"
                            value={element.link}
                            onChange={(e) => updateElement({ link: e.target.value })}
                            className="flex-1 min-w-0 border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        />
                        {element.link && (
                            <button
                                type="button"
                                onClick={() => handleButtonRedirect(element.link)}
                                className="flex h-9 w-9 shrink-0 items-center justify-center border border-neutral-600 bg-neutral-800 text-gray-300 transition hover:border-white hover:bg-neutral-700 hover:text-white"
                                title={`Test Link: ${element.link}`}
                            >
                                <ExternalLink size={14} />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* 5. Font Family (10 modern styles) */}
            {isButtonTextVisible && (
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Font Family (10 Styles)</span>
                    <div className={boxClassName}>
                        <select
                            value={element.fontFamily}
                            onChange={(e) =>
                                updateElement({ fontFamily: e.target.value })
                            }
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        >
                            {BUTTON_FONT_FAMILIES.map((f) => (
                                <option key={f.value} value={f.value}>
                                    {f.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            )}

            {/* 9. Button Text Color */}
            {isButtonTextVisible && (
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Text Color</span>
                    <div className={`flex items-center justify-between ${boxClassName}`}>
                        <div className="flex w-full items-center justify-between gap-2">
                            <input
                                type="color"
                                value={
                                    element.textColor && element.textColor.startsWith("#") && element.textColor.length === 7
                                        ? element.textColor
                                        : "#ffffff"
                                }
                                onChange={(e) =>
                                    updateElement({ textColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-gray-900"
                            />
                            <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.textColor || "#ffffff"}
                            </span>
                        </div>
                    </div>
                </div>
            )}
            </div>
        </section>
    );
}
