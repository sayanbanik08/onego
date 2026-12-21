"use client";

import React, { useRef, useState } from "react";
import { Upload, Trash2, Image as ImageIcon, Move } from "lucide-react";
import type { ButtonElement, ButtonImageFit } from "../../../types/button";
import { SAMPLE_BUTTON_IMAGES } from "../../canvas/elements/button/buttonHelpers";

type ButtonImageSectionProps = {
    element: ButtonElement;
    updateElement: (updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonImageSection({
    element,
    updateElement,
    isFloating = false,
}: ButtonImageSectionProps) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const cropBoxRef = useRef<HTMLDivElement | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const boxClassName = `border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`;

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
            const dataUrl = uploadEvent.target?.result as string;
            if (dataUrl) {
                updateElement({ bgImage: dataUrl });
            }
        };
        reader.readAsDataURL(file);
    };

    // ── Interactive Drag to Pan / Crop ──────────────────────────────────
    const handleCropPointer = (clientX: number, clientY: number) => {
        if (!cropBoxRef.current) return;
        const rect = cropBoxRef.current.getBoundingClientRect();
        const xPercent = Math.max(
            0,
            Math.min(100, Math.round(((clientX - rect.left) / rect.width) * 100))
        );
        const yPercent = Math.max(
            0,
            Math.min(100, Math.round(((clientY - rect.top) / rect.height) * 100))
        );
        updateElement({ bgImagePosition: `${xPercent}% ${yPercent}%` });
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(true);
        e.currentTarget.setPointerCapture(e.pointerId);
        handleCropPointer(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging) return;
        handleCropPointer(e.clientX, e.clientY);
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        setIsDragging(false);
        try {
            e.currentTarget.releasePointerCapture(e.pointerId);
        } catch {
            // ignore
        }
    };

    // Parse current position percentage for crosshair indicator
    const currentPos = element.bgImagePosition || "50% 50%";
    let focalX = 50;
    let focalY = 50;
    const parts = currentPos.replace(/%/g, "").split(" ");
    if (parts.length >= 2) {
        focalX = Math.max(0, Math.min(100, Number(parts[0]) || 50));
        focalY = Math.max(0, Math.min(100, Number(parts[1]) || 50));
    } else if (currentPos === "top") {
        focalX = 50; focalY = 0;
    } else if (currentPos === "bottom") {
        focalX = 50; focalY = 100;
    } else if (currentPos === "left") {
        focalX = 0; focalY = 50;
    } else if (currentPos === "right") {
        focalX = 100; focalY = 50;
    }

    return (
        <section className="space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Button Image Settings</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                {/* Image Upload */}
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Image Upload</span>
                    <div className={boxClassName}>
                        <div className="flex items-center">
                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="flex h-8 w-full shrink-0 items-center justify-center gap-1 border border-neutral-600 bg-neutral-800 px-2.5 text-xs text-gray-300 transition hover:border-white hover:bg-neutral-700 hover:text-white"
                                title="Upload from computer"
                            >
                                <Upload size={13} />
                                <span>Upload</span>
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileUpload}
                            />
                        </div>
                    </div>
                </div>

                <div className={`text-center text-[10px] font-medium uppercase tracking-wider ${isFloating ? "text-white" : "text-gray-500"}`}>
                    OR
                </div>

                {/* Quick Sample Presets */}
                <div className="space-y-1">
                    <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Quick Image Presets</span>
                    <div className={boxClassName}>
                        <div className="grid grid-cols-2 gap-1.5">
                            {SAMPLE_BUTTON_IMAGES.map((sample) => (
                                <button
                                    key={sample.label}
                                    type="button"
                                    onClick={() => updateElement({ bgImage: sample.url })}
                                    className="truncate border border-neutral-700 bg-neutral-950 px-2 py-1.5 text-center text-[10px] text-gray-300 transition hover:border-white hover:text-white"
                                >
                                    {sample.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    {element.bgImage && (
                        <div className="-mx-3 pb-2 pt-3">
                            <div className={`w-full border-t ${isFloating ? "border-white/60" : "border-neutral-700"}`} />
                        </div>
                    )}
                </div>

                {/* Interactive Drag-to-Crop Box when Image is Set */}
                {element.bgImage ? (
                    <div className={`space-y-3 ${boxClassName}`}>
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center justify-between gap-1 text-xs">
                                <span className={`flex min-w-0 items-center gap-1 font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    <Move size={12} />
                                    Position
                                </span>
                                <span className="font-mono text-[10px] text-gray-300">
                                    {focalX}% {focalY}%
                                </span>
                            </div>
                            <div className={boxClassName}>
                                <div
                                    ref={cropBoxRef}
                                    onPointerDown={handlePointerDown}
                                    onPointerMove={handlePointerMove}
                                    onPointerUp={handlePointerUp}
                                    onPointerCancel={handlePointerUp}
                                    className={`relative h-28 w-full select-none border border-neutral-500 overflow-hidden touch-none ${
                                        isDragging ? "cursor-grabbing ring-2 ring-neutral-400" : "cursor-grab"
                                    }`}
                                    style={{
                                        backgroundImage: `url(${element.bgImage})`,
                                        backgroundSize: element.bgImageFit || "cover",
                                        backgroundPosition: element.bgImagePosition || "center",
                                        backgroundRepeat: element.bgImageFit === "repeat" ? "repeat" : "no-repeat",
                                        opacity: element.bgImageOpacity ?? 1,
                                    }}
                                >
                                    {/* 3x3 Grid Overlay */}
                                    <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-25">
                                        <div className="border-r border-b border-white" />
                                        <div className="border-r border-b border-white" />
                                        <div className="border-b border-white" />
                                        <div className="border-r border-b border-white" />
                                        <div className="border-r border-b border-white" />
                                        <div className="border-b border-white" />
                                        <div className="border-r border-white" />
                                        <div className="border-r border-white" />
                                        <div />
                                    </div>

                                    {/* Focal Target Crosshair */}
                                    <div
                                        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-transform duration-75"
                                        style={{
                                            left: `${focalX}%`,
                                            top: `${focalY}%`,
                                        }}
                                    >
                                        <div className="h-6 w-6 rounded-full border-2 border-white bg-neutral-500/40 shadow-lg ring-1 ring-black flex items-center justify-center">
                                            <div className="h-1.5 w-1.5 rounded-full bg-white shadow-sm" />
                                        </div>
                                    </div>
                                </div>
                                <p className={`mt-2 text-center text-[10px] italic ${isFloating ? "text-white" : "text-gray-400"}`}>
                                    Click or drag inside the box to reposition the focal crop.
                                </p>
                            </div>
                        </div>

                        {/* Quick Snap Alignment Buttons */}
                        <div className="space-y-1">
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Quick Snap</span>
                            <div className={boxClassName}>
                                <div className="flex flex-wrap gap-1">
                                    {[
                                        { label: "Center", val: "50% 50%" },
                                        { label: "Top", val: "50% 0%" },
                                        { label: "Bottom", val: "50% 100%" },
                                        { label: "Left", val: "0% 50%" },
                                        { label: "Right", val: "100% 50%" },
                                    ].map((snap) => (
                                        <button
                                            key={snap.label}
                                            type="button"
                                            onClick={() =>
                                                updateElement({ bgImagePosition: snap.val })
                                            }
                                            className="min-w-0 flex-[1_1_4rem] border border-neutral-700 bg-neutral-950 py-1 text-center text-[10px] text-gray-400 transition hover:border-white hover:text-white"
                                        >
                                            {snap.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Image Fit */}
                        <div className="space-y-1">
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Image Fit (Crop Mode)</span>
                            <div className={boxClassName}>
                                <div className="flex flex-wrap gap-1">
                                    {(["cover", "contain", "fill", "repeat"] as ButtonImageFit[]).map((fit) => (
                                        <button
                                            key={fit}
                                            type="button"
                                            onClick={() => updateElement({ bgImageFit: fit })}
                                            className={`min-w-0 flex-[1_1_4rem] border py-1 text-center text-xs capitalize transition ${
                                                element.bgImageFit === fit
                                                    ? "border-white bg-neutral-600 text-white font-semibold"
                                                    : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-white"
                                            }`}
                                        >
                                            {fit}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Image Opacity Slider */}
                        <div className="space-y-1">
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Image Opacity</span>
                            <div className={`space-y-2 ${boxClassName}`}>
                                <div className="flex items-center justify-between text-xs">
                                    <span className={isFloating ? "text-white" : "text-gray-400"}>
                                        Opacity
                                    </span>
                                    <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        {Math.round((element.bgImageOpacity ?? 1) * 100)}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={1}
                                    step={0.05}
                                    value={element.bgImageOpacity ?? 1}
                                    onChange={(e) =>
                                        updateElement({
                                            bgImageOpacity: Number(e.target.value),
                                        })
                                    }
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                        </div>
                    </div>
                ) : null}
                {element.bgImage && (
                    <div className={boxClassName}>
                        <button
                            type="button"
                            onClick={() => updateElement({ bgImage: "" })}
                            className={`flex w-full items-center justify-center gap-1 text-[11px] transition hover:text-white ${isFloating ? "text-white" : "text-gray-400"}`}
                            title="Remove Image"
                        >
                            <Trash2 size={12} />
                            <span>Remove</span>
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
