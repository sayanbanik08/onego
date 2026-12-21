"use client";

import React from "react";
import type { ButtonElement } from "../../../types/button";
import { getElementDimensions } from "../../../utils/canvasUtils";

type ButtonFrameDimensionSectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonFrameDimensionSection({
    element,
    updateElement,
    isFloating = false,
}: ButtonFrameDimensionSectionProps) {
    const dimensions = getElementDimensions(element);
    const numberInputBorderClass =
        "border-neutral-500 hover:border-white focus:border-white";
    const unitToggleClass =
        "border-neutral-500 bg-neutral-950 hover:border-white";
    const selectedUnitClass = "bg-neutral-600 text-white font-medium";
    const unselectedUnitClass =
        "text-gray-400 hover:bg-neutral-700 hover:text-white";

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Frame Dimensions</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Width</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                readOnly
                                value={dimensions.width}
                                aria-label="Width in pixels"
                                tabIndex={-1}
                                className={`w-14 border bg-gray-950 px-1.5 py-0.5 text-right font-mono text-xs text-white focus:outline-none ${numberInputBorderClass}`}
                            />
                            <div className={`flex border p-0.5 ${unitToggleClass}`}>
                                <span className={`px-1.5 py-0.5 text-[10px] ${selectedUnitClass}`}>
                                    PX
                                </span>
                                <span className={`px-1.5 py-0.5 text-[10px] ${unselectedUnitClass}`}>
                                    %
                                </span>
                            </div>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={40}
                        max={1200}
                        step={1}
                        value={dimensions.width}
                        onChange={(e) => updateElement({
                            width: Number(e.target.value),
                            height: dimensions.height,
                        })}
                        className="w-full cursor-pointer accent-neutral-500"
                    />
                </div>
                <div className="space-y-2 pt-2.5">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Height</span>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                readOnly
                                value={dimensions.height}
                                aria-label="Height in pixels"
                                tabIndex={-1}
                                className={`w-14 border bg-gray-950 px-1.5 py-0.5 text-right font-mono text-xs text-white focus:outline-none ${numberInputBorderClass}`}
                            />
                            <div className={`flex border p-0.5 ${unitToggleClass}`}>
                                <span className={`px-1.5 py-0.5 text-[10px] ${selectedUnitClass}`}>
                                    PX
                                </span>
                                <span className={`px-1.5 py-0.5 text-[10px] ${unselectedUnitClass}`}>
                                    %
                                </span>
                            </div>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={30}
                        max={800}
                        step={1}
                        value={dimensions.height}
                        onChange={(e) => updateElement({
                            width: dimensions.width,
                            height: Number(e.target.value),
                        })}
                        className="w-full cursor-pointer accent-neutral-500"
                    />
                </div>
                <div className="space-y-2 pt-2.5">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Font Size</span>
                        <input
                            type="number"
                            min={8}
                            max={72}
                            value={element.fontSize}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                if (value >= 8 && value <= 72) {
                                    updateElement({ fontSize: value });
                                }
                            }}
                            className={`w-14 border bg-gray-950 px-1.5 py-0.5 text-right font-mono text-xs text-white focus:outline-none ${numberInputBorderClass}`}
                        />
                    </div>
                    <input
                        type="range"
                        min={8}
                        max={72}
                        step={1}
                        value={element.fontSize}
                        onChange={(e) =>
                            updateElement({ fontSize: Number(e.target.value) })
                        }
                        className="w-full cursor-pointer accent-neutral-500"
                    />
                </div>
            </div>
        </section>
    );
}
