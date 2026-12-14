import {
    Eraser,
    Grid3X3,
    CreditCard,
    Gauge,
    Clock,
    GitBranch,
    Table,
    ClipboardPenLine,
    PanelTop,
    Pencil,
    Image,
    Link2,
    Star,
    Palette,
} from "lucide-react";

type ElementListProps = {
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
    isFloating?: boolean;
    onSelectBackground?: () => void;
    isBackgroundMode?: boolean;
};

export default function ElementList({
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
    isFloating = false,
    onSelectBackground,
    isBackgroundMode = false,
}: ElementListProps) {
    return (
        <div className={`space-y-2 ${isFloating
            ? "[&>button]:border-[0.5px] [&>button]:border-white/60 [&>button]:text-black [&>button:hover]:text-white [&>button[aria-pressed=true]]:text-white [&>button[data-active=true]]:text-white [&>button]:transition-colors"
            : ""}`}>

            {/* Navigation */}
            <button
                type="button"
                onClick={onAddNavigation}
                data-active={isNavigationActive}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    isNavigationActive
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 font-semibold text-white">
                    <PanelTop size={17} />
                </span>
                <span>Navigation</span>
            </button>

            {/* Draw */}
            <button
                type="button"
                onClick={onToggleDraw}
                aria-pressed={isDrawMode}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    isDrawMode
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span
                        className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 font-semibold text-white"
                >
                    <Pencil size={17} />
                </span>
                <span className="flex-1">Draw</span>
            </button>

            {/* Eraser */}
            <button
                type="button"
                onClick={onToggleEraser}
                aria-pressed={isEraserMode}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    isEraserMode
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span
                        className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white"
                >
                    <Eraser size={17} />
                </span>
                <span className="flex-1">Eraser</span>
            </button>

            {/* Text */}
            <button
                type="button"
                onClick={onAddText}
                data-active={activeElementType === "text"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    activeElementType === "text"
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 font-semibold text-white">
                    T
                </span>
                <span>Text</span>
            </button>

            {/* Image */}
            <button
                type="button"
                onClick={onAddImage}
                data-active={activeElementType === "image"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "image"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Image size={17} />
                </span>
                <span className="flex-1">Image</span>
            </button>

            {/* Button / Link */}
            <button
                type="button"
                onClick={onAddButton}
                data-active={activeElementType === "button"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "button"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Link2 size={17} />
                </span>
                <span className="flex-1">Button / Link</span>
            </button>

            {/* Icon */}
            <button
                type="button"
                onClick={onAddIcon}
                data-active={activeElementType === "icon"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "icon"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Star size={17} />
                </span>
                <span className="flex-1">Icon</span>
            </button>

            {/* Dashboard Background */}
            <button
                type="button"
                onClick={onSelectBackground}
                aria-pressed={isBackgroundMode}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    isBackgroundMode
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span
                        className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 font-semibold text-white"
                >
                    <Palette size={17} />
                </span>
                <span className="flex-1">Dashboard Background</span>
            </button>

            {/* Grid */}
            <button
                type="button"
                onClick={onAddGrid}
                data-active={activeElementType === "grid"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "grid"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Grid3X3 size={17} />
                </span>
                <span className="flex-1">Grid</span>
            </button>

            {/* Card */}
            <button
                type="button"
                onClick={onAddCard}
                data-active={activeElementType === "card"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "card"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <CreditCard size={17} />
                </span>
                <span className="flex-1">Card</span>
            </button>

            {/* Progress */}
            <button
                type="button"
                onClick={onAddProgress}
                data-active={activeElementType === "progress"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "progress"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Gauge size={17} />
                </span>
                <span className="flex-1">Progress</span>
            </button>

            {/* Counter */}
            <button
                type="button"
                onClick={onAddClock}
                data-active={activeElementType === "clock"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "clock"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Clock size={17} />
                </span>
                <span className="flex-1">Clock counter</span>
            </button>

            {/* Timeline */}
            <button
                type="button"
                onClick={onAddTimeline}
                data-active={activeElementType === "timeline"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "timeline"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <GitBranch size={17} />
                </span>
                <span className="flex-1">Timeline</span>
            </button>

            {/* Table */}
            <button
                type="button"
                onClick={onAddTable}
                data-active={activeElementType === "table"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm text-gray-300 transition active:scale-[0.99] ${
                    activeElementType === "table"
                        ? "border-neutral-800 bg-neutral-900"
                        : "border-neutral-800 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <Table size={17} />
                </span>
                <span className="flex-1">Table</span>
            </button>

            {/* Form */}
            <button
                type="button"
                onClick={onAddForm}
                data-active={activeElementType === "form"}
                className={`flex w-full items-center gap-3 border px-4 py-3 text-left text-sm transition ${
                    activeElementType === "form"
                        ? "border-neutral-800 bg-neutral-900 text-gray-300"
                        : "border-neutral-800 text-gray-300 hover:border-neutral-800 hover:bg-neutral-900"
                }`}
            >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-neutral-800 text-white">
                    <ClipboardPenLine size={17} />
                </span>
                <span>Form</span>
            </button>

        </div>
    );
}