"use client";

import React from "react";
import type { IconElement } from "../../../types/icon-types";
import IconTypeSection from "./IconTypeSection";
import IconLibrariesSection from "./IconLibrariesSection";
import IconLinkSection from "./IconLinkSection";
import IconThemesSection from "./IconThemesSection";
import IconStylingSection from "./IconStylingSection";
import IconDimensionsSection from "./IconDimensionsSection";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";

type IconPropertiesProps = {
    selectedElement: IconElement;
    updateElement: (id: string, updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

export default function IconProperties({
    selectedElement,
    updateElement,
    isFloating = false,
}: IconPropertiesProps) {
    const handleUpdate = (updates: Partial<IconElement>) => {
        updateElement(selectedElement.id, updates);
    };

    return (
        <div className="flex w-full min-w-0 flex-col gap-5 overflow-x-hidden pb-8">
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {selectedElement.serialNumber}
                </div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Icon
                </div>
            </div>

            {/* ── 1. Icon Type & Library ─────────────────────────────────── */}
            <section className="w-full min-w-0 max-w-full space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Icon Type & Library</h3>
                <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <IconTypeSection
                        element={selectedElement}
                        updateElement={handleUpdate}
                        isFloating={isFloating}
                    />
                    <IconLibrariesSection
                        element={selectedElement}
                        updateElement={handleUpdate}
                        isFloating={isFloating}
                    />
                </div>
            </section>

            {/* ── 2. Themes ──────────────────────────────────────────────── */}
            <IconThemesSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 3. Map To (Redirect Link) ──────────────────────────────── */}
            <IconLinkSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 4. Styling & Frame (Remove Background, colors, borders) ── */}
            <IconStylingSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 5. Dimensions (Width & Height with PX / %) ────────────── */}
            <IconDimensionsSection
                element={selectedElement}
                updateElement={handleUpdate}
                isFloating={isFloating}
            />

            {/* ── 6. Transform (Scale Size, Rotation, Opacity) ───────────── */}
            <ImageTransformSection
                element={selectedElement}
                updateElement={handleUpdate}
                appearance="neutral"
                isFloating={isFloating}
            />

            {/* ── 7. Shadow Effects (Hidden when Remove Background is ON) ── */}
            {!selectedElement.removeBackground && (
                <ImageShadowSection
                    element={selectedElement}
                    updateElement={handleUpdate}
                    appearance="neutral"
                    isFloating={isFloating}
                />
            )}
        </div>
    );
}
