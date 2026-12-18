import type { EraserSettings } from "../../../types/elements";

type Props = {
    eraserSettings: EraserSettings;
    updateEraserSettings: (updates: Partial<EraserSettings>) => void;
    isFloating?: boolean;
};

export default function EraserProperties({
    eraserSettings,
    updateEraserSettings,
    isFloating = false,
}: Props) {
    return (
        <div className="flex flex-col gap-5">

            {/* Eraser Tool Info */}
            <div className={`border px-3 py-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                <div className="text-sm font-medium text-white">
                    Eraser
                </div>

                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Eraser
                </div>
            </div>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Eraser Settings</h3>
                <div className={`space-y-3 border p-3 w-full min-w-0 max-w-full overflow-hidden ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>
                                Size
                            </label>
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                                {eraserSettings.size}px
                            </span>
                        </div>

                        <input
                            type="range"
                            min="10"
                            max="100"
                            step="2"
                            value={eraserSettings.size}
                            onChange={(event) =>
                                updateEraserSettings({
                                    size: Number(event.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>
                                Opacity
                            </label>
                            <span className={`text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                                {Math.round(eraserSettings.opacity * 100)}%
                            </span>
                        </div>

                        <input
                            type="range"
                            min="0.05"
                            max="1"
                            step="0.05"
                            value={eraserSettings.opacity}
                            onChange={(event) =>
                                updateEraserSettings({
                                    opacity: Number(event.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                    </div>

                    <div className="flex items-center justify-between">
                        <label
                            htmlFor="restore-eraser-path"
                            className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}
                        >
                            Restore Path
                        </label>
                        <button
                            id="restore-eraser-path"
                            type="button"
                            role="switch"
                            aria-checked={eraserSettings.restorePath ?? false}
                            onClick={() =>
                                updateEraserSettings({
                                    restorePath: !(eraserSettings.restorePath ?? false),
                                })
                            }
                            className={`relative h-5 w-9 rounded-full border px-0.5 transition-colors ${
                                (eraserSettings.restorePath ?? false)
                                    ? "border-neutral-300 bg-neutral-600"
                                    : "border-neutral-500 bg-neutral-800"
                            }`}
                        >
                            <span
                                className={`absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${
                                    (eraserSettings.restorePath ?? false)
                                        ? "translate-x-4"
                                        : "translate-x-0"
                                }`}
                            />
                        </button>
                    </div>
                </div>
            </section>

        </div>
    );
}
