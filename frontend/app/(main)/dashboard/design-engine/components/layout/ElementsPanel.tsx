import { PanelLeftOpen } from "lucide-react";
import type {
    Dispatch,
    SetStateAction,
    PointerEvent as ReactPointerEvent,
} from "react";
import { useRef, useState } from "react";

import ElementsMenu from "./ElementsMenu";
import ElementList from "./ElementList";

type ElementsPanelProps = {
    isMenuOpen: boolean;
    setIsMenuOpen: Dispatch<SetStateAction<boolean>>;
    isElementsMinimised: boolean;
    setIsElementsMinimised: Dispatch<SetStateAction<boolean>>;
    isElementsFloating: boolean;
    setIsElementsFloating: Dispatch<SetStateAction<boolean>>;
    floatingPosition: {
        x: number;
        y: number;
    };
    setFloatingPosition: Dispatch<
        SetStateAction<{
            x: number;
            y: number;
        }>
    >;
    onAddText: () => void;
    onToggleDraw: () => void;
    isDrawMode: boolean;
    onToggleEraser: () => void;
    isEraserMode: boolean;
    onAddTable: () => void;
    onAddClock: () => void;
    onAddTimeline?: () => void;
    onAddCard?: () => void;
    onAddButton?: () => void;
    onAddIcon?: () => void;
    onAddImage?: () => void;
    onAddForm?: () => void;
    onAddGrid?: () => void;
    onAddProgress?: () => void;
    onAddNavigation?: () => void;
    isNavigationActive?: boolean;
    activeElementType?: string | null;
    onSelectBackground?: () => void;
    isBackgroundMode?: boolean;
};

export default function ElementsPanel({
    isMenuOpen,
    setIsMenuOpen,
    isElementsMinimised,
    setIsElementsMinimised,
    isElementsFloating,
    setIsElementsFloating,
    floatingPosition,
    setFloatingPosition,
    onAddText,
    onToggleDraw,
    isDrawMode,
    onToggleEraser,
    isEraserMode,
    onAddTable,
    onAddClock,
    onAddTimeline,
    onAddCard,
    onAddButton,
    onAddIcon,
    onAddImage,
    onAddForm,
    onAddGrid,
    onAddProgress,
    onAddNavigation,
    isNavigationActive = false,
    activeElementType = null,
    onSelectBackground,
    isBackgroundMode = false,
}: ElementsPanelProps) {
    const panelRef = useRef<HTMLElement | null>(null);
    const [isElementsScrolled, setIsElementsScrolled] = useState(false);
    const [isDocking, setIsDocking] = useState(false);
    const dockPositionRef = useRef({ left: 0, top: 0, width: 264, height: 500 });

    const handleFloat = () => {
        if (!panelRef.current) {
            return;
        }

        setIsDocking(false);
        const rect = panelRef.current.getBoundingClientRect();
        dockPositionRef.current = {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
        };

        setFloatingPosition({
            x: rect.left,
            y: rect.top,
        });

        setIsElementsFloating(true);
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
            setIsElementsFloating(false);
            setIsDocking(false);
        }, 500);
    };

    const handlePointerDown = (
        event: ReactPointerEvent<HTMLDivElement>
    ) => {
        if (!isElementsFloating) {
            return;
        }

        const startX = event.clientX;
        const startY = event.clientY;

        const initialX = floatingPosition.x;
        const initialY = floatingPosition.y;

        const handlePointerMove = (moveEvent: PointerEvent) => {
            const panelWidth = 288;
            const panelHeight = 500;

            const newX = Math.min(
                Math.max(0, initialX + moveEvent.clientX - startX),
                window.innerWidth - panelWidth
            );

            const newY = Math.min(
                Math.max(64, initialY + moveEvent.clientY - startY),
                window.innerHeight - panelHeight
            );

            setFloatingPosition({
                x: newX,
                y: newY,
            });
        };

        const handlePointerUp = () => {
            window.removeEventListener("pointermove", handlePointerMove);
            window.removeEventListener("pointerup", handlePointerUp);
        };

        window.addEventListener("pointermove", handlePointerMove);
        window.addEventListener("pointerup", handlePointerUp);
    };

    return (
        <>
            {/* Left Panel */}
            {!isElementsMinimised && !isElementsFloating && (
                <aside
                    ref={panelRef}
                    className="relative z-10 h-full w-66 shrink-0 min-h-0 border-r border-neutral-800 bg-black"
                >
                    <div
                        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-center px-5 py-3 transition-colors duration-200 ${
                            isElementsScrolled
                                ? "border-b border-white/20 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-lg"
                                : "bg-transparent"
                        }`}
                    >
                        <h2 className="text-sm font-semibold text-gray-300">
                            Elements
                        </h2>
                        <ElementsMenu
                            isMenuOpen={isMenuOpen}
                            setIsMenuOpen={setIsMenuOpen}
                            setIsElementsMinimised={setIsElementsMinimised}
                            setIsElementsFloating={handleFloat}
                            isElementsFloating={isElementsFloating}
                        />
                    </div>
                    <div
                        className="absolute inset-0 overflow-y-auto px-5 pb-5 pt-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        onScroll={(event) =>
                            setIsElementsScrolled(event.currentTarget.scrollTop > 0)
                        }
                    >
                        <div
                            style={{
                                direction: "rtl",
                                scrollbarWidth: "none",
                            }}
                        >
                            <div style={{ direction: "ltr" }}>
                                <ElementList
                                    onAddText={onAddText}
                                    onToggleDraw={onToggleDraw}
                                    isDrawMode={isDrawMode}
                                    onToggleEraser={onToggleEraser}
                                    isEraserMode={isEraserMode}
                                    onAddTable={onAddTable}
                                    onAddClock={onAddClock}
                                    onAddTimeline={onAddTimeline}
                                    onAddCard={onAddCard}
                                    onAddButton={onAddButton}
                                    onAddIcon={onAddIcon}
                                    onAddImage={onAddImage}
                                    onAddForm={onAddForm}
                                    onAddGrid={onAddGrid}
                                    onAddProgress={onAddProgress}
                                    onAddNavigation={onAddNavigation}
                                    isNavigationActive={isNavigationActive}
                                    activeElementType={activeElementType}
                                    isFloating={false}
                                    onSelectBackground={onSelectBackground}
                                    isBackgroundMode={isBackgroundMode}
                                />
                            </div>
                        </div>
                    </div>
                </aside>
            )}

            {/* Floating Elements Panel */}
            {!isElementsMinimised && (isElementsFloating || isDocking) && (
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
                    {/* Drag Area */}
                    <div
                        onPointerDown={handlePointerDown}
                        className={`relative z-20 -mx-5 -mt-5 mb-4 flex shrink-0 cursor-move touch-none items-center justify-center select-none px-5 py-3 transition-colors duration-200 ${
                            isElementsScrolled
                                ? "border-b border-white/20 bg-white/15 shadow-lg shadow-black/10 backdrop-blur-lg"
                                : "bg-transparent"
                        }`}
                    >
                        <h2 className="text-sm font-semibold text-black">
                            Elements
                        </h2>

                        <ElementsMenu
                            isMenuOpen={isMenuOpen}
                            setIsMenuOpen={setIsMenuOpen}
                            setIsElementsMinimised={
                                setIsElementsMinimised
                            }
                            setIsElementsFloating={handleDock}
                            isElementsFloating={isElementsFloating}
                        />
                    </div>

                    {/* Elements */}
                    <div
                        className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        onScroll={(event) =>
                            setIsElementsScrolled(event.currentTarget.scrollTop > 0)
                        }
                    >
                        <div style={{ direction: "ltr" }}>
                            <ElementList
                                onAddText={onAddText}
                                onToggleDraw={onToggleDraw}
                                isDrawMode={isDrawMode}
                                onToggleEraser={onToggleEraser}
                                isEraserMode={isEraserMode}
                                onAddTable={onAddTable}
                                onAddClock={onAddClock}
                                onAddTimeline={onAddTimeline}
                                onAddCard={onAddCard}
                                onAddButton={onAddButton}
                                onAddIcon={onAddIcon}
                                onAddImage={onAddImage}
                                onAddForm={onAddForm}
                                onAddGrid={onAddGrid}
                                onAddProgress={onAddProgress}
                                onAddNavigation={onAddNavigation}
                                isNavigationActive={isNavigationActive}
                                activeElementType={activeElementType}
                                isFloating={true}
                                onSelectBackground={onSelectBackground}
                                isBackgroundMode={isBackgroundMode}
                            />
                        </div>
                    </div>
                </aside>
            )}

            {/* Restore Elements Panel */}
            {isElementsMinimised && (
                <button
                    type="button"
                    onClick={() => setIsElementsMinimised(false)}
                    className="absolute left-2 top-20 z-50 flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-gray-900 text-gray-400 shadow-lg transition hover:border-gray-500 hover:bg-gray-800 hover:text-white"
                    title="Show Elements"
                >
                    <PanelLeftOpen size={18} />
                </button>
            )}
        </>
    );
}