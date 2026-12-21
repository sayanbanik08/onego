"use client";

import React from "react";
import type { ButtonElement, ButtonRadiusUnit } from "../../../types/button";

type ButtonStylingSectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
    hideBackgroundColor?: boolean;
};

function toHex(col?: string, fallback = "#3b82f6"): string {
    if (!col || col === "transparent") return fallback;
    if (col === "white") return "#ffffff";
    if (col === "black") return "#000000";
    if (col.startsWith("#") && col.length === 7) return col;
    if (col.startsWith("#") && col.length === 4) {
        return `#${col[1]}${col[1]}${col[2]}${col[2]}${col[3]}${col[3]}`;
    }
    return fallback;
}

export default function ButtonStylingSection({
    element,
    updateElement,
    isFloating = false,
    hideBackgroundColor = false,
}: ButtonStylingSectionProps) {
    const handleRadiusUnitToggle = (unit: ButtonRadiusUnit) => {
        let newRadius = element.borderRadius;
        if (unit === "%" && element.borderRadiusUnit === "px") {
            newRadius = Math.min(50, Math.round(element.borderRadius / 2));
        } else if (unit === "px" && element.borderRadiusUnit === "%") {
            newRadius = Math.min(60, element.borderRadius * 2);
        }
        updateElement({ borderRadiusUnit: unit, borderRadius: newRadius });
    };

    const currentBgHex = toHex(element.bgColor, "#3b82f6");
    const boxClassName = `border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`;

    return (
        <section className="space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Button Styling Settings</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {!hideBackgroundColor && (
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Background Color</span>
                    <div className={boxClassName}>
                        <div className="flex w-full items-center justify-between gap-2">
                            <input
                                type="color"
                                value={currentBgHex}
                                onChange={(e) =>
                                    updateElement({ bgColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-gray-900"
                            />
                            <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.bgColor && element.bgColor !== "transparent"
                                    ? element.bgColor
                                    : "transparent"}
                            </span>
                        </div>
                    </div>
                </div>
            )}

            {/* Corner Radius with % and px support */}
            <div className="space-y-1">
                <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Corner Roundness</span>
                <div className={`space-y-2 ${boxClassName}`}>
                    <div className="flex items-center justify-between gap-1 text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Corner Radius</span>
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => handleRadiusUnitToggle("px")}
                                className={`border border-neutral-700 px-1.5 py-0.5 text-[10px] font-mono transition ${
                                    element.borderRadiusUnit === "px"
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "bg-neutral-950 text-gray-400 hover:bg-neutral-800 hover:text-white"
                                }`}
                            >
                                px
                            </button>
                            <button
                                type="button"
                                onClick={() => handleRadiusUnitToggle("%")}
                                className={`border border-neutral-700 px-1.5 py-0.5 text-[10px] font-mono transition ${
                                    element.borderRadiusUnit === "%"
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "bg-neutral-950 text-gray-400 hover:bg-neutral-800 hover:text-white"
                                }`}
                            >
                                %
                            </button>
                            <span className={`ml-1 font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.borderRadius}
                                {element.borderRadiusUnit || "px"}
                            </span>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={element.borderRadiusUnit === "%" ? 50 : 80}
                        step={1}
                        value={element.borderRadius}
                        onChange={(e) =>
                            updateElement({ borderRadius: Number(e.target.value) })
                        }
                        className="w-full cursor-pointer accent-neutral-400"
                    />
                </div>
            </div>

            {/* Border Settings */}
            <div className="space-y-3">
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Border Style</span>
                    <div className={boxClassName}>
                        <select
                            value={element.borderStyle}
                            onChange={(e) =>
                                updateElement({
                                    borderStyle: e.target.value as any,
                                })
                            }
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                        >
                            <option value="solid">Solid</option>
                            <option value="dashed">Dashed</option>
                            <option value="dotted">Dotted</option>
                            <option value="none">None</option>
                        </select>
                    </div>
                </div>

                {element.borderStyle !== "none" && (
                    <>
                        <div className="space-y-1">
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Border Thickness</span>
                            <div className={`space-y-2 ${boxClassName}`}>
                                <div className="flex items-center justify-between text-xs">
                                    <span className={isFloating ? "text-white" : "text-gray-400"}>Border Width</span>
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {element.borderWidth}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={10}
                                    step={1}
                                    value={element.borderWidth}
                                    onChange={(e) =>
                                        updateElement({ borderWidth: Number(e.target.value) })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Border Color</span>
                            <div className={boxClassName}>
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="color"
                                        value={toHex(element.borderColor, "#3b82f6")}
                                        onChange={(e) =>
                                            updateElement({ borderColor: e.target.value })
                                        }
                                        className="h-7 w-8 cursor-pointer border border-neutral-500 bg-gray-900"
                                    />
                                    <span className={`truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {element.borderColor}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
            </div>
        </section>
    );
}
