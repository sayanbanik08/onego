"use client";

import React from "react";
import Image from "next/image";
import { Image as ImageIcon, RefreshCw, Trash2, Upload } from "lucide-react";
import type { GridElement } from "../../../types/grid";
import { getGridRenderedCellCount } from "../../canvas/elements/grid/gridHelpers";

type GridStylingSectionProps = {
    element: GridElement;
    updateElement: (updates: Partial<GridElement>) => void;
    isFloating?: boolean;
};

const COLOR_PALETTE = [
    "rgba(255, 255, 255, 0.03)",
    "#18181b",
    "#09090b",
    "#1e1b4b",
    "#0f172a",
    "#065f46",
    "#991b1b",
    "#ffffff",
];

const BORDER_PALETTE = [
    "rgba(255, 255, 255, 0.15)",
    "#3f3f46",
    "#3b82f6",
    "#10b981",
    "#ec4899",
    "#eab308",
    "#ffffff",
    "#000000",
];

export default function GridStylingSection({
    element,
    updateElement,
    isFloating = false,
}: GridStylingSectionProps) {
    const [uploadError, setUploadError] = React.useState<string | null>(null);
    const cellImagesRef = React.useRef(element.cellImages ?? []);

    React.useEffect(() => {
        cellImagesRef.current = element.cellImages ?? [];
    }, [element.cellImages]);

    const getValidHexColor = (colorStr?: string, defaultHex = "#3f3f46") => {
        if (!colorStr || colorStr === "transparent" || colorStr.startsWith("rgba"))
            return defaultHex;
        if (colorStr.startsWith("#")) {
            if (colorStr.length >= 7) return colorStr.slice(0, 7);
            return colorStr;
        }
        return defaultHex;
    };

    const handleCardImageUpload = (
        index: number,
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const input = event.currentTarget;
        const file = input.files?.[0];
        input.value = "";
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                setUploadError(`Could not read the image for card ${index + 1}.`);
                return;
            }

            const cellImages = [...cellImagesRef.current];
            cellImages[index] = reader.result;
            cellImagesRef.current = cellImages;
            updateElement({ cellImages });
            setUploadError(null);
        };
        reader.onerror = () => {
            setUploadError(`Could not read the image for card ${index + 1}.`);
        };
        reader.readAsDataURL(file);
    };

    const removeCardImage = (index: number) => {
        const cellImages = [...cellImagesRef.current];
        cellImages[index] = "";
        cellImagesRef.current = cellImages;
        updateElement({ cellImages });
        setUploadError(null);
    };

    const cardCount = getGridRenderedCellCount(element);

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Cell Styling</h3>
            <div className={`w-full min-w-0 max-w-full space-y-3 overflow-hidden border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* ── 1. Corner Radius (PX & %) ───────────────────────────────── */}
            <div className="space-y-1">
                <div className="text-xs font-medium text-gray-200">Corner Radius</div>
                <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="flex items-center justify-between gap-2 text-xs">
                        <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                            Round cell corners
                        </span>
                        <div className="flex items-center gap-2">
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.cellBorderRadius}
                                {element.cellBorderRadiusUnit || "px"}
                            </span>
                            <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                            <button
                                type="button"
                                onClick={() =>
                                    updateElement({ cellBorderRadiusUnit: "px" })
                                }
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    element.cellBorderRadiusUnit === "px"
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                }`}
                            >
                                PX
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    updateElement({ cellBorderRadiusUnit: "%" })
                                }
                                className={`px-1.5 py-0.5 text-[10px] ${
                                    element.cellBorderRadiusUnit === "%"
                                        ? "bg-neutral-600 text-white font-medium"
                                        : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                }`}
                            >
                                %
                            </button>
                            </div>
                        </div>
                    </div>
                    <input
                        type="range"
                        min={0}
                        max={element.cellBorderRadiusUnit === "%" ? 50 : 60}
                        step={1}
                        value={element.cellBorderRadius ?? 16}
                        onChange={(e) =>
                            updateElement({ cellBorderRadius: Number(e.target.value) })
                        }
                        className="w-full cursor-pointer accent-neutral-400"
                    />
                </div>
            </div>

            {/* ── 2. Border Styling (Color, Width, Style) ────────────────── */}
            <div className="space-y-3">
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Border Style</div>
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-center justify-between gap-2">
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Choose the outline pattern
                            </span>
                            <select
                                value={element.cellBorderStyle}
                                onChange={(e) =>
                                    updateElement({
                                        cellBorderStyle: e.target.value as any,
                                    })
                                }
                                className="w-1/2 min-w-0 border border-neutral-500 bg-neutral-950 px-2 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                            >
                                <option value="dashed">Dashed</option>
                                <option value="solid">Solid</option>
                                <option value="dotted">Dotted</option>
                                <option value="none">None</option>
                            </select>
                        </div>
                    </div>
                </div>

                {element.cellBorderStyle !== "none" && (
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Border Color</div>
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                            Cell border color
                        </span>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={getValidHexColor(element.cellBorderColor, "#3f3f46")}
                                onChange={(e) =>
                                    updateElement({ cellBorderColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`max-w-[70px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.cellBorderColor}
                            </span>
                        </div>
                    </div>

                    {/* Quick border color dots */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                        {BORDER_PALETTE.map((c, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => updateElement({ cellBorderColor: c })}
                                style={{ backgroundColor: c }}
                                className={`h-5 w-5 rounded-full border transition ${
                                    element.cellBorderColor === c
                                        ? "border-neutral-200 ring-2 ring-neutral-400/50 scale-110"
                                        : "border-neutral-700 hover:scale-105"
                                }`}
                                title={c}
                            />
                        ))}
                    </div>
                    </div>
                </div>
                )}

                {element.cellBorderStyle !== "none" && (
                <div className="space-y-1">
                    <div className="text-xs font-medium text-gray-200">Border Width</div>
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                                Border thickness
                            </span>
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.cellBorderWidth}px
                            </span>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={8}
                            step={0.5}
                            value={element.cellBorderWidth}
                            onChange={(e) =>
                                updateElement({
                                    cellBorderWidth: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
                )}
            </div>

            {/* ── 3. Cell Fill / Background Color ────────────────────────── */}
            <div className="space-y-1">
                <div className="text-xs font-medium text-gray-200">Cell Fill Color</div>
                <div className={`space-y-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="flex items-center justify-between gap-2">
                        <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                            Cell background color
                        </span>
                        <div className="flex items-center gap-2">
                            <input
                                type="color"
                                value={getValidHexColor(element.cellBgColor, "#18181b")}
                                onChange={(e) =>
                                    updateElement({ cellBgColor: e.target.value })
                                }
                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900"
                            />
                            <span className={`max-w-[70px] truncate font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {element.cellBgColor}
                            </span>
                        </div>
                    </div>

                    {/* Quick fill color preset dots */}
                    <div className="flex items-center gap-1.5 pt-0.5">
                        {COLOR_PALETTE.map((c, i) => (
                            <button
                                key={i}
                                type="button"
                                onClick={() => updateElement({ cellBgColor: c })}
                                style={{ backgroundColor: c }}
                                className={`h-5 w-5 rounded-full border transition ${
                                    element.cellBgColor === c
                                        ? "border-neutral-200 ring-2 ring-neutral-400/50 scale-110"
                                        : "border-neutral-700 hover:scale-105"
                                }`}
                                title={c}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* ── 4. Per-card Images ────────────────────────────────────── */}
            <div className="space-y-1">
                <div className="text-xs font-medium text-gray-200">Card Images</div>
                <div className={`space-y-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <p className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                        Upload an image for each card. Images stretch edge-to-edge without cropping.
                    </p>
                    {uploadError && (
                        <p role="alert" className="text-[10px] text-red-400">
                            {uploadError}
                        </p>
                    )}
                    <div
                        className="grid max-h-72 gap-2 overflow-y-auto pr-1"
                        style={{
                            gridTemplateColumns:
                                "repeat(auto-fit, minmax(min(100%, 8.5rem), 1fr))",
                        }}
                    >
                        {Array.from({ length: cardCount }, (_, index) => {
                            const imageUrl = element.cellImages?.[index] ?? "";
                            const inputId = `grid-${element.id}-card-image-${index}`;

                            return (
                                <div
                                    key={index}
                                    className={`min-w-0 space-y-1.5 border p-1.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}
                                >
                                    <div className="flex items-center justify-between gap-1">
                                        <span className="truncate text-[10px] text-gray-300">
                                            Card {index + 1}
                                        </span>
                                        {imageUrl && (
                                            <span className="shrink-0 text-[9px] text-emerald-400">
                                                Active
                                            </span>
                                        )}
                                    </div>
                                    <div className="relative aspect-[4/3] overflow-hidden border border-neutral-700 bg-neutral-950">
                                        {imageUrl ? (
                                            <Image
                                                src={imageUrl}
                                                alt={`Card ${index + 1} image preview`}
                                                draggable={false}
                                                fill
                                                sizes="(max-width: 768px) 50vw, 200px"
                                                unoptimized
                                                style={{ objectFit: "fill" }}
                                            />
                                        ) : (
                                            <div className="flex h-full flex-col items-center justify-center gap-1 text-[10px] text-gray-500">
                                                <ImageIcon size={16} />
                                                <span>No image</span>
                                            </div>
                                        )}
                                    </div>
                                    <input
                                        id={inputId}
                                        type="file"
                                        accept="image/*"
                                        onChange={(event) =>
                                            handleCardImageUpload(index, event)
                                        }
                                        className="hidden"
                                    />
                                    <div className="flex items-center gap-1">
                                        <label
                                            htmlFor={inputId}
                                            title={imageUrl ? "Replace image" : "Upload image"}
                                            className="flex h-8 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1 border border-neutral-500 bg-neutral-800 px-1 text-[10px] font-medium text-gray-200 transition hover:border-neutral-300 hover:bg-neutral-700"
                                        >
                                            {imageUrl ? (
                                                <RefreshCw size={12} className="shrink-0" />
                                            ) : (
                                                <Upload size={12} className="shrink-0" />
                                            )}
                                            <span className="min-w-0 truncate">
                                                {imageUrl ? "Replace" : "Upload"}
                                            </span>
                                        </label>
                                        {imageUrl && (
                                            <button
                                                type="button"
                                                onClick={() => removeCardImage(index)}
                                                title={`Remove image from card ${index + 1}`}
                                                aria-label={`Remove image from card ${index + 1}`}
                                                className="flex h-8 w-7 shrink-0 items-center justify-center border border-red-900 bg-red-950/40 text-red-400 transition hover:bg-red-900/60"
                                            >
                                                <Trash2 size={12} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* ── 5. Visual Indicators Toggles ───────────────────────────── */}
            <div className="space-y-1">
                <div className="text-xs font-medium text-gray-200">Cell Display Options</div>
                <div className={`space-y-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                {/* Show Cell Numbers Toggle */}
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Show Slot Numbers (#1, #2)</span>
                    <input
                        type="checkbox"
                        checked={element.showCellNumbers}
                        onChange={(e) =>
                            updateElement({ showCellNumbers: e.target.checked })
                        }
                        className="h-4 w-4 cursor-pointer border-neutral-500 bg-neutral-900 accent-neutral-500"
                    />
                </div>

                {/* Show Plus Icon Toggle */}
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Show Drop / Plus Icon</span>
                    <input
                        type="checkbox"
                        checked={element.showPlusIcon}
                        onChange={(e) =>
                            updateElement({ showPlusIcon: e.target.checked })
                        }
                        className="h-4 w-4 cursor-pointer border-neutral-500 bg-neutral-900 accent-neutral-500"
                    />
                </div>

                {/* Skeleton Pulse Toggle */}
                <div className="flex items-center justify-between text-xs">
                    <span className={isFloating ? "text-white" : "text-gray-400"}>Subtle Shimmer Pulse</span>
                    <input
                        type="checkbox"
                        checked={element.skeletonPulse}
                        onChange={(e) =>
                            updateElement({ skeletonPulse: e.target.checked })
                        }
                        className="h-4 w-4 cursor-pointer border-neutral-500 bg-neutral-900 accent-neutral-500"
                    />
                </div>
                </div>
            </div>
            </div>
        </section>
    );
}
