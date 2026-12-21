"use client";

import React from "react";
import type { ButtonElement } from "../../../types/button";

type ButtonTransformSectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonTransformSection({
    element,
    updateElement,
    isFloating = false,
}: ButtonTransformSectionProps) {
    return (
        <section className="space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Transform & Opacity</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* 10. Size (Scale) */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Size (Scale)</span>
                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {element.size ?? 100}%
                    </span>
                </div>
                <input
                    type="range"
                    min={20}
                    max={250}
                    step={1}
                    value={element.size ?? 100}
                    onChange={(e) =>
                        updateElement({ size: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>

            {/* 11. Rotation */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Rotation</span>
                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {element.rotation}°
                    </span>
                </div>
                <input
                    type="range"
                    min={0}
                    max={360}
                    step={1}
                    value={element.rotation}
                    onChange={(e) =>
                        updateElement({ rotation: Number(e.target.value) })
                    }
                    className="w-full cursor-pointer accent-neutral-400"
                />
            </div>

            {/* 12. Opacity */}
            <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Opacity</span>
                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                        {Math.round((element.opacity ?? 1) * 100)}%
                    </span>
                </div>
                <input
                    type="range"
                    min={0.05}
                    max={1}
                    step={0.05}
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
