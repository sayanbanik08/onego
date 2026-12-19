"use client";

import React from "react";
import type { ImageElement } from "../../../types/image";
import ImageUploadSection from "./ImageUploadSection";
import ImageLinkSection from "./ImageLinkSection";
import ImageFrameThemesSection from "./ImageFrameThemesSection";
import ImageFrameStylingSection from "./ImageFrameStylingSection";
import ImageDimensionsSection from "./ImageDimensionsSection";
import ImageTransformSection from "./ImageTransformSection";
import ImageShadowSection from "./ImageShadowSection";

type ImagePropertiesProps = {
    selectedElement: ImageElement;
    updateElement: (id: string, updates: Partial<ImageElement>) => void;
    isFloating?: boolean;
};

export default function ImageProperties({
    selectedElement,
    updateElement,
    isFloating = false,
}: ImagePropertiesProps) {
    const handleUpdate = (updates: Partial<ImageElement>) => {
        updateElement(selectedElement.id, updates);
    };

    return (
        <div className="flex w-full min-w-0 flex-col gap-5 pb-8 overflow-x-hidden">
            {/* ── Top Header ────────────────────────────────────────────── */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {selectedElement.serialNumber}
                </div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Image
                </div>
            </div>

            {/* ── 1. Custom Image Upload & Framing ──────────────────────── */}
            <ImageUploadSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 2. Map To (Redirect Link) ──────────────────────────────── */}
            <ImageLinkSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 3. Frame Themes ────────────────────────────────────────── */}
            <ImageFrameThemesSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 4. Frame Styling (Frame Color, Borders, Corner Radius) ─── */}
            <ImageFrameStylingSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 5. Frame Dimensions (Width & Height with PX / %) ──────── */}
            <ImageDimensionsSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
                hideDividers
            />

            {/* ── 6. Transform & Scale (Size, Rotation, Opacity) ─────────── */}
            <ImageTransformSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
            />

            {/* ── 7. Shadow Effects ──────────────────────────────────────── */}
            <ImageShadowSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
            />
        </div>
    );
}
