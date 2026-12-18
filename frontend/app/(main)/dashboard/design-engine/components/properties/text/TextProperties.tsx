import { useState } from "react";
import type { TextElement } from "../../../types/elements";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";

type Props = {
    element: TextElement;
    updateElement: (id: string, updates: Partial<TextElement>) => void;
    isFloating?: boolean;
};

export default function TextProperties({ element, updateElement, isFloating = false }: Props) {
    const [strokeWidthDraft, setStrokeWidthDraft] = useState<string | null>(null);
    const [textBackgroundColor, setTextBackgroundColor] = useState(
        element.backgroundColor && element.backgroundColor !== "transparent"
            ? element.backgroundColor
            : "#ffffff"
    );
    const strokeWidthInputValue = strokeWidthDraft ?? String(element.strokeWidth ?? 0);
    const isBackgroundEnabled =
        Boolean(element.backgroundColor) && element.backgroundColor !== "transparent";

    const textWidth = element.width ?? Math.max(
        80,
        element.text.length * 24 * 0.7 + 20
    );
    const textHeight = element.height ?? Math.max(
        40,
        24 * 1.5 + 10
    );

    return (
        <div className="flex flex-col gap-5">

            {/* Element Information */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {element.serialNumber}
                </div>

                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Text
                </div>
            </div>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Text</h3>
                <div className={`border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <input
                        type="text"
                        value={element.text}
                        onChange={(event) => updateElement(element.id, { text: event.target.value })}
                        className={`w-full border px-2.5 py-2 text-sm text-white outline-none ${isFloating ? "border-white/60" : "border-neutral-500"} bg-neutral-800 focus:border-neutral-300`}
                    />
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Typography</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <label className={`block space-y-1.5 text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Font Family
                        <select
                            value={element.fontFamily}
                            onChange={(event) => updateElement(element.id, { fontFamily: event.target.value })}
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        >
                            {["Arial","Helvetica","Verdana","Tahoma","Trebuchet MS","Georgia","Times New Roman","Garamond","Courier New","Lucida Console","Impact","Comic Sans MS","Arial Black","Palatino Linotype","Book Antiqua"].map((font) => (
                                <option key={font} value={font}>{font}</option>
                            ))}
                        </select>
                    </label>

                    <label className={`block space-y-1.5 text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Font Style
                        <select
                            value={element.fontStyle === "italic-underline" || (element.fontStyle === "italic" && element.underline) ? "italic-underline" : element.underline || element.fontStyle === "underline" ? "underline" : element.fontStyle === "italic" ? "italic" : "normal"}
                            onChange={(event) => {
                                const value = event.target.value;
                                if (value === "italic") updateElement(element.id, { fontStyle: "italic", underline: false });
                                else if (value === "underline") updateElement(element.id, { fontStyle: "underline", underline: true });
                                else if (value === "italic-underline") updateElement(element.id, { fontStyle: "italic-underline", underline: true });
                                else updateElement(element.id, { fontStyle: "normal", underline: false });
                            }}
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        >
                            <option value="normal">Normal</option>
                            <option value="italic">Italic</option>
                            <option value="underline">Underline</option>
                            <option value="italic-underline">Italic & Underline</option>
                        </select>
                    </label>
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Colors</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Color
                        <input type="color" value={element.color} onChange={(event) => updateElement(element.id, { color: event.target.value })} className="h-8 w-10 cursor-pointer border border-neutral-500 bg-transparent p-0.5" />
                    </label>
                    <div className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        <span>Enable Background</span>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={isBackgroundEnabled}
                            aria-label="Enable text background"
                            onClick={() => {
                                if (isBackgroundEnabled) {
                                    setTextBackgroundColor(
                                        element.backgroundColor && element.backgroundColor !== "transparent"
                                            ? element.backgroundColor
                                            : textBackgroundColor
                                    );
                                    updateElement(element.id, {
                                        backgroundColor: "transparent",
                                    });
                                } else {
                                    updateElement(element.id, {
                                        backgroundColor: textBackgroundColor,
                                    });
                                }
                            }}
                            className={`relative h-5 w-9 rounded-full border px-0.5 transition-colors ${
                                isBackgroundEnabled
                                    ? "border-neutral-300 bg-neutral-600"
                                    : "border-neutral-500 bg-neutral-800"
                            }`}
                        >
                            <span
                                className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${
                                    isBackgroundEnabled
                                        ? "translate-x-4"
                                        : "translate-x-0"
                                }`}
                            />
                        </button>
                    </div>
                    {isBackgroundEnabled && (
                        <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Background Color
                            <input
                                type="color"
                                value={textBackgroundColor}
                                onChange={(event) => {
                                    setTextBackgroundColor(event.target.value);
                                    updateElement(element.id, { backgroundColor: event.target.value });
                                }}
                                className="h-8 w-10 cursor-pointer border border-neutral-500 bg-transparent p-0.5"
                            />
                        </label>
                    )}
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Frame Dimensions</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Width</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={element.widthUnit === "%" ? 10 : 24}
                                    max={element.widthUnit === "%" ? 100 : 1200}
                                    value={Math.round(textWidth)}
                                    onChange={(event) =>
                                        updateElement(element.id, {
                                            width: Math.max(1, Number(event.target.value)),
                                        })
                                    }
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                    {(["px", "%"] as const).map((unit) => (
                                        <button
                                            key={unit}
                                            type="button"
                                            onClick={() =>
                                                updateElement(element.id, {
                                                    widthUnit: unit,
                                                    width: unit === "%" ? 100 : Math.round(textWidth),
                                                })
                                            }
                                            className={`px-1.5 py-0.5 text-[10px] ${
                                                (element.widthUnit ?? "px") === unit
                                                    ? "bg-neutral-600 font-medium text-white"
                                                    : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                            }`}
                                        >
                                            {unit === "px" ? "PX" : "%"}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <input
                            type="range"
                            min={element.widthUnit === "%" ? 10 : 24}
                            max={element.widthUnit === "%" ? 100 : 1200}
                            step={1}
                            value={textWidth}
                            onChange={(event) =>
                                updateElement(element.id, {
                                    width: Number(event.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Height</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={element.heightUnit === "%" ? 10 : 24}
                                    max={element.heightUnit === "%" ? 100 : 1120}
                                    value={Math.round(textHeight)}
                                    onChange={(event) =>
                                        updateElement(element.id, {
                                            height: Math.max(1, Number(event.target.value)),
                                        })
                                    }
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                    {(["px", "%"] as const).map((unit) => (
                                        <button
                                            key={unit}
                                            type="button"
                                            onClick={() =>
                                                updateElement(element.id, {
                                                    heightUnit: unit,
                                                    height: unit === "%" ? 100 : Math.round(textHeight),
                                                })
                                            }
                                            className={`px-1.5 py-0.5 text-[10px] ${
                                                (element.heightUnit ?? "px") === unit
                                                    ? "bg-neutral-600 font-medium text-white"
                                                    : "text-gray-400 hover:bg-neutral-700 hover:text-white"
                                            }`}
                                        >
                                            {unit === "px" ? "PX" : "%"}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <input
                            type="range"
                            min={element.heightUnit === "%" ? 10 : 24}
                            max={element.heightUnit === "%" ? 100 : 1120}
                            step={1}
                            value={textHeight}
                            onChange={(event) =>
                                updateElement(element.id, {
                                    height: Number(event.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Stroke Width</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={0}
                                    max={5}
                                    step={0.1}
                                    value={strokeWidthInputValue}
                                    onChange={(event) => {
                                        const value = event.target.value;
                                        setStrokeWidthDraft(value);
                                        if (value === "") return;

                                        const nextStrokeWidth = Number(value);
                                        if (Number.isFinite(nextStrokeWidth) && nextStrokeWidth >= 0 && nextStrokeWidth <= 5) {
                                            updateElement(element.id, { strokeWidth: Math.round(nextStrokeWidth * 10) / 10 });
                                        }
                                    }}
                                    onBlur={() => {
                                        const nextStrokeWidth = Number(strokeWidthDraft ?? element.strokeWidth ?? 0);
                                        if (
                                            strokeWidthDraft !== null &&
                                            strokeWidthDraft !== "" &&
                                            Number.isFinite(nextStrokeWidth) &&
                                            nextStrokeWidth >= 0 &&
                                            nextStrokeWidth <= 5
                                        ) {
                                            updateElement(element.id, { strokeWidth: Math.round(nextStrokeWidth * 10) / 10 });
                                        } else {
                                            setStrokeWidthDraft(null);
                                        }
                                    }}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter") event.currentTarget.blur();
                                    }}
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-[10px] font-medium text-white">PX</div>
                            </div>
                        </div>
                        <input
                            type="range"
                            min={0}
                            max={5}
                            step={0.1}
                            value={element.strokeWidth ?? 0}
                            onChange={(event) => {
                                const nextStrokeWidth = Number(event.target.value);
                                const roundedStrokeWidth = Math.round(nextStrokeWidth * 10) / 10;
                                setStrokeWidthDraft(String(roundedStrokeWidth));
                                updateElement(element.id, { strokeWidth: roundedStrokeWidth });
                            }}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            </section>

            <ImageTransformSection
                element={{
                    ...element,
                    size: element.size ?? 100,
                    opacity: element.opacity ?? 1,
                }}
                updateElement={(updates) => updateElement(element.id, updates)}
                appearance="neutral"
                isFloating={isFloating}
            />
            <ImageShadowSection
                element={element}
                updateElement={(updates) => updateElement(element.id, updates)}
                appearance="neutral"
                isFloating={isFloating}
                title={isBackgroundEnabled ? "Shadow Effects" : "Text Shadow"}
            />
        </div>
    );
}
