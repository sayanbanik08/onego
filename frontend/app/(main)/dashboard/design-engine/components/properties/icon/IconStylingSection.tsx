"use client";

import React from "react";
import type { IconElement } from "../../../types/icon-types";

type IconStylingSectionProps = {
    element: IconElement;
    updateElement: (updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

const COLOR_PALETTE = [
    "#18181b",
    "#000000",
    "#1e1b4b",
    "#0f172a",
    "#065f46",
    "#991b1b",
    "#854d0e",
    "#581c87",
];

export default function IconStylingSection({
    element,
    updateElement,
    isFloating = false,
}: IconStylingSectionProps) {
    const isCustomType = element.iconType === "custom";

    const getValidHexColor = (colorStr?: string, defaultHex = "#18181b") => {
        if (!colorStr || colorStr === "transparent") return defaultHex;
        if (colorStr.startsWith("#")) {
            if (colorStr.length >= 7) return colorStr.slice(0, 7);
            return colorStr;
        }
        return defaultHex;
    };
    const fieldLabelClass = `text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`;
    const fieldBoxClass = `border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`;

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Icon Styling</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* ── 1. Remove Background Toggle (HIDDEN when Custom type!) ────── */}
            {!isCustomType && (
                <div className="space-y-2">
                    <div className={fieldLabelClass}>Remove Background</div>
                    <div className={`${fieldBoxClass} flex items-center justify-between`}>
                        <div className="text-[10px] text-gray-500">
                            Transparent canvas icon without outer container box
                        </div>

                        <button
                            type="button"
                            onClick={() =>
                                updateElement({
                                    removeBackground: !element.removeBackground,
                                })
                            }
                            className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                                element.removeBackground
                                    ? "border-neutral-300 bg-neutral-600"
                                    : "border-neutral-500 bg-neutral-800"
                            }`}
                        >
                            <span
                                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                                    element.removeBackground
                                        ? "translate-x-4"
                                        : "translate-x-0"
                                }`}
                            />
                        </button>
                    </div>
                </div>
            )}

            {/* ── 2. Color & Tint ──────────────────────────────────────────── */}
            {element.iconType === "social" && (
                <div className="space-y-2">
                    <div className={fieldLabelClass}>Original Brand Color</div>
                    <div className={`${fieldBoxClass} flex items-center justify-between`}>
                        <span className="text-[10px] text-gray-500">Use official brand colors</span>
                        <input
                            type="checkbox"
                            checked={element.useOriginalBrandColor}
                            onChange={(e) =>
                                updateElement({
                                    useOriginalBrandColor: e.target.checked,
                                })
                            }
                            className="h-4 w-4 cursor-pointer border-neutral-500 bg-neutral-900 accent-neutral-500"
                        />
                    </div>

                    {!element.useOriginalBrandColor && (
                        <div className="space-y-2">
                            <div className={fieldLabelClass}>Custom Icon Tint</div>
                            <div className={`${fieldBoxClass} flex items-center justify-between`}>
                                <span className={fieldLabelClass}>Tint</span>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={getValidHexColor(element.iconColor, "#ffffff")}
                                        onChange={(e) =>
                                            updateElement({ iconColor: e.target.value })
                                        }
                                        className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                    />
                                    <span className={`max-w-[65px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {element.iconColor}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ── 3. Background Color (Fix 2: Controls theme background) ────── */}
            {(!element.removeBackground || isCustomType) && (
                <div className="space-y-2">
                    <div className={fieldLabelClass}>Background Color</div>
                    <div className={`${fieldBoxClass} space-y-2`}>
                        <div className="flex items-center justify-between">
                            <span className={fieldLabelClass}>Color</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="color"
                                    value={getValidHexColor(element.bgColor, "#18181b")}
                                    onChange={(e) =>
                                        updateElement({ bgColor: e.target.value })
                                    }
                                    className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                />
                                <span className={`max-w-[70px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.bgColor}
                                </span>
                            </div>
                        </div>

                        {/* Quick color preset dots */}
                        <div className="flex items-center gap-1.5 pt-0.5">
                            {COLOR_PALETTE.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => updateElement({ bgColor: c })}
                                    style={{ backgroundColor: c }}
                                    className={`h-5 w-5 rounded-full border transition ${
                                        element.bgColor === c
                                            ? "border-neutral-200 ring-2 ring-neutral-400/50 scale-110"
                                            : "border-neutral-700 hover:scale-105"
                                    }`}
                                    title={c}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ── 4. Border Radius (Circle vs Squircle vs Square) ─────────── */}
            {!element.removeBackground && (
                <div className="space-y-2">
                    <div className={fieldLabelClass}>Corner Radius</div>
                    <div className={`${fieldBoxClass} space-y-1.5`}>
                        <div className="flex items-center justify-between">
                            <span className={fieldLabelClass}>Radius</span>
                            <div className="flex items-center gap-2">
                                <span className={`font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    {element.borderRadius}
                                    {element.borderRadiusUnit || "%"}
                                </span>
                                <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateElement({ borderRadiusUnit: "px" })
                                        }
                                        className={`px-1.5 py-0.5 text-[10px] ${
                                            element.borderRadiusUnit === "px"
                                                ? "bg-neutral-600 text-white font-medium"
                                                : "text-gray-400 hover:text-white"
                                        }`}
                                    >
                                        PX
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            updateElement({ borderRadiusUnit: "%" })
                                        }
                                        className={`px-1.5 py-0.5 text-[10px] ${
                                            element.borderRadiusUnit === "%"
                                                ? "bg-neutral-600 text-white font-medium"
                                                : "text-gray-400 hover:text-white"
                                        }`}
                                    >
                                        %
                                    </button>
                                </div>
                            </div>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={element.borderRadiusUnit === "%" ? 50 : 100}
                            step={1}
                            value={element.borderRadius ?? 50}
                            onChange={(e) =>
                                updateElement({ borderRadius: Number(e.target.value) })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            )}

            {/* ── 5. Border Styling ────────────────────────────────────────── */}
            <div className="space-y-3">
                {!element.removeBackground && (
                    <div className="space-y-2">
                        <div className={fieldLabelClass}>Border Style</div>
                        <div className={fieldBoxClass}>
                            <select
                                value={element.borderStyle}
                                onChange={(e) =>
                                    updateElement({
                                        borderStyle: e.target.value as IconElement["borderStyle"],
                                    })
                                }
                                className="w-full border border-neutral-500 bg-neutral-950 px-2 py-1 text-xs text-white outline-none focus:border-neutral-300"
                            >
                                <option value="solid">Solid</option>
                                <option value="dashed">Dashed</option>
                                <option value="dotted">Dotted</option>
                                <option value="none">None</option>
                            </select>
                        </div>
                    </div>
                )}

                {!element.removeBackground && element.borderStyle !== "none" && (
                    <>
                        <div className="space-y-2">
                            <div className={fieldLabelClass}>Border Color</div>
                            <div className={`${fieldBoxClass} flex items-center justify-between`}>
                                <span className={fieldLabelClass}>Color</span>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="color"
                                        value={getValidHexColor(element.borderColor, "#3f3f46")}
                                        onChange={(e) =>
                                            updateElement({ borderColor: e.target.value })
                                        }
                                        className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                                    />
                                    <span className={`max-w-[70px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {element.borderColor}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Border Width */}
                        <div className="space-y-2">
                            <div className={fieldLabelClass}>Border Width</div>
                            <div className={`${fieldBoxClass} space-y-1`}>
                                <div className="flex items-center justify-between text-xs">
                                    <span className={fieldLabelClass}>Width</span>
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {element.borderWidth}px
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={12}
                                    step={1}
                                    value={element.borderWidth}
                                    onChange={(e) =>
                                        updateElement({
                                            borderWidth: Number(e.target.value),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* ── 6. Padding (Hidden for Custom Type) ──────────────────────── */}
            {!element.removeBackground && !isCustomType && (
                <div className="space-y-2">
                    <div className={fieldLabelClass}>Inner Padding</div>
                    <div className={`${fieldBoxClass} space-y-1`}>
                        <div className="flex items-center justify-between text-xs">
                            <span className={fieldLabelClass}>Padding</span>
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.padding ?? 12}px
                            </span>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={40}
                            step={1}
                            value={element.padding ?? 12}
                            onChange={(e) =>
                                updateElement({ padding: Number(e.target.value) })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            )}
            </div>
        </section>
    );
}
