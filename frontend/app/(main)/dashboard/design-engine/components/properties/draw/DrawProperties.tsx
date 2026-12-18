import type { DrawElement, DrawShapeType, PencilSettings } from "../../../types/elements";
import { PaintBucket } from "lucide-react";
import DrawShapesSection from "./DrawShapesSection";
import ImageShadowSection from "../image/ImageShadowSection";
import { DRAW_SHAPE_OPTIONS } from "../../../utils/drawShapes";

type Props = {
    element: DrawElement;
    updateElement: (id: string, updates: Partial<DrawElement>) => void;
    updatePencilSettings: (updates: Partial<PencilSettings>) => void;
    isFillMode: boolean;
    onToggleFillMode: () => void;
    onAddShape: (shape: DrawShapeType) => void;
    isFloating?: boolean;
};

export default function DrawProperties({
    element,
    updateElement,
    updatePencilSettings,
    isFillMode,
    onToggleFillMode,
    onAddShape,
    isFloating = false,
}: Props) {
    const shapeLabel = DRAW_SHAPE_OPTIONS.find(
        (shape) => shape.type === element.shapeType
    )?.label;

    return (
        <div className="flex flex-col gap-5">

            {/* Element Information */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {element.serialNumber}
                </div>

                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: {shapeLabel ?? "Draw"}
                </div>
            </div>

            <section className="order-1 space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Shapes</h3>
                <DrawShapesSection
                    onAddShape={onAddShape}
                    isFloating={isFloating}
                />
            </section>

            <section className="order-4 space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Transform &amp; Scale</h3>
                <div className={`space-y-3 border p-3 w-full min-w-0 max-w-full overflow-hidden ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Overall Scale</span>
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>{element.size ?? 100}%</span>
                        </div>
                        <input type="range" min="10" max="250" step="1" value={element.size ?? 100}
                            onChange={(event) => {
                                const val = Number(event.target.value);
                                updateElement(element.id, { size: val });
                                updatePencilSettings({ size: val });
                            }}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Opacity</label>
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>{Math.round(element.opacity * 100)}%</span>
                        </div>
                        <input type="range" min="0.05" max="1" step="0.05" value={element.opacity}
                            onChange={(event) => {
                                const val = Number(event.target.value);
                                updateElement(element.id, { opacity: val });
                                updatePencilSettings({ opacity: val });
                            }}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Rotation</label>
                            <div className={`flex items-center gap-1.5 font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                <span>{element.rotation}°</span>
                                {element.rotation !== 0 && (
                                    <button type="button"
                                        onClick={() => {
                                            updateElement(element.id, { rotation: 0 });
                                            updatePencilSettings({ rotation: 0 });
                                        }}
                                        className="text-[10px] text-blue-400 hover:underline"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>
                        <input type="range" min="-360" max="360" step="1" value={element.rotation}
                            onChange={(event) => {
                                const val = Number(event.target.value);
                                updateElement(element.id, { rotation: val });
                                updatePencilSettings({ rotation: val });
                            }}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            </section>

            <section className="order-3 space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Frame Dimensions</h3>
                <div className={`space-y-3 border p-3 w-full min-w-0 max-w-full overflow-hidden ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Width</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={element.widthUnit === "%" ? 10 : 24}
                                    max={element.widthUnit === "%" ? 100 : 1200}
                                    value={Math.round(element.width)}
                                    onChange={(event) => updateElement(element.id, { width: Math.max(1, Number(event.target.value)) })}
                                    className={`w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs outline-none focus:border-neutral-300 ${isFloating ? "text-white" : "text-white"}`}
                                />
                                <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                    {(["px", "%"] as const).map((unit) => (
                                        <button
                                            key={unit}
                                            type="button"
                                            onClick={() => updateElement(element.id, {
                                                widthUnit: unit,
                                                width: unit === "%" ? 100 : Math.round(element.width),
                                            })}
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
                        <input type="range" min={element.widthUnit === "%" ? 10 : 24} max={element.widthUnit === "%" ? 100 : Math.max(1200, Math.ceil(element.width))} step="1" value={element.width}
                            onChange={(event) => updateElement(element.id, {
                                width: Number(event.target.value),
                                pathWidth: element.pathWidth ?? element.width,
                            })}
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
                                    value={Math.round(element.height)}
                                    onChange={(event) => updateElement(element.id, { height: Math.max(1, Number(event.target.value)) })}
                                    className={`w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs outline-none focus:border-neutral-300 ${isFloating ? "text-white" : "text-white"}`}
                                />
                                <div className="flex border border-neutral-500 bg-neutral-950 p-0.5">
                                    {(["px", "%"] as const).map((unit) => (
                                        <button
                                            key={unit}
                                            type="button"
                                            onClick={() => updateElement(element.id, {
                                                heightUnit: unit,
                                                height: unit === "%" ? 100 : Math.round(element.height),
                                            })}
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
                        <input type="range" min={element.heightUnit === "%" ? 10 : 24} max={element.heightUnit === "%" ? 100 : Math.max(1120, Math.ceil(element.height))} step="1" value={element.height}
                            onChange={(event) => updateElement(element.id, {
                                height: Number(event.target.value),
                                pathHeight: element.pathHeight ?? element.height,
                            })}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Stroke Width</label>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={1}
                                    max={24}
                                    value={element.strokeWidth}
                                    onChange={(event) => {
                                        const val = Math.max(1, Number(event.target.value));
                                        updateElement(element.id, { strokeWidth: val });
                                        updatePencilSettings({ strokeWidth: val });
                                    }}
                                    className={`w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs outline-none focus:border-neutral-300 ${isFloating ? "text-white" : "text-white"}`}
                                />
                                <div className="border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-[10px] font-medium text-white">PX</div>
                            </div>
                        </div>
                        <input type="range" min="1" max="24" step="1" value={element.strokeWidth}
                            onChange={(event) => {
                                const val = Number(event.target.value);
                                updateElement(element.id, { strokeWidth: val });
                                updatePencilSettings({ strokeWidth: val });
                            }}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            </section>

            <section className="order-2 space-y-3">
                <h3 className="text-sm font-medium text-gray-200">
                    {element.shapeType ? "Shape Colors" : "Colors"}
                </h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Color
                        <input
                            type="color"
                            value={element.color}
                            onChange={(event) => {
                                const val = event.target.value;
                                updateElement(element.id, { color: val });
                                updatePencilSettings({ color: val });
                            }}
                            className="h-8 w-10 cursor-pointer rounded border border-neutral-500 bg-transparent p-0.5"
                        />
                    </label>

                    <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Fill Color
                        <input
                            type="color"
                            value={element.fillColor ?? "#ff0000"}
                            onChange={(event) => {
                                const color = event.target.value;
                                updateElement(element.id, { fillColor: color });
                                updatePencilSettings({ fillColor: color });
                            }}
                            className="h-8 w-10 cursor-pointer rounded border border-neutral-500 bg-transparent p-0.5"
                            title="Choose fill color"
                        />
                    </label>

                    <button
                        type="button"
                        onClick={onToggleFillMode}
                        aria-pressed={isFillMode}
                        className={`flex w-full items-center justify-center gap-2 border px-3 py-2 text-sm transition ${
                            isFillMode
                                ? "border-neutral-300/60 bg-neutral-800 text-white"
                                : "border-transparent bg-neutral-800 text-gray-300 hover:border-neutral-300/60"
                        }`}
                    >
                        <PaintBucket size={16} />
                        {isFillMode ? "Bucket Active" : "Fill Area"}
                    </button>
                </div>
            </section>

            <div className="order-5">
            <ImageShadowSection
                element={element}
                updateElement={(updates) => updateElement(element.id, updates)}
                appearance="neutral"
                isFloating={isFloating}
            />
            </div>

        </div>
    );
}
