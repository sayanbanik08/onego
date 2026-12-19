import { Plus, Trash2, Upload } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { NavigationElement } from "../../../types/navigation";
import type { CanvasDocument } from "../../../types/workspace";
import ImageDimensionsSection from "../image/ImageDimensionsSection";
import ImageTransformSection from "../image/ImageTransformSection";
import ImageShadowSection from "../image/ImageShadowSection";

type NavigationPropertiesProps = {
    element: NavigationElement;
    canvases: CanvasDocument[];
    isFloating: boolean;
    updateElement: (id: string, updates: Partial<NavigationElement>) => void;
    onDeleteLink: (linkId: string) => void;
    onCreateCanvas: (name: string) => void;
};

export default function NavigationProperties({
    element,
    canvases,
    isFloating,
    updateElement,
    onDeleteLink,
    onCreateCanvas,
}: NavigationPropertiesProps) {
    const [newCanvasName, setNewCanvasName] = useState("");
    const [uploadError, setUploadError] = useState<{
        linkId: string;
        message: string;
    } | null>(null);

    const updateLink = (
        linkId: string,
        updates: Partial<NavigationElement["links"][number]>
    ) => {
        const links = element.links.map((link) =>
            link.id === linkId ? { ...link, ...updates } : link
        );
        updateElement(element.id, { links });
    };

    const uploadLinkIcon = (linkId: string, file: File) => {
        if (!file.type.startsWith("image/")) {
            setUploadError({ linkId, message: "Choose an image file." });
            return;
        }

        setUploadError(null);
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result !== "string") {
                setUploadError({ linkId, message: "Could not read this image." });
                return;
            }

            updateLink(linkId, { iconUrl: reader.result });
        };
        reader.onerror = () => {
            setUploadError({ linkId, message: "Could not read this image." });
        };
        reader.readAsDataURL(file);
    };

    const updateNavigation = (updates: Partial<NavigationElement>) => {
        updateElement(element.id, updates);
    };

    const dimensionElement = {
        ...element,
        width: element.width ?? 520,
        widthUnit: element.widthUnit ?? "px",
        height: element.height ?? 78,
        heightUnit: element.heightUnit ?? "px",
        iconSize: element.iconSize ?? 35,
    };

    return (
        <div className="space-y-5 pb-4 pt-0">
            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Links</h3>
                {element.links.map((link, index) => (
                    <div key={link.id} className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        <div className="flex items-end gap-2">
                            <div className="shrink-0">
                                <span className={`block text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>Icon</span>
                                <div className="mt-0 flex items-center gap-1">
                                    <label
                                        title={`Upload icon for ${link.label}`}
                                        className="flex h-[38px] w-9 cursor-pointer items-center justify-center overflow-hidden border border-dashed border-neutral-400 text-gray-400 transition hover:border-white hover:text-white"
                                    >
                                        <input
                                            type="file"
                                            accept="image/*"
                                            aria-label={`Upload icon for ${link.label}`}
                                            className="sr-only"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0];
                                                if (file) uploadLinkIcon(link.id, file);
                                                event.target.value = "";
                                            }}
                                        />
                                        {link.iconUrl ? (
                                            <Image
                                                src={link.iconUrl}
                                                alt=""
                                                width={36}
                                                height={36}
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Upload size={15} />
                                        )}
                                    </label>
                                    {link.iconUrl && (
                                        <button
                                            type="button"
                                            onClick={() => updateLink(link.id, { iconUrl: undefined })}
                                            className={`flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-rose-950 hover:text-rose-300 ${isFloating ? "text-white" : "text-gray-500"}`}
                                            aria-label={`Remove icon for ${link.label}`}
                                            title="Remove icon"
                                        >
                                            <Trash2 size={13} />
                                        </button>
                                    )}
                                </div>
                                {uploadError?.linkId === link.id && (
                                    <p className="max-w-28 text-[10px] text-rose-400" role="alert">
                                        {uploadError.message}
                                    </p>
                                )}
                            </div>
                            <label className={`min-w-0 flex-1 space-y-1.5 text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                                Name
                                <input
                                    aria-label={`Link ${index + 1} name`}
                                    value={link.label}
                                    onChange={(event) => updateLink(link.id, { label: event.target.value })}
                                    className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                                />
                            </label>
                            <button
                                type="button"
                                disabled={element.links.length <= 1}
                                onClick={() => onDeleteLink(link.id)}
                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition hover:bg-rose-950 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-35 ${isFloating ? "text-white" : "text-gray-500"}`}
                                title={element.links.length <= 1
                                    ? "At least one navigation link is required"
                                    : `Remove ${link.label || "link"}`}
                            >
                                <Trash2 size={15} />
                            </button>
                        </div>
                        <label className={`block space-y-1.5 text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                            Link
                            <select
                                aria-label={`Link ${index + 1} destination`}
                                value={link.canvasId ?? ""}
                                onChange={(event) => updateLink(link.id, {
                                    canvasId: event.target.value || undefined,
                                })}
                                className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-xs text-white outline-none focus:border-neutral-300"
                            >
                                <option value="">External URL</option>
                                {canvases.map((canvas) => (
                                    <option key={canvas.id} value={canvas.id}>
                                        Canvas: {canvas.name}
                                    </option>
                                ))}
                            </select>
                            {!link.canvasId && (
                                <input
                                    aria-label={`Link ${index + 1} URL`}
                                    value={link.href}
                                    onChange={(event) => updateLink(link.id, {
                                        href: event.target.value,
                                        canvasId: undefined,
                                    })}
                                    placeholder="#section or https://example.com"
                                    className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-xs text-gray-300 outline-none focus:border-neutral-300"
                                />
                            )}
                        </label>
                    </div>
                ))}
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Create a canvas</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <label className={`block space-y-1.5 text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                        Canvas name
                        <input
                            value={newCanvasName}
                            onChange={(event) => setNewCanvasName(event.target.value)}
                            placeholder={`Canvas ${canvases.length + 1}`}
                            className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-2 text-sm text-white outline-none focus:border-neutral-300"
                        />
                    </label>
                    <button
                        type="button"
                        disabled={!newCanvasName.trim()}
                        onClick={() => {
                            onCreateCanvas(newCanvasName.trim());
                            setNewCanvasName("");
                        }}
                        className="flex w-full items-center justify-center gap-2 border border-neutral-500 bg-neutral-800 px-3 py-2 text-sm text-gray-200 transition hover:border-neutral-300 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        <Plus size={16} />
                        Create and link canvas
                    </button>
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Colors</h3>
                <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    {([
                        ["Background", "backgroundColor"],
                        ["Icon name color", "iconNameColor"],
                        ["Accent", "accentColor"],
                    ] as const).map(([label, key]) => (
                        <label key={key} className={`flex items-center justify-between text-sm ${isFloating ? "text-white" : "text-gray-400"}`}>
                            {label}
                            <input
                                type="color"
                                value={element[key] || "#ffffff"}
                                onChange={(event) => updateElement(element.id, { [key]: event.target.value })}
                                className="h-8 w-10 cursor-pointer rounded border border-neutral-500 bg-transparent p-0.5"
                            />
                        </label>
                    ))}
                </div>
            </section>

            <ImageDimensionsSection
                element={dimensionElement}
                updateElement={updateNavigation}
                defaultWidth={520}
                defaultHeight={78}
                appearance="neutral"
                isFloating={isFloating}
                hideDividers
                showIconSize
            />
            <ImageTransformSection
                element={element}
                updateElement={updateNavigation}
                appearance="neutral"
                isFloating={isFloating}
            />
            <ImageShadowSection
                element={element}
                updateElement={updateNavigation}
                appearance="neutral"
                isFloating={isFloating}
            />
        </div>
    );
}