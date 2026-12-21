"use client";

import React, { useState } from "react";
import { Sparkles, Palette, Trash2 } from "lucide-react";
import type { ButtonElement } from "../../../types/button";
import ButtonThemesSection from "./ButtonThemesSection";
import ButtonTypographySection from "./ButtonTypographySection";
import ButtonStylingSection from "./ButtonStylingSection";
import ButtonImageSection from "./ButtonImageSection";
import ButtonFrameDimensionSection from "./ButtonFrameDimensionSection";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";
import ImageDimensionsSection from "../image/ImageDimensionsSection";
import MsPaintButtonStudio from "./MsPaintButtonStudio";

type ButtonPropertiesProps = {
    selectedElement: ButtonElement;
    updateElement: (id: string, updates: Partial<ButtonElement>) => void;
    isFloating?: boolean;
};

export default function ButtonProperties({
    selectedElement: el,
    updateElement,
    isFloating = false,
}: ButtonPropertiesProps) {
    const [isPaintStudioOpen, setIsPaintStudioOpen] = useState(false);

    const up = (updates: Partial<ButtonElement>) =>
        updateElement(el.id, updates);

    const hasDrawnShape = Boolean(
        el.drawnShape?.hasDrawnShape && el.drawnShape.dataUrl
    );
    const isGamepad = el.theme === "button-1" || el.theme === "gamepad-3d";

    return (
        <div className="flex w-full max-w-full min-w-0 flex-col gap-5 overflow-x-hidden pb-8">
            {/* ── Element Information (Consistent with Text & Other Elements) ── */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {el.serialNumber}
                </div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Button / Link
                </div>
            </div>

            {/* ── Custom Draw Studio Button ── */}
            <section className="space-y-3">
                <h3 className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-gray-200">
                    <Sparkles size={14} className="text-gray-400" />
                    Paint Studio
                    {hasDrawnShape && (
                        <span className="rounded-md border border-neutral-600 bg-neutral-800 px-1.5 py-0.5 text-[10px] font-medium text-gray-200">
                            Custom Shape Active
                        </span>
                    )}
                </h3>
                <div className={`relative flex min-h-[3.5rem] items-center justify-center rounded-md border p-2 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="flex w-full items-center justify-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsPaintStudioOpen(true)}
                            className="mx-1 flex flex-1 items-center justify-center gap-2 rounded-md border border-neutral-500 bg-neutral-800 px-3 py-2 text-xs font-medium text-white transition hover:border-white hover:bg-neutral-700"
                        >
                            <Palette size={14} />
                            <span>{hasDrawnShape ? "Edit Shape" : "Draw Custom Shape"}</span>
                        </button>

                        {hasDrawnShape && (
                            <button
                                type="button"
                                onClick={() =>
                                    up({
                                        drawnShape: {
                                            dataUrl: "",
                                            width: 0,
                                            height: 0,
                                            hasDrawnShape: false,
                                        },
                                    })
                                }
                                className="flex h-8 w-8 items-center justify-center rounded-md border border-neutral-700 bg-neutral-900 text-gray-300 transition hover:border-white hover:text-white"
                                title="Remove Drawn Shape"
                            >
                                <Trash2 size={13} />
                            </button>
                        )}
                    </div>
                </div>
            </section>

            {/* ── Custom Paint Studio Modal ──────────────────── */}
            <MsPaintButtonStudio
                isOpen={isPaintStudioOpen}
                onClose={() => setIsPaintStudioOpen(false)}
                onApplyShape={(dataUrl, width, height) =>
                    up({
                        drawnShape: {
                            dataUrl,
                            width,
                            height,
                            hasDrawnShape: true,
                            showButtonText: el.drawnShape?.showButtonText ?? true,
                        },
                    })
                }
                onClearShape={() =>
                    up({
                        drawnShape: {
                            dataUrl: "",
                            width: 0,
                            height: 0,
                            hasDrawnShape: false,
                        },
                    })
                }
                hasExistingShape={hasDrawnShape}
                existingShapeDataUrl={el.drawnShape?.dataUrl}
                buttonText={el.text}
                textColor={el.textColor}
                fontFamily={el.fontFamily}
                fontSize={el.fontSize}
            />

            {/* ── Button Preset Themes (Hidden if custom drawn shape is active) ────── */}
            {!hasDrawnShape && (
                <ButtonThemesSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Typography, Text & Link ───────────────────────── */}
            <ButtonTypographySection element={el} updateElement={up} isFloating={isFloating} />

            <ButtonStylingSection
                element={el}
                updateElement={up}
                isFloating={isFloating}
                hideBackgroundColor={hasDrawnShape}
            />

            {hasDrawnShape && el.drawnShape && (
                <ImageDimensionsSection
                    element={{
                        width: el.drawnShape.width,
                        widthUnit: el.drawnShape.widthUnit ?? "px",
                        height: el.drawnShape.height,
                        heightUnit: el.drawnShape.heightUnit ?? "px",
                    }}
                    updateElement={(updates) =>
                        up({
                            drawnShape: {
                                ...el.drawnShape!,
                                width: updates.width ?? el.drawnShape!.width,
                                widthUnit: updates.widthUnit ?? el.drawnShape!.widthUnit ?? "px",
                                height: updates.height ?? el.drawnShape!.height,
                                heightUnit: updates.heightUnit ?? el.drawnShape!.heightUnit ?? "px",
                            },
                        })
                    }
                    defaultWidth={400}
                    defaultHeight={180}
                    appearance="neutral"
                    isFloating={isFloating}
                    hideDividers
                    fontSize={el.fontSize}
                    onFontSizeChange={(fontSize) => up({ fontSize })}
                    showButtonText={el.drawnShape.showButtonText ?? true}
                    onShowButtonTextChange={(showButtonText) =>
                        up({
                            drawnShape: {
                                ...el.drawnShape!,
                                showButtonText,
                            },
                        })
                    }
                />
            )}

            {/* ── Background Image & Interactive Crop (Hidden if custom shape active OR if Button 1 Gamepad) ── */}
            {!hasDrawnShape && !isGamepad && (
                <ButtonImageSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {!hasDrawnShape && (
                <ButtonFrameDimensionSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Transform (Scale, Rotation) & Opacity ─────────── */}
            <ImageTransformSection
                element={{
                    ...el,
                    size: el.size ?? 100,
                    opacity: el.opacity ?? 1,
                }}
                updateElement={(updates) => updateElement(el.id, updates)}
                appearance="neutral"
                isFloating={isFloating}
            />

            {/* ── Shadow Effects & Custom Shadow Sliders ────────── */}
            <ImageShadowSection
                element={el}
                updateElement={(updates) => updateElement(el.id, updates)}
                appearance="neutral"
                isFloating={isFloating}
            />
        </div>
    );
}
