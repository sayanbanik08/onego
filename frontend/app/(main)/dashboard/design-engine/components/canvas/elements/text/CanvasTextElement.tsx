import React from "react";
import { X } from "lucide-react";
import type { PointerEvent as ReactPointerEvent } from "react";
import {
    getElementShadow,
    getElementTextShadow,
} from "../image/imageHelpers";
import type {
    CanvasElement,
    EraserSettings,
    TextElement,
} from "../../../../types/elements";
import {
    pointsToSvgPath,
    canvasPointsToElementLocal,
} from "../../../../utils/canvasUtils";

type CanvasTextElementProps = {
    element: TextElement;
    isSelected: boolean;
    isEraserMode: boolean;
    isErasing: boolean;
    currentEraserPoints: { x: number; y: number }[] | null;
    eraserSettings: EraserSettings;
    handlePointerDown: (
        event: ReactPointerEvent,
        element: CanvasElement
    ) => void;
    deleteElement: (id: string) => void;
};

export function CanvasTextElement({
    element,
    isSelected,
    isEraserMode,
    isErasing,
    currentEraserPoints,
    eraserSettings,
    handlePointerDown,
    deleteElement,
}: CanvasTextElementProps) {
    const textApproxW = Math.max(
        80,
        element.text.length * 24 * 0.7 + 20
    );
    const textApproxH = Math.max(40, 24 * 1.5 + 10);
    const hasBackground =
        Boolean(element.backgroundColor) &&
        element.backgroundColor !== "transparent";
    const frameWidth =
        element.widthUnit === "%"
            ? textApproxW
            : element.width ?? textApproxW;
    const frameHeight =
        element.heightUnit === "%"
            ? textApproxH
            : element.height ?? textApproxH;
    const textScaleX =
        element.widthUnit === "%"
            ? 1
            : frameWidth / textApproxW;
    const textScaleY =
        element.heightUnit === "%"
            ? 1
            : frameHeight / textApproxH;

    const liveTextEraserPath =
        isEraserMode && isErasing && currentEraserPoints
            ? pointsToSvgPath(
                  canvasPointsToElementLocal(currentEraserPoints, {
                      x: element.x,
                      y: element.y,
                      width: textApproxW,
                      height: textApproxH,
                      rotation: element.rotation,
                      size: element.size ?? 100,
                  })
              )
            : null;

    const hasTextMask =
        (element.eraserPaths && element.eraserPaths.length > 0) ||
        Boolean(liveTextEraserPath);

    return (
        <div
            key={element.id}
            data-element-id={element.id}
            onPointerDown={(event) => handlePointerDown(event, element)}
            className={`absolute select-none ${
                isEraserMode
                    ? "pointer-events-none cursor-none"
                    : isSelected
                    ? "cursor-move outline outline-2 outline-blue-500"
                    : "cursor-move"
            } flex items-center justify-center`}
            style={{
                left: element.x,
                top: element.y,
                width: element.widthUnit === "%"
                    ? `${element.width ?? textApproxW}%`
                    : `${element.width ?? textApproxW}px`,
                height: element.heightUnit === "%"
                    ? `${element.height ?? textApproxH}%`
                    : `${element.height ?? textApproxH}px`,
                transform: `rotate(${element.rotation}deg) scale(${
                    (element.size ?? 100) / 100
                })`,
                transformOrigin: "center center",
                pointerEvents: isEraserMode ? "none" : "auto",
                mask: hasTextMask
                    ? `url(#eraser-mask-${element.id})`
                    : undefined,
                WebkitMask: hasTextMask
                    ? `url(#eraser-mask-${element.id})`
                    : undefined,
                opacity:
                    element.opacity !== undefined ? element.opacity : 1,
                backgroundColor:
                    hasBackground
                        ? element.backgroundColor
                        : undefined,
                padding:
                    hasBackground
                        ? "4px 8px"
                        : undefined,
                borderRadius:
                    hasBackground
                        ? "4px"
                        : undefined,
                boxShadow:
                    hasBackground
                        ? getElementShadow(element)
                        : "none",
            }}
        >
            {/* SVG Defs for Text Mask */}
            <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden">
                <defs>
                    <mask
                        id={`eraser-mask-${element.id}`}
                        maskUnits="userSpaceOnUse"
                    >
                        <rect
                            x="-5000"
                            y="-5000"
                            width="10000"
                            height="10000"
                            fill="white"
                        />
                        {element.eraserPaths?.map((ep, idx) => (
                            <path
                                key={idx}
                                d={ep.d}
                                stroke="black"
                                strokeWidth={ep.strokeWidth}
                                strokeOpacity={ep.opacity}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                fill="none"
                            />
                        ))}
                        {liveTextEraserPath && (
                            <path
                                d={liveTextEraserPath}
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

            {/* Delete Button */}
            {isSelected && (
                <button
                    type="button"
                    onPointerDown={(event) => event.stopPropagation()}
                    onClick={(event) => {
                        event.stopPropagation();
                        deleteElement(element.id);
                    }}
                    className="absolute -right-7 -top-7 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white shadow-md transition hover:bg-red-700"
                    title="Delete element"
                >
                    <X size={14} />
                </button>
            )}

            {/* Text */}
            <span
                style={{
                    display: "inline-block",
                    fontSize: 24,
                    color: element.color,
                    fontFamily: element.fontFamily,
                    fontStyle:
                        element.fontStyle === "italic" ||
                        element.fontStyle === "italic-underline"
                            ? "italic"
                            : "normal",
                    textDecoration:
                        element.underline ||
                        element.fontStyle === "underline" ||
                        element.fontStyle === "italic-underline"
                            ? "underline"
                            : "none",
                    WebkitTextStroke:
                        (element.strokeWidth ?? 0) > 0
                            ? `${element.strokeWidth}px ${element.color}`
                            : undefined,
                    paintOrder: "stroke fill",
                    textShadow:
                        hasBackground
                            ? "none"
                            : getElementTextShadow(element),
                    whiteSpace: "pre",
                    transform: `scale(${textScaleX}, ${textScaleY})`,
                    transformOrigin: "center center",
                }}
            >
                {element.text}
            </span>
        </div>
    );
}
