import type { DrawShapeType, PencilSettings } from "../../../types/elements";
import DrawShapesSection from "./DrawShapesSection";
import ImageShadowSection from "../image/ImageShadowSection";

type Props = {
    elementsCount: number;
    pencilSettings: PencilSettings;
    updatePencilSettings: (updates: Partial<PencilSettings>) => void;
    onAddShape: (shape: DrawShapeType) => void;
    isFloating?: boolean;
};

export default function PencilProperties({
    elementsCount,
    pencilSettings,
    updatePencilSettings,
    onAddShape,
    isFloating = false,
}: Props) {
    return (
        <div className="flex flex-col gap-5">

            {/* Element Information */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Element {elementsCount + 1}
                </div>

                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Draw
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
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>{pencilSettings.size ?? 100}%</span>
                        </div>
                        <input type="range" min="10" max="250" step="1" value={pencilSettings.size ?? 100}
                            onChange={(event) => updatePencilSettings({ size: Number(event.target.value) })}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Opacity</label>
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>{Math.round(pencilSettings.opacity * 100)}%</span>
                        </div>
                        <input type="range" min="0.05" max="1" step="0.05" value={pencilSettings.opacity}
                            onChange={(event) => updatePencilSettings({ opacity: Number(event.target.value) })}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Rotation</label>
                            <div className={`flex items-center gap-1.5 font-mono text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                <span>{pencilSettings.rotation ?? 0}°</span>
                                {(pencilSettings.rotation ?? 0) !== 0 && (
                                    <button type="button" onClick={() => updatePencilSettings({ rotation: 0 })}
                                        className="text-[10px] text-blue-400 hover:underline"
                                    >
                                        Reset
                                    </button>
                                )}
                            </div>
                        </div>
                        <input type="range" min="-360" max="360" step="1" value={pencilSettings.rotation ?? 0}
                            onChange={(event) => updatePencilSettings({ rotation: Number(event.target.value) })}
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
                                    min={10}
                                    max={250}
                                    value={pencilSettings.widthScale ?? 100}
                                    onChange={(event) => updatePencilSettings({ widthScale: Math.max(1, Number(event.target.value)) })}
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-[10px] font-medium text-white">%</div>
                            </div>
                        </div>
                        <input type="range" min="10" max="250" step="1" value={pencilSettings.widthScale ?? 100}
                            onChange={(event) => updatePencilSettings({ widthScale: Number(event.target.value) })}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                            <span className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Height</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={10}
                                    max={250}
                                    value={pencilSettings.heightScale ?? 100}
                                    onChange={(event) => updatePencilSettings({ heightScale: Math.max(1, Number(event.target.value)) })}
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-[10px] font-medium text-white">%</div>
                            </div>
                        </div>
                        <input type="range" min="10" max="250" step="1" value={pencilSettings.heightScale ?? 100}
                            onChange={(event) => updatePencilSettings({ heightScale: Number(event.target.value) })}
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
                                    value={pencilSettings.strokeWidth}
                                    onChange={(event) => updatePencilSettings({ strokeWidth: Math.max(1, Number(event.target.value)) })}
                                    className="w-14 border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-right font-mono text-xs text-white outline-none focus:border-neutral-300"
                                />
                                <div className="border border-neutral-500 bg-neutral-950 px-1.5 py-0.5 text-[10px] font-medium text-white">PX</div>
                            </div>
                        </div>
                        <input type="range" min="1" max="24" step="1" value={pencilSettings.strokeWidth}
                            onChange={(event) => updatePencilSettings({ strokeWidth: Number(event.target.value) })}
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>
                </div>
            </section>

            <section className="order-2 space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Colors</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Color
                        <input
                            type="color"
                            value={pencilSettings.color}
                            onChange={(event) =>
                                updatePencilSettings({
                                    color: event.target.value,
                                })
                            }
                            className="h-8 w-10 cursor-pointer rounded border border-neutral-500 bg-transparent p-0.5"
                        />
                    </label>

                    <label className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Fill Color
                        <input
                            type="color"
                            value={pencilSettings.fillColor ?? "#ff0000"}
                            onChange={(event) =>
                                updatePencilSettings({ fillColor: event.target.value })
                            }
                            className="h-8 w-10 cursor-pointer rounded border border-neutral-500 bg-transparent p-0.5"
                            title="Choose fill color for new drawings"
                        />
                    </label>
                </div>
            </section>

            <div className="order-5">
            <ImageShadowSection
                element={pencilSettings}
                updateElement={updatePencilSettings}
                appearance="neutral"
                isFloating={isFloating}
            />
            </div>

        </div>
    );
}
