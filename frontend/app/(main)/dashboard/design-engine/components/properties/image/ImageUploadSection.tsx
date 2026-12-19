"use client";

import React, { useState, useRef } from "react";
import {
    Upload,
    Trash2,
    Crop,
    Sparkles,
    Check,
    Circle,
    Square,
    RectangleHorizontal,
    Hexagon,
    Gem,
} from "lucide-react";
import type { ImageElement, ImageCustomCrop, ImageFrameShape } from "../../../types/image";
import ImageMoveAndScaleModal from "./ImageMoveAndScaleModal";

type ImageUploadSectionProps = {
    element: ImageElement;
    updateElement: (updates: Partial<ImageElement>) => void;
    isFloating?: boolean;
};

const SAMPLE_PRESET_IMAGES = [
    {
        label: "Neon Cyber",
        url: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Portrait",
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Minimal Architecture",
        url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Abstract 3D",
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Nordic Minimal",
        url: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Cyberpunk Street",
        url: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Gradient Fluid",
        url: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80",
    },
    {
        label: "Nature Landscape",
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80",
    },
];

const FRAME_SHAPES: { id: ImageFrameShape; label: string; icon: React.ReactNode }[] = [
    { id: "circle", label: "Circle", icon: <Circle size={12} /> },
    { id: "square", label: "Square", icon: <Square size={12} /> },
    { id: "rounded", label: "Rounded", icon: <RectangleHorizontal size={12} /> },
    { id: "hexagon", label: "Hexagon", icon: <Hexagon size={12} /> },
    { id: "diamond", label: "Diamond", icon: <Gem size={12} /> },
    { id: "blob", label: "Blob", icon: <span className="text-[11px]">💧</span> },
];

export default function ImageUploadSection({
    element,
    updateElement,
    isFloating = false,
}: ImageUploadSectionProps) {
    const [isMoveScaleModalOpen, setIsMoveScaleModalOpen] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const result = event.target?.result as string;
            if (result) {
                updateElement({
                    imageUrl: result,
                    imageCrop: { x: 0, y: 0, scale: 1 },
                });
                setIsMoveScaleModalOpen(true);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleSaveCrop = (crop: ImageCustomCrop, shape?: ImageFrameShape) => {
        updateElement({
            imageCrop: crop,
            ...(shape ? { frameShape: shape } : {}),
        });
    };

    return (
        <section className="w-full min-w-0 max-w-full space-y-3 overflow-hidden">
            <h3 className="text-sm font-medium text-gray-200">Custom Image Upload</h3>
            <div className={`space-y-4 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            {/* Hidden File Input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
            />

            {/* Upload / Replace Controls */}
            {element.imageUrl ? (
                <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5">
                    <div className="text-xs font-medium text-gray-300">
                        Image Actions
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                        <div className="flex h-9 items-center justify-center bg-neutral-800 px-1 text-center text-[10px] text-gray-300">
                            Active Image
                        </div>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="flex h-9 min-w-0 items-center justify-center gap-1 bg-neutral-800 px-1 text-[10px] font-medium text-gray-300 transition hover:bg-neutral-700 hover:text-white active:scale-[0.99]"
                        >
                            <Upload size={13} />
                            <span className="truncate">Replace Image</span>
                        </button>
                        <button
                            type="button"
                            onClick={() =>
                                updateElement({
                                    imageUrl: "",
                                    imageCrop: { x: 0, y: 0, scale: 1 },
                                })
                            }
                            className="flex h-9 items-center justify-center bg-red-950/40 text-red-400 transition hover:bg-red-900/60"
                            title="Remove Image"
                        >
                            <Trash2 size={13} />
                        </button>
                    </div>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex h-9 w-full items-center justify-center gap-2 border border-neutral-700 bg-neutral-950 px-3 text-xs font-medium text-gray-300 transition hover:border-white hover:bg-neutral-800 hover:text-white active:scale-[0.99]"
                >
                    <Upload size={14} />
                    <span>Upload Image</span>
                </button>
            )}

            {/* Frame Shape Selector */}
            <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-300 font-medium">Frame Shape</span>
                    <span className="text-[10px] text-gray-500 capitalize">
                        {element.frameShape || "rounded"}
                    </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                    {FRAME_SHAPES.map((shape) => {
                        const isSelected = element.frameShape === shape.id;
                        return (
                            <button
                                key={shape.id}
                                type="button"
                                onClick={() => updateElement({ frameShape: shape.id })}
                                className={`flex items-center justify-center gap-1.5 border px-2 py-1.5 text-xs transition ${
                                    isSelected
                                        ? "border-white bg-neutral-700 text-white font-medium"
                                        : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-white hover:text-white"
                                }`}
                            >
                                {shape.icon}
                                <span className="text-[11px]">{shape.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Interactive Framing & Crop Section */}
            {element.imageUrl ? (
                <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5">
                    <div className="flex items-center gap-3">
                        {/* Thumbnail preview with current crop and shape */}
                        <div
                            className={`relative h-14 w-14 overflow-hidden border border-white/20 bg-black shrink-0 ${
                                element.frameShape === "circle"
                                    ? "rounded-full"
                                    : element.frameShape === "square"
                                    ? "rounded-none"
                                    : "rounded-lg"
                            }`}
                        >
                            <img
                                src={element.imageUrl}
                                alt="Preview"
                                className="h-full w-full object-cover"
                                style={{
                                    transform: `translate(${element.imageCrop?.x ?? 0}%, ${element.imageCrop?.y ?? 0}%) scale(${element.imageCrop?.scale ?? 1})`,
                                    transformOrigin: "center center",
                                }}
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium text-gray-300 truncate">
                                Position & Scale
                            </div>
                            <div className="text-[10px] text-gray-400 mt-0.5">
                                Zoom: {Math.round((element.imageCrop?.scale ?? 1) * 100)}% • Offset: (
                                {element.imageCrop?.x ?? 0}, {element.imageCrop?.y ?? 0})
                            </div>
                        </div>
                    </div>

                    {/* Move and Scale Adjustment Button */}
                    <button
                        type="button"
                        onClick={() => setIsMoveScaleModalOpen(true)}
                        className="flex w-full items-center justify-center gap-2 border border-neutral-600 bg-neutral-800 px-3 py-1.5 text-xs font-medium text-white hover:border-white hover:bg-neutral-700 transition active:scale-[0.99]"
                    >
                        <Crop size={14} className="text-gray-300" />
                        <span>Adjust / Move & Scale Framing</span>
                    </button>
                </div>
            ) : (
                <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5 text-center">
                    <p className="text-xs text-gray-500">
                        Upload an image from device or choose a preset below.
                    </p>
                </div>
            )}

            {/* Sample Preset Images */}
            <div className="space-y-2 border border-neutral-700 bg-neutral-950 p-2.5">
                <div className="flex items-center justify-between text-xs font-medium text-gray-300">
                    <span className="flex items-center gap-1">
                        <Sparkles size={11} className="text-yellow-400" />
                        Or pick a sample preset:
                    </span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                    {SAMPLE_PRESET_IMAGES.map((sample, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => {
                                updateElement({
                                    imageUrl: sample.url,
                                    imageCrop: { x: 0, y: 0, scale: 1 },
                                });
                                setIsMoveScaleModalOpen(true);
                            }}
                            className="group relative h-12 w-full overflow-hidden border border-neutral-700 hover:border-white transition"
                            title={sample.label}
                        >
                            <img
                                src={sample.url}
                                alt={sample.label}
                                className="h-full w-full object-cover group-hover:scale-105 transition"
                            />
                            {element.imageUrl === sample.url && (
                                <div className="absolute inset-0 flex items-center justify-center bg-neutral-600/60">
                                    <Check size={14} className="text-white" />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            </div>
            {/* Move & Scale Modal */}
            <ImageMoveAndScaleModal
                isOpen={isMoveScaleModalOpen}
                imageUrl={element.imageUrl}
                initialCrop={element.imageCrop}
                frameShape={element.frameShape}
                onClose={() => setIsMoveScaleModalOpen(false)}
                onSave={handleSaveCrop}
            />
        </section>
    );
}
