"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import Image from "next/image";

type DesignEngineHeaderProps = {
    canvasName?: string;
    canvases: { id: string; name: string }[];
    activeCanvasId: string;
    onSelectCanvas: (canvasId: string) => void;
    onDeleteCanvas: () => void;
    onSave?: () => void;
    saveStatus: "saved" | "error";
};

export default function DesignEngineHeader({
    canvasName,
    canvases,
    activeCanvasId,
    onSelectCanvas,
    onDeleteCanvas,
    onSave,
    saveStatus,
}: DesignEngineHeaderProps) {
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const canDeleteCanvas = canvases.length > 1;

    return (
        <header className="flex h-[38px] shrink-0 items-center justify-between border-b border-neutral-800 px-6">
            <div className="flex min-w-0 items-center gap-1.5">
                <Image
                    src="/oneIDE.avif"
                    alt="oneIDE"
                    width={30}
                    height={30}
                    className="size-[30px] shrink-0 object-contain brightness-80"
                />
                <label className="sr-only" htmlFor="active-canvas-select">
                    Current canvas
                </label>
                <select
                    id="active-canvas-select"
                    value={activeCanvasId}
                    onChange={(event) => onSelectCanvas(event.target.value)}
                    className="min-w-0 max-w-56 border border-neutral-800 bg-neutral-800 px-1.5 py-0.5 text-[11px] text-gray-200 outline-none transition-colors hover:border-white focus:border-blue-500"
                >
                    {canvases.map((canvas) => (
                        <option key={canvas.id} value={canvas.id}>
                            {canvas.name || canvasName}
                        </option>
                    ))}
                </select>
                <button
                    type="button"
                    onClick={() => setIsDeleteDialogOpen(true)}
                    disabled={!canDeleteCanvas}
                    aria-label="Delete current canvas"
                    title={canDeleteCanvas ? "Delete current canvas" : "At least one canvas is required"}
                    className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md text-gray-400 transition hover:bg-rose-950 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-35"
                >
                    <Trash2 size={11} />
                </button>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
                {saveStatus === "error" ? (
                    <span className="text-[10px] text-rose-400" role="status">
                        Local save failed
                    </span>
                ) : (
                    <span className="text-[10px] text-white" role="status">
                        Saved locally
                    </span>
                )}
                <button
                    type="button"
                    onClick={onSave}
                    className="border border-neutral-800 bg-neutral-800 px-2 py-0.5 text-[11px] text-white transition-colors hover:border-white"
                >
                    Save
                </button>
            </div>
            {isDeleteDialogOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4">
                    <section
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-canvas-title"
                        aria-describedby="delete-canvas-description"
                        className="w-full max-w-sm rounded-lg border border-gray-700 bg-gray-950 p-5 shadow-2xl"
                    >
                        <h2 id="delete-canvas-title" className="text-base font-semibold text-white">
                            Delete {canvasName || "canvas"}?
                        </h2>
                        <p id="delete-canvas-description" className="mt-2 text-sm leading-5 text-gray-400">
                            This permanently removes the canvas and its elements. Its shared navigation link will also be removed.
                        </p>
                        <div className="mt-5 flex justify-end gap-2">
                            <button
                                type="button"
                                autoFocus
                                onClick={() => setIsDeleteDialogOpen(false)}
                                className="rounded-md border border-gray-700 px-3 py-2 text-sm text-gray-300 transition hover:bg-gray-800"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    onDeleteCanvas();
                                    setIsDeleteDialogOpen(false);
                                }}
                                className="rounded-md bg-rose-700 px-3 py-2 text-sm font-medium text-white transition hover:bg-rose-600"
                            >
                                Delete canvas
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </header>
    );
}