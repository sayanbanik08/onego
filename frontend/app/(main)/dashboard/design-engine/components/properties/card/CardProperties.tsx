"use client";

import React from "react";
import type { CardElement } from "../../../types/card";
import { CardThemesSection } from "./CardThemesSection";
import { CardDimensionsSection } from "./CardDimensionsSection";
import { CardStylingSection } from "./CardStylingSection";
import { CardContentSection } from "./CardContentSection";
import { CardButtonSection } from "./CardButtonSection";
import { CardSocialMarqueeSection } from "./CardSocialMarqueeSection";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";

type CardPropertiesProps = {
    selectedElement: CardElement;
    updateElement: (id: string, updates: Partial<CardElement>) => void;
    isFloating?: boolean;
};

export default function CardProperties({
    selectedElement: el,
    updateElement,
    isFloating = false,
}: CardPropertiesProps) {
    const up = (updates: Partial<CardElement>) =>
        updateElement(el.id, updates);

    const isSocialMarquee = el.design === "social-marquee";

    return (
        <div className="flex w-full max-w-full min-w-0 flex-col gap-5 overflow-x-hidden pb-8">
            {/* ── Element Header Info ─────────────────────────── */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {el.serialNumber}
                </div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Card
                </div>
            </div>

            {/* ── Card Themes (4 Styles) ─────────────────────── */}
            <CardThemesSection element={el} updateElement={up} isFloating={isFloating} />

            {/* ── Section 1 & 2: Heading & Body Text (Hidden for Social Marquee) ─ */}
            {!isSocialMarquee && (
                <CardContentSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Section 3: Button (Optional, Hidden for Social) */}
            {!isSocialMarquee && (
                <CardButtonSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Card Styling (Hidden for Social Marquee) ─────── */}
            {!isSocialMarquee && (
                <CardStylingSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Social Marquee Settings (Only for Social Marquee) */}
            {isSocialMarquee && (
                <CardSocialMarqueeSection element={el} updateElement={up} isFloating={isFloating} />
            )}

            {/* ── Dimensions ─────────────────────────────────── */}
            <CardDimensionsSection element={el} updateElement={up} isFloating={isFloating} />

            {/* ── Transform ───────────────────────────────────── */}
            <ImageTransformSection
                element={{ ...el, opacity: el.opacity ?? 1 }}
                updateElement={up}
                appearance="neutral"
                isFloating={isFloating}
            />
            <ImageShadowSection
                element={el}
                updateElement={up}
                appearance="neutral"
                isFloating={isFloating}
            />
        </div>
    );
}
