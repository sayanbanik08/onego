import React from "react";
import { X } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import type {
    CanvasElement,
    EraserSettings,
    MusicCardElement,
} from "../../../../types/elements";
import type { DashboardBackgroundSettings } from "../../../../types/elements";
import { DashboardMusicCard } from "../dashboard-background/CanvasDashboardBackground";
import { canvasPointsToElementLocal, pointsToSvgPath } from "../../../../utils/canvasUtils";
import { getElementDropShadow, getElementShadow } from "../image/imageHelpers";

type Props = {
    element: MusicCardElement;
    isSelected: boolean;
    isEraserMode: boolean;
    isErasing: boolean;
    currentEraserPoints: { x: number; y: number }[] | null;
    eraserSettings: EraserSettings;
    canvasRef: React.RefObject<HTMLDivElement | null>;
    backgroundSettings?: DashboardBackgroundSettings;
    updateBackgroundSettings: (updates: Partial<DashboardBackgroundSettings>) => void;
    handlePointerDown: (event: ReactPointerEvent, element: CanvasElement) => void;
    deleteElement: (id: string) => void;
};

export function CanvasMusicCardElement({
    element,
    isSelected,
    isEraserMode,
    isErasing,
    currentEraserPoints,
    eraserSettings,
    canvasRef,
    backgroundSettings,
    updateBackgroundSettings,
    handlePointerDown,
    deleteElement,
}: Props) {
    const cardStyle = backgroundSettings?.backgroundMusicCardStyle ?? "dark";
    const defaultBackgroundColor =
        cardStyle === "square" ? "#fafafa"
            : cardStyle === "cd" ? "#ffffff"
                : cardStyle === "bar" ? "#171717"
                    : "#09090b";
    const designSize = cardStyle === "bar"
        ? { width: 480, height: 92 }
        : cardStyle === "square"
            ? { width: 288, height: 480 }
            : cardStyle === "cd"
                ? { width: 288, height: 324 }
                : { width: 288, height: 108 };
    const contentScale = Math.min(
        element.width / designSize.width,
        element.height / designSize.height
    );
    const livePath =
        isEraserMode && isErasing && currentEraserPoints
            ? pointsToSvgPath(
                canvasPointsToElementLocal(
                    currentEraserPoints,
                    {
                        x: element.x,
                        y: element.y,
                        width: element.width,
                        height: element.height,
                        rotation: element.rotation,
                        size: element.size,
                    },
                    "top-left"
                )
            )
            : null;
    const hasMask = Boolean(element.eraserPaths?.length || livePath);
    const scale = (element.size ?? 100) / 100;

    return (
        <div
            data-element-id={element.id}
            onPointerDown={(event) => handlePointerDown(event, element)}
            className={`absolute ${isEraserMode ? "pointer-events-none cursor-none" : "cursor-move"} ${
                isSelected && !isEraserMode ? "outline outline-2 outline-blue-500" : ""
            }`}
            style={{
                left: element.x,
                top: element.y,
                width: element.width,
                height: element.height,
                transform: `rotate(${element.rotation}deg) scale(${scale})`,
                transformOrigin: "top left",
                opacity: element.opacity,
                mask: hasMask ? `url(#eraser-mask-${element.id})` : undefined,
                WebkitMask: hasMask ? `url(#eraser-mask-${element.id})` : undefined,
                pointerEvents: isEraserMode ? "none" : "auto",
            }}
        >
            {hasMask && (
                <svg className="pointer-events-none absolute inset-0" style={{ width: "100%", height: "100%" }}>
                    <defs>
                        <mask id={`eraser-mask-${element.id}`} maskUnits="userSpaceOnUse">
                            <rect x="-5000" y="-5000" width="10000" height="10000" fill="white" />
                            {element.eraserPaths?.map((path, index) => (
                                <path
                                    key={index}
                                    d={path.d}
                                    stroke="black"
                                    strokeWidth={path.strokeWidth}
                                    strokeOpacity={path.opacity}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            ))}
                            {livePath && (
                                <path
                                    d={livePath}
                                    stroke="black"
                                    strokeWidth={eraserSettings.size}
                                    strokeOpacity={eraserSettings.opacity}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    fill="none"
                                />
                            )}
                        </mask>
                    </defs>
                </svg>
            )}

            {isSelected && !isEraserMode && (
                <button
                    type="button"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => {
                        event.stopPropagation();
                        deleteElement(element.id);
                    }}
                    className="absolute -right-7 -top-7 z-[70] flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow-md"
                    title="Delete music card"
                >
                    <X size={14} />
                </button>
            )}

            <DashboardMusicCard
                canvasRef={canvasRef}
                musicName={backgroundSettings?.backgroundMusicName || "Untitled track"}
                cardStyle={cardStyle}
                coverId={backgroundSettings?.backgroundMusicCoverId}
                cornerRadius={backgroundSettings?.backgroundMusicCardCornerRadius}
                backgroundColor={
                    (backgroundSettings?.backgroundMusicCardBackgroundVisible ?? true)
                        ? backgroundSettings?.backgroundMusicCardBackgroundColor ?? defaultBackgroundColor
                        : "transparent"
                }
                fontColor={backgroundSettings?.backgroundMusicCardFontColor}
                fontFamily={backgroundSettings?.backgroundMusicCardFontFamily}
                boxShadow={getElementShadow(element)}
                contentShadow={getElementDropShadow(element)}
                shadowOnContent={!(backgroundSettings?.backgroundMusicCardBackgroundVisible ?? true)}
                contentScale={contentScale}
                contentWidth={designSize.width}
                contentHeight={designSize.height}
                disableInternalDrag
                x={0}
                y={0}
                updateBackgroundSettings={updateBackgroundSettings}
            />
        </div>
    );
}
