"use client";

import React from "react";
import type { CardElement } from "../../../../types/card";
import { getElementShadow } from "../image/imageHelpers";

export type CardEditingField = "heading" | "body" | "button" | null;

export type CardStyleProps = {
    element: CardElement;
    cardBgColor: string;
    cardMinHeight: number;
    shadowStyle: string;
    editingField: CardEditingField;
    setEditingField: (field: CardEditingField) => void;
    onUpdate: (updates: Partial<CardElement>) => void;
    isEraserMode: boolean;
};

export const getCardShadowStyle = (element: CardElement): string => {
    if (String(element.shadow) === "neumorphic") {
        return "16px 16px 36px rgba(0,0,0,0.18), -16px -16px 36px rgba(255,255,255,0.7)";
    }

    return getElementShadow({
        shadow: element.shadow,
        shadowColor: element.shadowColor,
        shadowBlur: element.shadowBlur,
        shadowOffsetX: element.shadowOffsetX,
        shadowOffsetY: element.shadowOffsetY,
        shadowSpread: element.shadowSpread,
        borderColor: element.accentColor || "#387ef0",
    });
};

export const handleCardButtonClick = (
    e: React.MouseEvent,
    buttonLink?: string
) => {
    e.stopPropagation();
    if (buttonLink) {
        let url = buttonLink.trim();
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = "https://" + url;
        }
        window.open(url, "_blank", "noopener,noreferrer");
    }
};

export const handleCardSocialClick = (
    e: React.MouseEvent,
    url?: string
) => {
    e.stopPropagation();
    if (url) {
        let targetUrl = url.trim();
        if (
            !targetUrl.startsWith("http://") &&
            !targetUrl.startsWith("https://")
        ) {
            targetUrl = "https://" + targetUrl;
        }
        window.open(targetUrl, "_blank", "noopener,noreferrer");
    }
};

export function CardEditableText({
    field,
    value,
    style,
    className = "",
    multiline = false,
    editingField,
    setEditingField,
    onUpdate,
    isEraserMode,
    fallbackText,
}: {
    field: "heading" | "body" | "button";
    value: string;
    style: React.CSSProperties;
    className?: string;
    multiline?: boolean;
    editingField: CardEditingField;
    setEditingField: (field: CardEditingField) => void;
    onUpdate: (updates: Partial<CardElement>) => void;
    isEraserMode: boolean;
    fallbackText?: string;
}) {
    const isEditing = editingField === field;

    if (isEditing) {
        if (multiline) {
            return (
                <textarea
                    autoFocus
                    value={value}
                    onChange={(e) => onUpdate({ bodyText: e.target.value })}
                    onBlur={() => setEditingField(null)}
                    onKeyDown={(e) => {
                        if (e.key === "Escape") setEditingField(null);
                    }}
                    className="w-full rounded bg-gray-900/90 p-1.5 text-inherit outline-none ring-1 ring-blue-500"
                    rows={3}
                    style={style}
                />
            );
        }

        return (
            <input
                autoFocus
                type="text"
                value={value}
                onChange={(e) => {
                    if (field === "heading")
                        onUpdate({ heading: e.target.value });
                    if (field === "button")
                        onUpdate({ buttonText: e.target.value });
                }}
                onBlur={() => setEditingField(null)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === "Escape")
                        setEditingField(null);
                }}
                className="w-full rounded bg-gray-900/90 px-1.5 py-0.5 text-inherit outline-none ring-1 ring-blue-500"
                style={style}
            />
        );
    }

    return (
        <span
            onDoubleClick={(e) => {
                if (isEraserMode) return;
                e.stopPropagation();
                setEditingField(field);
            }}
            className={`cursor-text selection:bg-blue-600/30 ${className}`}
            style={style}
            title="Double click to edit directly"
        >
            {value || fallbackText || (field === "button" ? "Click Me" : "(empty)")}
        </span>
    );
}
