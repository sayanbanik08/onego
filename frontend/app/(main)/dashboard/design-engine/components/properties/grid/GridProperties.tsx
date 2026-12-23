"use client";

import React from "react";
import type { GridElement } from "../../../types/grid";
import GridLayoutSection from "./GridLayoutSection";
import GridStylingSection from "./GridStylingSection";
import GridDimensionsSection from "./GridDimensionsSection";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";

type GridPropertiesProps = {
    selectedElement: GridElement;
    updateElement: (id: string, updates: Partial<GridElement>) => void;
    isFloating?: boolean;
};

export default function GridProperties({
    selectedElement,
    updateElement,
    isFloating = false,
}: GridPropertiesProps) {
    const handleUpdate = (updates: Partial<GridElement>) => {
        updateElement(selectedElement.id, updates);
    };

    return (
        <div className="flex w-full min-w-0 flex-col gap-5 overflow-x-hidden pb-8">
            {/* ── Top Header ────────────────────────────────────────────── */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {selectedElement.serialNumber}
                </div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Grid
                </div>
            </div>

            {/* ── 1. Layout & Presets (Pinterest, Bento, Split, etc.) ────── */}
            <GridLayoutSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 2. Cell Skeleton Styling (Borders, Corner Radius, Fill) ─ */}
            <GridStylingSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 3. Grid Dimensions (Width & Height with PX / %) ───────── */}
            <GridDimensionsSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 4. Transform & Scale (Size, Rotation, Opacity) ─────────── */}
            <ImageTransformSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
            />

            {/* ── 5. Shadow Effects ──────────────────────────────────────── */}
            <ImageShadowSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
            />
        </div>
    );
}
