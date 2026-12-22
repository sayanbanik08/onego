"use client";

import React, { useState, useRef } from "react";
import {
    Crop,
    Upload,
    Check,
    Sparkles,
    Trash2,
    RefreshCw,
} from "lucide-react";
import type { IconElement, IconCustomCrop } from "../../../types/icon-types";
import {
    SOCIAL_MEDIA_ICONS,
    AVATAR_ICONS,
    EMOJI_CATEGORIES,
} from "../../canvas/elements/icon/iconLibraries";
import IconMoveAndScaleModal from "./IconMoveAndScaleModal";

type IconLibrariesSectionProps = {
    element: IconElement;
    updateElement: (updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

const SAMPLE_CUSTOM_IMAGES = [
    {
        label: "Modern Portrait",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    },
    {
        label: "Dev at Work",
        url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    },
    {
        label: "Cyberpunk Glow",
        url: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=400&q=80",
    },
    {
        label: "Creative Girl",
        url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    },
];

export default function IconLibrariesSection({
    element,
    updateElement,
    isFloating = false,
}: IconLibrariesSectionProps) {
    const [socialCategory, setSocialCategory] = useState<string>("all");
    const [avatarCategory, setAvatarCategory] = useState<string>("all");
    const [activeEmojiCategory, setActiveEmojiCategory] = useState<string>(
        EMOJI_CATEGORIES[0].category
    );
    const [isMoveScaleModalOpen, setIsMoveScaleModalOpen] = useState(false);

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // ── Handle Custom File Upload ──
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
            const dataUrl = uploadEvent.target?.result as string;
            updateElement({
                customImageUrl: dataUrl,
                customImageCrop: { x: 0, y: 0, scale: 1.2 },
            });
            // Automatically open Move and Scale editor for framing!
            setIsMoveScaleModalOpen(true);
        };
        reader.readAsDataURL(file);
    };

    const handleSaveCrop = (crop: IconCustomCrop) => {
        updateElement({ customImageCrop: crop });
    };

    return (
        <div className="w-full min-w-0 max-w-full space-y-3">
            <h4 className="text-xs font-medium text-gray-300">
                {element.iconType === "social"
                    ? "Social Media Library"
                    : element.iconType === "avatar"
                        ? "Avatar Icons Library"
                        : element.iconType === "emoji"
                            ? "Emoji Picker Library"
                            : "Custom Image Upload"}
            </h4>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            {/* ── 1. SOCIAL MEDIA LIBRARY ──────────────────────────────────── */}
            {element.iconType === "social" && (
                <div className="space-y-2.5">
                    {/* Category Filter Pills */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] no-scrollbar">
                        {["all", "social", "dev", "media", "chat", "creative"].map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSocialCategory(cat)}
                                className={`rounded-md px-2 py-0.5 capitalize transition shrink-0 ${
                                    socialCategory === cat
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "bg-neutral-950 text-gray-400 hover:text-white"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Icon Grid */}
                    <div className="grid grid-cols-4 gap-1.5 max-h-52 overflow-y-auto pr-1">
                        {SOCIAL_MEDIA_ICONS.filter(
                            (item) =>
                                socialCategory === "all" ||
                                item.category === socialCategory
                        ).map((item) => {
                            const isSelected = element.socialIconId === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() =>
                                        updateElement({ socialIconId: item.id })
                                    }
                                    title={item.name}
                                    aria-label={item.name}
                                    className={`group flex aspect-square w-full self-start flex-col items-center justify-center rounded-full border p-1.5 text-center transition ${
                                        isSelected
                                            ? "border-neutral-400 bg-neutral-700 text-white"
                                            : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-neutral-400 hover:bg-neutral-800 hover:text-white"
                                    }`}
                                >
                                    <div style={{ color: item.brandColor }}>
                                        {item.svg({ size: 20 })}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ── 2. AVATAR ICONS LIBRARY ──────────────────────────────────── */}
            {element.iconType === "avatar" && (
                <div className="space-y-2.5">
                    {/* Category Filter */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px] no-scrollbar">
                        {["all", "coder", "creatives", "3d", "minimal"].map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setAvatarCategory(cat)}
                                className={`rounded-md px-2 py-0.5 capitalize transition shrink-0 ${
                                    avatarCategory === cat
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "bg-neutral-950 text-gray-400 hover:text-white"
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Avatar Grid */}
                    <div className="grid grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
                        {AVATAR_ICONS.filter((item) => {
                            return (
                                avatarCategory === "all" ||
                                item.category === avatarCategory
                            );
                        }).map((item) => {
                            const isSelected = element.avatarIconId === item.id;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() =>
                                        updateElement({ avatarIconId: item.id })
                                    }
                                    title={item.name}
                                    aria-label={item.name}
                                    className={`flex h-16 w-16 self-start justify-self-center flex-col items-center justify-center rounded-full border p-2 text-center transition ${
                                        isSelected
                                            ? "border-neutral-400 bg-neutral-700 text-white"
                                            : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-neutral-400 hover:bg-neutral-800 hover:text-white"
                                    }`}
                                >
                                    <div className="flex h-10 w-10 items-center justify-center">
                                        {item.svg({ size: 36 })}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ── 3. EMOJI PICKER LIBRARY ──────────────────────────────────── */}
            {element.iconType === "emoji" && (
                <div className="space-y-2.5">
                    {/* Emoji Category Tabs */}
                    <div className="flex items-center gap-1 overflow-x-auto pb-1 text-xs no-scrollbar">
                        {EMOJI_CATEGORIES.map((cat) => (
                            <button
                                key={cat.category}
                                type="button"
                                onClick={() => setActiveEmojiCategory(cat.category)}
                                title={cat.category}
                                className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs transition shrink-0 ${
                                    activeEmojiCategory === cat.category
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "bg-neutral-950 text-gray-400 hover:text-white"
                                }`}
                            >
                                <span>{cat.icon}</span>
                                <span className="text-[10px] hidden sm:inline">
                                    {cat.category.split(" ")[0]}
                                </span>
                            </button>
                        ))}
                    </div>

                    {/* Emoji Grid */}
                    <div className="grid grid-cols-6 gap-1 max-h-48 overflow-y-auto pr-1">
                        {(() => {
                            const list =
                                EMOJI_CATEGORIES.find(
                                    (c) => c.category === activeEmojiCategory
                                )?.emojis || [];

                            return list.map((em, idx) => {
                                const isSelected = element.emoji === em;
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => updateElement({ emoji: em })}
                                        title={em}
                                        aria-label={em}
                                        className={`flex h-8 w-8 items-center justify-center rounded-full text-lg transition active:scale-95 ${
                                            isSelected
                                                ? "border border-neutral-400 bg-neutral-700"
                                                : "hover:bg-neutral-800"
                                        }`}
                                    >
                                        {em}
                                    </button>
                                );
                            });
                        })()}
                    </div>
                </div>
            )}

            {/* ── 4. CUSTOM (IMAGE UPLOAD & MOVE / SCALE) ──────────────────── */}
            {element.iconType === "custom" && (
                <div className="space-y-3">
                    {/* Hidden File Input */}
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                    />

                    {/* Upload / Replace Button */}
                    <div className="flex min-w-0 items-center gap-1.5">
                        {element.customImageUrl && (
                            <span className="flex h-10 shrink-0 items-center border border-emerald-800 bg-emerald-950/60 px-1.5 text-[10px] text-emerald-400">
                                <span className="text-center leading-tight">Active<br />Image</span>
                            </span>
                        )}
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            title={element.customImageUrl ? "Replace Image" : "Upload Image"}
                            className="flex h-10 min-w-0 flex-1 items-center justify-center gap-1 border border-neutral-500 bg-neutral-800 px-1 text-[11px] font-medium leading-tight text-gray-200 transition hover:border-neutral-300 hover:bg-neutral-700 active:scale-[0.99]"
                        >
                            {element.customImageUrl ? (
                                <RefreshCw size={14} className="shrink-0 -translate-x-1" />
                            ) : (
                                <Upload size={14} className="shrink-0" />
                            )}
                            <span className="min-w-0 text-center">
                                {element.customImageUrl ? (
                                    <>Replace<br />Image</>
                                ) : (
                                    "Upload Image"
                                )}
                            </span>
                        </button>

                        {element.customImageUrl && (
                            <button
                                type="button"
                                onClick={() =>
                                    updateElement({
                                        customImageUrl: "",
                                        customImageCrop: { x: 0, y: 0, scale: 1 },
                                    })
                                }
                                className="flex h-10 w-10 shrink-0 items-center justify-center border border-red-900 bg-red-950/40 text-red-400 hover:bg-red-900/60 transition"
                                title="Remove Image"
                            >
                                <Trash2 size={13} />
                            </button>
                        )}
                    </div>

                    {/* Interactive Framing & Crop Section */}
                    {element.customImageUrl ? (
                        <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5">
                            <div className="flex items-center gap-3">
                                {/* Thumbnail preview with current crop */}
                                <div className="relative h-14 w-14 overflow-hidden rounded-full border border-white/20 bg-black shrink-0">
                                    <img
                                        src={element.customImageUrl}
                                        alt="Preview"
                                        className="h-full w-full object-cover"
                                        style={{
                                            transform: `translate(${element.customImageCrop?.x ?? 0}%, ${element.customImageCrop?.y ?? 0}%) scale(${element.customImageCrop?.scale ?? 1})`,
                                            transformOrigin: "center center",
                                        }}
                                    />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="text-xs font-medium text-white truncate">
                                        Position & Scale
                                    </div>
                                    <div className="text-[10px] text-gray-400 mt-0.5">
                                        Zoom: {Math.round((element.customImageCrop?.scale ?? 1) * 100)}% • Offset: ({element.customImageCrop?.x ?? 0}, {element.customImageCrop?.y ?? 0})
                                    </div>
                                </div>
                            </div>

                            {/* Move and Scale Adjustment Button */}
                            <button
                                type="button"
                                onClick={() => setIsMoveScaleModalOpen(true)}
                                className="flex w-full items-center justify-center gap-2 border border-neutral-500 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-white transition hover:border-neutral-300 hover:bg-neutral-700 active:scale-[0.99]"
                            >
                                <Crop size={14} className="text-gray-400" />
                                <span>Adjust / Move & Scale Framing</span>
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-lg border border-dashed border-gray-800 p-3 text-center">
                            <p className="text-xs text-gray-500">
                                Upload an image from device or choose a preset below.
                            </p>
                        </div>
                    )}

                    {/* Sample Preset Images */}
                    <div className="space-y-1.5 pt-1">
                        <div className="flex items-center justify-between text-[11px] text-gray-400">
                            <span className="flex items-center gap-1">
                                <Sparkles size={11} className="text-yellow-400" />
                                Or pick a sample preset:
                            </span>
                        </div>
                        <div className="grid grid-cols-4 gap-1.5">
                            {SAMPLE_CUSTOM_IMAGES.map((sample, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => {
                                        updateElement({
                                            customImageUrl: sample.url,
                                            customImageCrop: { x: 0, y: 0, scale: 1.2 },
                                        });
                                        setIsMoveScaleModalOpen(true);
                                    }}
                                    className="group relative h-12 w-full overflow-hidden border border-neutral-700 transition hover:border-neutral-300"
                                    title={sample.label}
                                >
                                    <img
                                        src={sample.url}
                                        alt={sample.label}
                                        className="h-full w-full object-cover group-hover:scale-105 transition"
                                    />
                                    {element.customImageUrl === sample.url && (
                                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-600/50">
                                            <Check size={14} className="text-white" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            </div>
            <IconMoveAndScaleModal
                isOpen={isMoveScaleModalOpen}
                imageUrl={element.customImageUrl}
                initialCrop={element.customImageCrop}
                onClose={() => setIsMoveScaleModalOpen(false)}
                onSave={handleSaveCrop}
            />
        </div>
    );
}
