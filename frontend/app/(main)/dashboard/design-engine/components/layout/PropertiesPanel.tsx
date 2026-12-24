import { MoreVertical, PanelRightOpen } from "lucide-react";
import type {
    Dispatch,
    SetStateAction,
    PointerEvent as ReactPointerEvent,
} from "react";
import { useRef, useState } from "react";
import type { TimelineElement } from "../../types/timeline";
import TimelineProperties from "../properties/timeline/TimelineProperties";
import type { CardElement } from "../../types/card";
import CardProperties from "../properties/card/CardProperties";
import type { ButtonElement } from "../../types/button";
import ButtonProperties from "../properties/button/ButtonProperties";
import type { IconElement } from "../../types/icon-types";
import IconProperties from "../properties/icon/IconProperties";
import type { ImageElement } from "../../types/image";
import ImageProperties from "../properties/image/ImageProperties";
import FormProperties from "../properties/form/FormProperties";
import type { FormElement } from "../../types/form";
import type { GridElement } from "../../types/grid";
import GridProperties from "../properties/grid/GridProperties";
import type { ProgressElement } from "../../types/progress";
import ProgressProperties from "../properties/progress/ProgressProperties";
import NavigationProperties from "../properties/navigation/NavigationProperties";
import type { NavigationElement } from "../../types/navigation";
import type { CanvasDocument } from "../../types/workspace";
import type {
    CanvasElement,
    TextElement,
    DrawElement,
    DrawShapeType,
    TableElement,
    ClockElement,
    PencilSettings,
    EraserSettings,
    DashboardBackgroundSettings,
    BackgroundMusicPlaybackStatus,
} from "../../types/elements";

// ── Sub-panel imports ─────────────────────────────────────────────────────────
import EraserProperties from "../properties/eraser/EraserProperties";
import PencilProperties from "../properties/draw/PencilProperties";
import DrawProperties from "../properties/draw/DrawProperties";
import TextProperties from "../properties/text/TextProperties";
import TableProperties from "../properties/table/TableProperties";
import ClockProperties from "../properties/clock/ClockProperties";
import BackgroundProperties from "../properties/background/BackgroundProperties";

// ── Prop types ────────────────────────────────────────────────────────────────

type PropertiesPanelProps = {
    isMenuOpen: boolean;
    setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
    isPropertiesMinimised: boolean;
    setIsPropertiesMinimised: Dispatch<SetStateAction<boolean>>;
    isPropertiesFloating: boolean;
    setIsPropertiesFloating: Dispatch<SetStateAction<boolean>>;
    floatingPosition: { x: number; y: number };
    setFloatingPosition: Dispatch<SetStateAction<{ x: number; y: number }>>;

    selectedElement: CanvasElement | null;
    updateElement: (id: string, updates: Partial<CanvasElement>) => void;
    canvases: CanvasDocument[];
    onCreateCanvas: (name: string) => void;
    onDeleteNavigationLink: (linkId: string) => void;

    isDrawMode: boolean;
    isFillMode: boolean;
    onToggleFillMode: () => void;
    onAddShape: (shape: DrawShapeType) => void;
    pencilSettings: PencilSettings;
    updatePencilSettings: (updates: Partial<PencilSettings>) => void;
    elementsCount?: number;
    isEraserMode?: boolean;
    eraserSettings?: EraserSettings;
    updateEraserSettings?: (updates: Partial<EraserSettings>) => void;
    isBackgroundMode?: boolean;
    backgroundSettings?: DashboardBackgroundSettings;
    updateBackgroundSettings?: (updates: Partial<DashboardBackgroundSettings>) => void;
    backgroundMusicPlaybackStatus?: BackgroundMusicPlaybackStatus;
};

// ── Component ─────────────────────────────────────────────────────────────────

export default function PropertiesPanel({
    isMenuOpen,
    setIsMenuOpen,
    isPropertiesMinimised,
    setIsPropertiesMinimised,
    isPropertiesFloating,
    setIsPropertiesFloating,
    floatingPosition,
    setFloatingPosition,
    selectedElement,
    updateElement,
    canvases,
    onCreateCanvas,
    onDeleteNavigationLink,
    isDrawMode,
    isFillMode,
    onToggleFillMode,
    onAddShape,
    pencilSettings,
    updatePencilSettings,
    elementsCount = 0,
    isEraserMode = false,
    eraserSettings = { size: 30, opacity: 1 },
    updateEraserSettings = () => {},
    isBackgroundMode = false,
    backgroundSettings,
    updateBackgroundSettings = () => {},
    backgroundMusicPlaybackStatus = "idle",
}: PropertiesPanelProps) {
    const panelRef = useRef<HTMLElement | null>(null);
    const [isPropertiesScrolled, setIsPropertiesScrolled] = useState(false);
    const [isDocking, setIsDocking] = useState(false);
    const dockPositionRef = useRef({ left: 0, top: 0, width: 288, height: 500 });

    // ── Float / Dock helpers ──────────────────────────────────────────────────

    const handleFloat = () => {
        if (!panelRef.current) return;
        const rect = panelRef.current.getBoundingClientRect();
        dockPositionRef.current = {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
        };
        setIsDocking(false);
        setFloatingPosition({ x: rect.left, y: rect.top });
        setIsPropertiesFloating(true);
        setIsMenuOpen(false);
    };

    const handleDock = () => {
        setIsDocking(true);
        setFloatingPosition({
            x: dockPositionRef.current.left,
            y: dockPositionRef.current.top,
        });
        setIsMenuOpen(false);

        window.setTimeout(() => {
            setIsPropertiesFloating(false);
            setIsDocking(false);
        }, 500);
    };

    const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
        if (!isPropertiesFloating) return;

        const startX = event.clientX;
        const startY = event.clientY;
        const initialX = floatingPosition.x;
        const initialY = floatingPosition.y;

        const handlePointerMove = (moveEvent: PointerEvent) => {
            const panelWidth = 288;
            const panelHeight = 500;
            const newX = Math.min(Math.max(0, initialX + moveEvent.clientX - startX), window.innerWidth - panelWidth);
            const newY = Math.min(Math.max(64, initialY + moveEvent.clientY - startY), window.innerHeight - panelHeight);
            setFloatingPosition({ x: newX, y: newY });
        };

        const handlePointerUp = () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
        };

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
    };

    // ── Content dispatch ──────────────────────────────────────────────────────

    const propertiesContent = (() => {
        if (isBackgroundMode) {
            return (
                <BackgroundProperties
                    backgroundSettings={backgroundSettings}
                    updateBackgroundSettings={updateBackgroundSettings}
                    isFloating={isPropertiesFloating}
                    musicPlaybackStatus={backgroundMusicPlaybackStatus}
                />
            );
        }

        if (isEraserMode && !selectedElement) {
            return (
                <EraserProperties
                    eraserSettings={eraserSettings}
                    updateEraserSettings={updateEraserSettings}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (isDrawMode && !selectedElement) {
            return (
                <PencilProperties
                    elementsCount={elementsCount}
                    pencilSettings={pencilSettings}
                    updatePencilSettings={updatePencilSettings}
                    onAddShape={onAddShape}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "draw") {
            return (
                <DrawProperties
                    element={selectedElement as DrawElement}
                    updateElement={updateElement as (id: string, u: Partial<DrawElement>) => void}
                    updatePencilSettings={updatePencilSettings}
                    isFillMode={isFillMode}
                    onToggleFillMode={onToggleFillMode}
                    onAddShape={onAddShape}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "table") {
            return (
                <TableProperties
                    element={selectedElement as TableElement}
                    updateElement={updateElement as (id: string, u: Partial<TableElement>) => void}
                />
            );
        }

        if (selectedElement?.type === "clock") {
            return (
                <ClockProperties
                    element={selectedElement as ClockElement}
                    updateElement={updateElement as (id: string, u: Partial<ClockElement>) => void}
                />
            );
        }

        if (selectedElement?.type === "timeline") {
            return (
                <TimelineProperties
                    selectedElement={selectedElement as TimelineElement}
                    updateElement={updateElement as any}
                />
            );
        }

        if (selectedElement?.type === "card") {
            return (
                <CardProperties
                    selectedElement={selectedElement as CardElement}
                    updateElement={updateElement as any}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "button") {
            return (
                <ButtonProperties
                    selectedElement={selectedElement as ButtonElement}
                    updateElement={updateElement as any}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "navigation") {
            return (
                <NavigationProperties
                    element={selectedElement as NavigationElement}
                    canvases={canvases}
                    isFloating={isPropertiesFloating}
                    onCreateCanvas={onCreateCanvas}
                    onDeleteLink={onDeleteNavigationLink}
                    updateElement={updateElement as (id: string, updates: Partial<NavigationElement>) => void}
                />
            );
        }

        if (selectedElement?.type === "icon") {
            return (
                <IconProperties
                    selectedElement={selectedElement as IconElement}
                    updateElement={updateElement as any}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "image") {
            return (
                <ImageProperties
                    selectedElement={selectedElement as ImageElement}
                    updateElement={updateElement as any}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "form") {
            return (
                <FormProperties
                    element={selectedElement as FormElement}
                    updateElement={updateElement as (id: string, u: Partial<FormElement>) => void}
                />
            );
        }

        if (selectedElement?.type === "grid") {
            return (
                <GridProperties
                    selectedElement={selectedElement as GridElement}
                    updateElement={updateElement as any}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        if (selectedElement?.type === "progress") {
            return (
                <ProgressProperties
                    selectedElement={selectedElement as ProgressElement}
                    updateElement={updateElement as any}
                />
            );
        }

        if (selectedElement?.type === "text") {
            return (
                <TextProperties
                    key={selectedElement.id}
                    element={selectedElement as TextElement}
                    updateElement={updateElement as (id: string, u: Partial<TextElement>) => void}
                    isFloating={isPropertiesFloating}
                />
            );
        }

        return (
            <p className="mt-6 text-center text-sm text-gray-500">
                Select an element to edit its properties.
            </p>
        );
    })();

    // ── Panel shell (shared between docked + floating) ────────────────────────

    const panelMenu = (isDocked: boolean) => (
        <>
            <h2 className={`text-sm font-semibold ${isDocked ? "text-gray-300" : "text-black"}`}>
                Properties
            </h2>

            <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                className="absolute right-0 flex h-8 w-8 items-center justify-center text-white transition hover:bg-white hover:text-black"
            >
                <MoreVertical size={18} />
            </button>

            {isMenuOpen && (
                <div className="absolute right-0 top-10 z-50 w-32 border border-neutral-600 bg-neutral-800 p-1 shadow-lg">
                    <button
                        type="button"
                        onClick={() => { setIsPropertiesMinimised(true); setIsMenuOpen(false); }}
                        className="w-full px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white hover:text-black"
                    >
                        Minimise
                    </button>

                    {isDocked ? (
                        <button
                            type="button"
                            onClick={handleFloat}
                            className="w-full px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white hover:text-black"
                        >
                            Float
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleDock}
                            className="w-full px-3 py-2 text-left text-sm text-gray-300 transition hover:bg-white hover:text-black"
                        >
                            Dock
                        </button>
                    )}
                </div>
            )}
        </>
    );

    // ── Render ────────────────────────────────────────────────────────────────

    return (
        <>
            {/* Docked Right Panel */}
            {!isPropertiesMinimised && !isPropertiesFloating && (
                <aside
                    ref={panelRef}
                    className="relative z-10 flex h-full w-72 shrink-0 flex-col border-l border-neutral-600/60 bg-black p-5"
                >
                    <div
                        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-center px-5 py-3 transition-colors duration-200 ${
                            isPropertiesScrolled
                                ? "border-b border-white/20 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-lg"
                                : "bg-transparent"
                        }`}
                    >
                        {panelMenu(true)}
                    </div>

                    <div
                        className={`absolute inset-0 overflow-y-auto px-5 pb-5 ${
                            selectedElement?.type === "navigation" ||
                            selectedElement?.type === "draw" ||
                            (isDrawMode && !selectedElement)
                                ? "pt-12"
                                : "pt-14"
                        } [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
                        onScroll={(event) => setIsPropertiesScrolled(event.currentTarget.scrollTop > 0)}
                    >
                        {propertiesContent}
                    </div>
                </aside>
            )}

            {/* Floating Properties Panel */}
            {!isPropertiesMinimised && (isPropertiesFloating || isDocking) && (
                <aside
                    className={`fixed z-50 flex flex-col rounded-3xl bg-neutral-800/50 p-5 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.65),0_8px_20px_-8px_rgba(0,0,0,0.45)] backdrop-blur-xl ${
                        isDocking
                            ? "transition-[left,top,width,height,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                            : "elements-panel-float-in"
                    }`}
                    style={{
                        left: floatingPosition.x,
                        top: floatingPosition.y,
                        width: isDocking ? dockPositionRef.current.width : 288,
                        height: isDocking ? dockPositionRef.current.height : 500,
                        opacity: isDocking ? 0.98 : 1,
                    }}
                >
                    <div
                        onPointerDown={handlePointerDown}
                        className={`relative z-20 -mx-5 -mt-5 ${
                            selectedElement?.type === "navigation" ||
                            selectedElement?.type === "draw" ||
                            (isDrawMode && !selectedElement)
                                ? "mb-2"
                                : "mb-4"
                        } flex shrink-0 cursor-move touch-none items-center justify-center select-none px-5 py-3 transition-colors duration-200 ${
                            isPropertiesScrolled
                                ? "border-b border-white/20 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-lg"
                                : "bg-transparent"
                        }`}
                    >
                        {panelMenu(false)}
                    </div>

                    <div
                        className="min-h-0 flex-1 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        onScroll={(event) => setIsPropertiesScrolled(event.currentTarget.scrollTop > 0)}
                    >
                        {propertiesContent}
                    </div>
                </aside>
            )}

            {/* Restore / Minimised Button */}
            {isPropertiesMinimised && (
                <button
                    type="button"
                    onClick={() => setIsPropertiesMinimised(false)}
                    className="absolute right-2 top-20 z-50 flex h-9 w-9 items-center justify-center rounded-lg border border-gray-700 bg-gray-900 text-gray-400 shadow-lg transition hover:border-gray-500 hover:bg-gray-800 hover:text-white"
                    title="Show Properties"
                >
                    <PanelRightOpen size={18} />
                </button>
            )}
        </>
    );
}