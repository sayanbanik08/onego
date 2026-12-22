"use client";

import React from "react";
import { Share2, UserCircle2, Smile, UploadCloud } from "lucide-react";
import type { IconElement, IconType } from "../../../types/icon-types";

type IconTypeSectionProps = {
    element: IconElement;
    updateElement: (updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

const ICON_TYPES: { id: IconType; label: string; icon: React.ReactNode; desc: string }[] = [
    {
        id: "social",
        label: "Social Media",
        icon: <Share2 size={15} />,
        desc: "30+ platforms with official brand colors",
    },
    {
        id: "avatar",
        label: "Avatar",
        icon: <UserCircle2 size={15} />,
        desc: "Illustrated 3D, dev & creative personas",
    },
    {
        id: "emoji",
        label: "Emoji",
        icon: <Smile size={15} />,
        desc: "Rich categorized emoji picker library",
    },
    {
        id: "custom",
        label: "Custom",
        icon: <UploadCloud size={15} />,
        desc: "Upload photo with Move & Scale framing",
    },
];

export default function IconTypeSection({
    element,
    updateElement,
    isFloating = false,
}: IconTypeSectionProps) {
    return (
        <div className="w-full min-w-0 max-w-full space-y-2">
            <h4 className="text-xs font-medium text-gray-300">Choose Icon Type</h4>
            <div className={`grid grid-cols-2 gap-1.5 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                {ICON_TYPES.map((type) => {
                    const isSelected = element.iconType === type.id;
                    return (
                        <button
                            key={type.id}
                            type="button"
                            onClick={() => updateElement({ iconType: type.id })}
                            className={`flex min-w-0 flex-col items-center justify-center gap-1.5 border p-2.5 text-center text-xs transition ${
                                isSelected
                                    ? "border-neutral-400 bg-neutral-700 text-white font-semibold"
                                    : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-neutral-400 hover:text-white"
                            }`}
                        >
                            <span className={isSelected ? "text-white" : "text-gray-400"}>
                                {type.icon}
                            </span>
                            <span className="font-medium">{type.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
