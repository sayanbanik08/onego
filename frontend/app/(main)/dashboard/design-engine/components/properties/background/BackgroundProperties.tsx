import { useRef, useState } from "react";
import { ImagePlus, Music2, Pause, Play, Trash2, Upload } from "lucide-react";
import type {
    BackgroundMusicPlaybackStatus,
    DashboardBackgroundSettings,
    BackgroundType,
} from "../../../types/elements";
import {
    deleteBackgroundMusicCover,
    deleteBackgroundMusic,
    saveBackgroundMusic,
    saveBackgroundMusicCover,
} from "../../../utils/backgroundMusicStorage";
import ImageShadowSection from "../image/ImageShadowSection";
import ImageTransformSection from "../image/ImageTransformSection";

const DEFAULT_BG: DashboardBackgroundSettings = {
    type: "solid",
    color: "#ffffff",
    gradientType: "linear",
    gradientAngle: 135,
    gradientColor1: "#0f172a",
    gradientColor2: "#1e1b4b",
    imageUrl: "",
    imageFit: "cover",
    imageOpacity: 1,
    imageBlur: 0,
    imageOverlayColor: "#000000",
    imageOverlayOpacity: 0.2,
    showGridDots: true,
    gridDotsColor: "#b8b8b8",
    gridDotsSize: 20,
    backgroundMusicId: undefined,
    backgroundMusicName: undefined,
    backgroundMusicVolume: 0.7,
    backgroundMusicLoop: true,
    backgroundMusicPlaying: false,
    backgroundMusicCardVisible: false,
    backgroundMusicCardWidth: undefined,
    backgroundMusicCardHeight: undefined,
    backgroundMusicCardCornerRadius: undefined,
    backgroundMusicCardBackgroundVisible: true,
    backgroundMusicCardBackgroundColor: undefined,
    backgroundMusicCardFontColor: undefined,
    backgroundMusicCardFontFamily: undefined,
    backgroundMusicCardSize: 100,
    backgroundMusicCardRotation: 0,
    backgroundMusicCardOpacity: 1,
    backgroundMusicCardShadow: "none",
    backgroundMusicCardShadowColor: "#000000",
    backgroundMusicCardShadowBlur: 12,
    backgroundMusicCardShadowOffsetX: 0,
    backgroundMusicCardShadowOffsetY: 4,
    backgroundMusicCardShadowSpread: 0,
    backgroundMusicCoverId: undefined,
    backgroundMusicCoverName: undefined,
    backgroundMusicCardStyle: "dark",
    backgroundMusicCardX: undefined,
    backgroundMusicCardY: undefined,
    backgroundMusicCardZIndex: undefined,
};

type Props = {
    backgroundSettings?: DashboardBackgroundSettings;
    updateBackgroundSettings: (updates: Partial<DashboardBackgroundSettings>) => void;
    isFloating?: boolean;
    musicPlaybackStatus?: BackgroundMusicPlaybackStatus;
};

export default function BackgroundProperties({
    backgroundSettings,
    updateBackgroundSettings,
    isFloating = false,
    musicPlaybackStatus = "idle",
}: Props) {
    const [musicError, setMusicError] = useState<string | null>(null);
    const musicFileInputRef = useRef<HTMLInputElement | null>(null);
    const coverFileInputRef = useRef<HTMLInputElement | null>(null);
    const bg = backgroundSettings ?? DEFAULT_BG;
    const upBg = updateBackgroundSettings;
    const musicCardStyle = bg.backgroundMusicCardStyle ?? "dark";
    const defaultMusicCardWidth = musicCardStyle === "bar" ? 480 : 288;
    const defaultMusicCardHeight =
        musicCardStyle === "bar" ? 92
            : musicCardStyle === "square" ? 480
                : musicCardStyle === "cd" ? 324
                    : 108;
    const defaultMusicCardRadius =
        musicCardStyle === "bar" ? 38
            : musicCardStyle === "square" ? 4
                : musicCardStyle === "cd" ? 0
                    : 4;
    const defaultMusicCardBackground =
        musicCardStyle === "square" ? "#fafafa"
            : musicCardStyle === "cd" ? "#ffffff"
                : musicCardStyle === "bar" ? "#171717"
                    : "#09090b";
    const defaultMusicCardFontColor =
        musicCardStyle === "square" ? "#171717" : "#ffffff";
    const borderClassName = isFloating ? "border-white/60" : "border-neutral-700";
    const boxClassName = `border p-3 ${borderClassName}`;
    const controlBoxClassName = `border bg-neutral-950 p-2 ${borderClassName}`;
    const labelClassName = `text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`;
    const valueClassName = `text-xs ${isFloating ? "text-white" : "text-gray-500"}`;

    const handleMusicUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        setMusicError(null);
        if (file.type && !file.type.startsWith("audio/")) {
            setMusicError("Choose an audio file.");
            return;
        }

        const musicId = crypto.randomUUID();
        try {
            await saveBackgroundMusic(musicId, file);
        } catch (error) {
            setMusicError(
                error instanceof Error ? error.message : "Could not save the audio file."
            );
            return;
        }

        const previousMusicId = bg.backgroundMusicId;
        upBg({
            backgroundMusicId: musicId,
            backgroundMusicName: file.name,
            backgroundMusicVolume: bg.backgroundMusicVolume ?? 0.7,
            backgroundMusicLoop: bg.backgroundMusicLoop ?? true,
            backgroundMusicPlaying: true,
        });

        if (previousMusicId) {
            try {
                await deleteBackgroundMusic(previousMusicId);
            } catch (error) {
                setMusicError(
                    error instanceof Error
                        ? `New track saved, but the previous track could not be removed: ${error.message}`
                        : "New track saved, but the previous track could not be removed."
                );
            }
        }
    };

    const handleCoverUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;

        setMusicError(null);
        if (!file.type.startsWith("image/")) {
            setMusicError("Choose an image file for the music cover.");
            return;
        }

        const coverId = crypto.randomUUID();
        try {
            await saveBackgroundMusicCover(coverId, file);
        } catch (error) {
            setMusicError(
                error instanceof Error ? error.message : "Could not save the cover image."
            );
            return;
        }

        const previousCoverId = bg.backgroundMusicCoverId;
        upBg({
            backgroundMusicCoverId: coverId,
            backgroundMusicCoverName: file.name,
        });

        if (previousCoverId) {
            try {
                await deleteBackgroundMusicCover(previousCoverId);
            } catch (error) {
                setMusicError(
                    error instanceof Error
                        ? `New cover saved, but the previous cover could not be removed: ${error.message}`
                        : "New cover saved, but the previous cover could not be removed."
                );
            }
        }
    };

    const handleCoverRemoval = async () => {
        setMusicError(null);
        if (bg.backgroundMusicCoverId) {
            try {
                await deleteBackgroundMusicCover(bg.backgroundMusicCoverId);
            } catch (error) {
                setMusicError(
                    error instanceof Error ? error.message : "Could not remove the cover image."
                );
                return;
            }
        }
        upBg({
            backgroundMusicCoverId: undefined,
            backgroundMusicCoverName: undefined,
        });
    };

    const handleMusicRemoval = async () => {
        setMusicError(null);
        if (bg.backgroundMusicCoverId) {
            try {
                await deleteBackgroundMusicCover(bg.backgroundMusicCoverId);
            } catch (error) {
                setMusicError(
                    error instanceof Error ? error.message : "Could not remove the cover image."
                );
                return;
            }
        }
        if (bg.backgroundMusicId) {
            try {
                await deleteBackgroundMusic(bg.backgroundMusicId);
            } catch (error) {
                setMusicError(
                    error instanceof Error ? error.message : "Could not remove the saved audio file."
                );
                return;
            }
        }
        upBg({
            backgroundMusicId: undefined,
            backgroundMusicName: undefined,
            backgroundMusicPlaying: false,
            backgroundMusicCardVisible: false,
            backgroundMusicCardX: undefined,
            backgroundMusicCardY: undefined,
        });
    };

    const handleReset = async () => {
        setMusicError(null);
        if (bg.backgroundMusicCoverId) {
            try {
                await deleteBackgroundMusicCover(bg.backgroundMusicCoverId);
            } catch (error) {
                setMusicError(
                    error instanceof Error ? error.message : "Could not remove the cover image."
                );
                return;
            }
        }
        if (bg.backgroundMusicId) {
            try {
                await deleteBackgroundMusic(bg.backgroundMusicId);
            } catch (error) {
                setMusicError(
                    error instanceof Error ? error.message : "Could not remove the saved audio file."
                );
                return;
            }
        }
        upBg(DEFAULT_BG);
    };

    return (
        <div className="flex w-full max-w-full min-w-0 flex-col gap-5 overflow-x-hidden pb-8">
            <div className={`border px-3 py-3 ${borderClassName}`}>
                <div className="text-sm font-medium text-white">Dashboard Background</div>
                <div className={`mt-1 text-xs ${isFloating ? "text-white" : "text-gray-500"}`}>
                    Type: Dashboard Background
                </div>
            </div>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Background Type</h3>
                <div className={boxClassName}>
                    <div className="grid min-w-0 grid-cols-3 gap-1.5">
                        {(["solid", "gradient", "image"] as BackgroundType[]).map((t) => (
                            <button
                                key={t}
                                type="button"
                                onClick={() => upBg({ type: t })}
                                className={`min-w-0 truncate border px-1 py-1.5 text-[11px] font-medium capitalize transition ${
                                    bg.type === t
                                        ? "border-neutral-400 bg-neutral-600 text-white"
                                        : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-white hover:text-white"
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── SOLID ─── */}
            {bg.type === "solid" && (
                <section className="space-y-3">
                    <h3 className="text-sm font-medium text-gray-200">Color</h3>
                    <div className={boxClassName}>
                        <div className="flex items-center justify-between gap-2">
                            <input
                                type="color"
                                value={bg.color}
                                onChange={(e) => upBg({ color: e.target.value })}
                                className="h-8 w-10 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5"
                            />
                            <span className={`font-mono ${valueClassName}`}>{bg.color}</span>
                        </div>
                    </div>
                </section>
            )}

            {/* ─── GRADIENT ─── */}
            {bg.type === "gradient" && (
                <section className="space-y-3">
                    <h3 className="text-sm font-medium text-gray-200">Gradient Settings</h3>
                    <div className={`space-y-3 ${boxClassName}`}>
                        <div className="space-y-1">
                            <span className={labelClassName}>Gradient Style</span>
                            <div className={`flex gap-1 ${controlBoxClassName}`}>
                                {(["linear", "radial"] as const).map((gt) => (
                                    <button
                                        key={gt}
                                        type="button"
                                        onClick={() => upBg({ gradientType: gt })}
                                        className={`flex-1 border py-1.5 text-xs capitalize transition ${
                                            bg.gradientType === gt
                                                ? "border-neutral-400 bg-neutral-600 text-white"
                                                : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-white hover:text-white"
                                        }`}
                                    >
                                        {gt}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {bg.gradientType === "linear" && (
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className={labelClassName}>Angle</span>
                                    <span className={valueClassName}>{bg.gradientAngle}°</span>
                                </div>
                                <div className={`flex items-center justify-center ${controlBoxClassName}`}>
                                    <input
                                        type="range" min="0" max="360" step="1"
                                        value={bg.gradientAngle}
                                        onChange={(e) => upBg({ gradientAngle: Number(e.target.value) })}
                                        className="w-full cursor-pointer accent-neutral-400"
                                    />
                                </div>
                            </div>
                        )}
                        <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                                <span className={labelClassName}>Color 1</span>
                                <div className={controlBoxClassName}>
                                    <div className="flex items-center justify-between gap-1">
                                        <input type="color" value={bg.gradientColor1}
                                            onChange={(e) => upBg({ gradientColor1: e.target.value })}
                                            className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5" />
                                        <span className={`min-w-0 truncate font-mono ${valueClassName}`}>{bg.gradientColor1}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <span className={labelClassName}>Color 2</span>
                                <div className={controlBoxClassName}>
                                    <div className="flex items-center justify-between gap-1">
                                        <input type="color" value={bg.gradientColor2}
                                            onChange={(e) => upBg({ gradientColor2: e.target.value })}
                                            className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5" />
                                        <span className={`min-w-0 truncate font-mono ${valueClassName}`}>{bg.gradientColor2}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className={`h-10 w-full border ${borderClassName}`}
                            style={{
                                background: bg.gradientType === "radial"
                                    ? `radial-gradient(circle, ${bg.gradientColor1}, ${bg.gradientColor2})`
                                    : `linear-gradient(${bg.gradientAngle}deg, ${bg.gradientColor1}, ${bg.gradientColor2})`,
                            }}
                        />
                    </div>
                </section>
            )}

            {/* ─── IMAGE ─── */}
            {bg.type === "image" && (
                <section className="space-y-3">
                    <h3 className="text-sm font-medium text-gray-200">Image Settings</h3>
                    <div className={`space-y-3 ${boxClassName}`}>
                        <div className="space-y-1">
                            <span className={labelClassName}>Upload Image</span>
                            <label className={`flex cursor-pointer flex-col items-center justify-center gap-1 border border-dashed ${borderClassName} bg-neutral-950 py-5 transition hover:border-white`}>
                                <span className="text-2xl">🖼️</span>
                                <span className={valueClassName}>Click to choose image</span>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        const url = URL.createObjectURL(file);
                                        upBg({ imageUrl: url });
                                    }}
                                />
                            </label>
                            {bg.imageUrl && (
                                <div className={`mt-2 overflow-hidden border ${borderClassName}`}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={bg.imageUrl} alt="bg preview" className="h-20 w-full object-cover" />
                                </div>
                            )}
                        </div>

                        <span className={labelClassName}>Fit</span>
                        <div className={`space-y-3 ${boxClassName}`}>
                            <div>
                                <div className={controlBoxClassName}>
                                    <div className="grid grid-cols-3 gap-1">
                                        {(["cover", "contain", "tile"] as const).map((f) => (
                                            <button key={f} type="button"
                                                onClick={() => upBg({ imageFit: f })}
                                                className={`border py-1.5 text-xs capitalize transition ${
                                                    bg.imageFit === f
                                                        ? "border-neutral-400 bg-neutral-600 text-white"
                                                        : "border-neutral-700 bg-neutral-950 text-gray-400 hover:border-white hover:text-white"
                                                }`}
                                            >{f}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className={`space-y-2 ${controlBoxClassName}`}>
                                <div className="flex items-center justify-between">
                                    <span className={labelClassName}>Image Opacity</span>
                                    <span className={valueClassName}>{Math.round(bg.imageOpacity * 100)}%</span>
                                </div>
                                <input type="range" min="0" max="1" step="0.05" value={bg.imageOpacity}
                                    onChange={(e) => upBg({ imageOpacity: Number(e.target.value) })}
                                    className="w-full cursor-pointer accent-neutral-400" />
                            </div>

                            <div className={`space-y-2 ${controlBoxClassName}`}>
                                <div className="flex items-center justify-between">
                                    <span className={labelClassName}>Blur</span>
                                    <span className={valueClassName}>{bg.imageBlur}px</span>
                                </div>
                                <input type="range" min="0" max="30" step="1" value={bg.imageBlur}
                                    onChange={(e) => upBg({ imageBlur: Number(e.target.value) })}
                                    className="w-full cursor-pointer accent-neutral-400" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <span className={labelClassName}>Color Overlay</span>
                            <div className={`space-y-3 ${controlBoxClassName}`}>
                                <div className="flex items-center justify-between gap-2">
                                    <span className={labelClassName}>Overlay Color</span>
                                    <div className="flex items-center gap-2">
                                        <input type="color" value={bg.imageOverlayColor}
                                            onChange={(e) => upBg({ imageOverlayColor: e.target.value })}
                                            className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5" />
                                        <span className={`font-mono ${valueClassName}`}>{bg.imageOverlayColor}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className={labelClassName}>Overlay Opacity</span>
                                        <span className={valueClassName}>{Math.round(bg.imageOverlayOpacity * 100)}%</span>
                                    </div>
                                    <input type="range" min="0" max="1" step="0.05" value={bg.imageOverlayOpacity}
                                        onChange={(e) => upBg({ imageOverlayOpacity: Number(e.target.value) })}
                                        className="w-full cursor-pointer accent-neutral-400" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Grid Dots</h3>
                <div className={`space-y-3 ${boxClassName}`}>
                    <div className="flex items-center justify-between">
                        <span className={labelClassName}>Show Grid Dots</span>
                        <button
                            type="button"
                            onClick={() => upBg({ showGridDots: !bg.showGridDots })}
                            className={`relative h-5 w-9 rounded-full border transition-colors ${
                                bg.showGridDots ? "border-neutral-300 bg-neutral-600" : "border-neutral-500 bg-neutral-800"
                            }`}
                        >
                            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                bg.showGridDots ? "left-4" : "left-0.5"
                            }`} />
                        </button>
                    </div>
                    {bg.showGridDots && (
                        <>
                            <div className={`flex items-center justify-between ${controlBoxClassName}`}>
                                <span className={labelClassName}>Dot Color</span>
                                <input type="color" value={bg.gridDotsColor}
                                    onChange={(e) => upBg({ gridDotsColor: e.target.value })}
                                    className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5" />
                            </div>
                            <div className={`space-y-2 ${controlBoxClassName}`}>
                                <div className="flex items-center justify-between">
                                    <span className={labelClassName}>Dot Spacing</span>
                                    <span className={valueClassName}>{bg.gridDotsSize}px</span>
                                </div>
                                <input type="range" min="10" max="50" step="2" value={bg.gridDotsSize}
                                    onChange={(e) => upBg({ gridDotsSize: Number(e.target.value) })}
                                    className="w-full cursor-pointer accent-neutral-400" />
                            </div>
                        </>
                    )}
                </div>
            </section>

            <section className="space-y-3">
                <h3 className="text-sm font-medium text-gray-200">Background Music</h3>
                <div className={`space-y-3 ${boxClassName}`}>
                    <input
                        ref={musicFileInputRef}
                        type="file"
                        accept="audio/*"
                        aria-label="Upload background music"
                        className="hidden"
                        onChange={handleMusicUpload}
                    />
                    <input
                        ref={coverFileInputRef}
                        type="file"
                        accept="image/*"
                        aria-label="Upload music cover photo"
                        className="hidden"
                        onChange={handleCoverUpload}
                    />
                    <div className="space-y-1">
                        <h4 className={`text-[13px] font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Track Controls</h4>
                        <div className={`space-y-3 border p-3 ${borderClassName}`}>
                    {bg.backgroundMusicId ? (
                        <>
                            <div className={`flex min-w-0 items-center justify-between gap-2 ${controlBoxClassName}`}>
                                <div className="flex min-w-0 items-center gap-2">
                                    <Music2 size={15} className="shrink-0 text-gray-400" />
                                    <span className={`min-w-0 truncate ${labelClassName}`} title={bg.backgroundMusicName}>
                                        {bg.backgroundMusicName || "Uploaded music"}
                                    </span>
                                </div>
                                <span className={`shrink-0 text-[10px] ${
                                    musicPlaybackStatus === "playing"
                                        ? "text-emerald-400"
                                        : musicPlaybackStatus === "blocked" || musicPlaybackStatus === "error"
                                            ? "text-amber-400"
                                            : valueClassName
                                }`}>
                                    {musicPlaybackStatus === "playing"
                                        ? "Playing"
                                        : musicPlaybackStatus === "loading"
                                            ? "Loading"
                                            : musicPlaybackStatus === "blocked"
                                                ? "Play required"
                                                : musicPlaybackStatus === "error"
                                                    ? "Audio error"
                                                    : "Paused"}
                                </span>
                            </div>
                            <div className="grid grid-cols-3 gap-1">
                                <button
                                    type="button"
                                    onClick={() => upBg({
                                        backgroundMusicPlaying: !bg.backgroundMusicPlaying,
                                    })}
                                    className="flex min-w-0 items-center justify-center gap-1 border border-neutral-700 bg-neutral-950 px-1 py-2 text-xs text-gray-300 transition hover:border-white hover:text-white"
                                >
                                    {bg.backgroundMusicPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{bg.backgroundMusicPlaying ? "Pause" : "Play"}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => musicFileInputRef.current?.click()}
                                    className="flex min-w-0 items-center justify-center gap-1 border border-neutral-700 bg-neutral-950 px-1 py-2 text-xs text-gray-300 transition hover:border-white hover:text-white"
                                >
                                    <Upload size={13} />
                                    <span>Replace</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleMusicRemoval}
                                    className="flex min-w-0 items-center justify-center gap-1 border border-neutral-700 bg-neutral-950 px-1 py-2 text-xs text-gray-300 transition hover:border-red-500 hover:text-red-300"
                                >
                                    <Trash2 size={13} />
                                    <span>Remove</span>
                                </button>
                            </div>
                            <div className={`flex min-w-0 items-center gap-2 ${controlBoxClassName}`}>
                                <button
                                    type="button"
                                    onClick={() => coverFileInputRef.current?.click()}
                                    className="flex h-9 shrink-0 items-center justify-center gap-1.5 border border-neutral-700 bg-neutral-950 px-2 text-xs text-gray-300 transition hover:border-white hover:text-white"
                                >
                                    <ImagePlus size={13} />
                                    <span>{bg.backgroundMusicCoverId ? "Replace Photo" : "Add Photo"}</span>
                                </button>
                                {bg.backgroundMusicCoverId ? (
                                    <>
                                        <span className="min-w-0 flex-1 truncate text-[11px] text-gray-500" title={bg.backgroundMusicCoverName}>
                                            {bg.backgroundMusicCoverName || "Cover photo"}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={handleCoverRemoval}
                                            aria-label="Remove cover photo"
                                            className="flex h-7 w-7 shrink-0 items-center justify-center border border-neutral-700 text-gray-400 transition hover:border-red-500 hover:text-red-300"
                                        >
                                            <Trash2 size={12} />
                                        </button>
                                    </>
                                ) : (
                                    <span className="min-w-0 truncate text-[11px] text-gray-500">Music cover</span>
                                )}
                            </div>
                            <div className={`space-y-2 ${controlBoxClassName}`}>
                                <div className="flex items-center justify-between">
                                    <span className={labelClassName}>Volume</span>
                                    <span className={valueClassName}>
                                        {Math.round((bg.backgroundMusicVolume ?? 0.7) * 100)}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="1"
                                    step="0.05"
                                    value={bg.backgroundMusicVolume ?? 0.7}
                                    onChange={(event) => upBg({
                                        backgroundMusicVolume: Number(event.target.value),
                                    })}
                                    aria-label="Background music volume"
                                    className="w-full cursor-pointer accent-neutral-400"
                                />
                            </div>
                            <div className={`flex items-center justify-between ${controlBoxClassName}`}>
                                <span className={labelClassName}>Loop</span>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={bg.backgroundMusicLoop ?? true}
                                    onClick={() => upBg({
                                        backgroundMusicLoop: !(bg.backgroundMusicLoop ?? true),
                                    })}
                                    className={`relative h-5 w-9 rounded-full border transition-colors ${
                                        (bg.backgroundMusicLoop ?? true)
                                            ? "border-neutral-300 bg-neutral-600"
                                            : "border-neutral-500 bg-neutral-800"
                                    }`}
                                >
                                    <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                        (bg.backgroundMusicLoop ?? true)
                                            ? "left-4"
                                            : "left-0.5"
                                    }`} />
                                </button>
                            </div>
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={() => musicFileInputRef.current?.click()}
                            className="flex w-full items-center justify-center gap-2 border border-neutral-500 bg-neutral-800 px-3 py-2 text-xs text-gray-300 transition hover:border-white hover:text-white"
                        >
                            <Upload size={14} />
                            Upload Music
                        </button>
                    )}
                    </div>
                    </div>
                    <div className={`flex items-center justify-between gap-2 ${controlBoxClassName}`}>
                        <div className="min-w-0">
                            <span className={labelClassName}>Show Music Card on Canvas</span>
                        </div>
                        <button
                            type="button"
                            role="switch"
                            aria-label="Show Music Card on Canvas"
                            aria-checked={Boolean(
                                bg.backgroundMusicId && bg.backgroundMusicCardVisible
                            )}
                            disabled={!bg.backgroundMusicId}
                            onClick={() => upBg({
                                backgroundMusicCardVisible: !bg.backgroundMusicCardVisible,
                            })}
                            className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
                                bg.backgroundMusicId && bg.backgroundMusicCardVisible
                                    ? "border-neutral-300 bg-neutral-600"
                                    : "border-neutral-500 bg-neutral-800"
                            }`}
                        >
                            <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                bg.backgroundMusicId && bg.backgroundMusicCardVisible
                                    ? "left-4"
                                    : "left-0.5"
                            }`} />
                        </button>
                    </div>
                    {bg.backgroundMusicId && bg.backgroundMusicCardVisible && (
                        <div className="space-y-1">
                            <h4 className={`text-[13px] font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Card Presets</h4>
                            <div className={controlBoxClassName}>
                                <div className="grid grid-cols-2 gap-2">
                                    {([
                                        ["dark", "Dark"],
                                        ["square", "Square"],
                                        ["cd", "CD"],
                                        ["bar", "Bar"],
                                    ] as const).map(([style, label]) => {
                                        const selected = (bg.backgroundMusicCardStyle ?? "dark") === style;
                                        return (
                                            <button
                                                type="button"
                                                key={style}
                                                onClick={() => upBg({ backgroundMusicCardStyle: style })}
                                                aria-pressed={selected}
                                                className={`group min-w-0 border p-2 text-left transition ${
                                                    selected
                                                        ? "border-white bg-neutral-800"
                                                        : "border-neutral-700 bg-neutral-950 hover:border-neutral-400"
                                                }`}
                                            >
                                                <div className={`relative mb-2 h-12 overflow-hidden border ${
                                                    style === "dark"
                                                        ? "border-neutral-950 bg-black"
                                                        : style === "square"
                                                            ? "border-neutral-400 bg-neutral-800"
                                                            : style === "bar"
                                                                ? "border-neutral-500 bg-neutral-800"
                                                                : "border-0 bg-transparent"
                                                }`}>
                                                    <div className="absolute left-2 top-2 h-7 w-7 border border-current/30 bg-current/10" />
                                                    <div className="absolute left-11 right-2 top-3 h-1.5 rounded-full bg-current/30" />
                                                    <div className="absolute left-11 right-5 top-7 h-1 rounded-full bg-current/20" />
                                                </div>
                                                <span className={`block truncate text-[11px] ${
                                                    selected ? "text-white" : valueClassName
                                                }`}>
                                                    {label}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                    {bg.backgroundMusicId && bg.backgroundMusicCardVisible && (
                        <>
                            <div className="@container min-w-0 space-y-1">
                                <h4 className={`text-[13px] font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Card Styling</h4>
                                <div className={`space-y-3 border p-3 ${borderClassName}`}>
                                <div className={`flex items-center justify-between gap-2 ${controlBoxClassName}`}>
                                    <div className="min-w-0">
                                        <span className={labelClassName}>Card Background</span>
                                    </div>
                                    <button
                                        type="button"
                                        role="switch"
                                        aria-label="Show music card background"
                                        aria-checked={bg.backgroundMusicCardBackgroundVisible ?? true}
                                        onClick={() => upBg({
                                            backgroundMusicCardBackgroundVisible:
                                                !(bg.backgroundMusicCardBackgroundVisible ?? true),
                                        })}
                                        className={`relative h-5 w-9 shrink-0 rounded-full border transition-colors ${
                                            (bg.backgroundMusicCardBackgroundVisible ?? true)
                                                ? "border-neutral-300 bg-neutral-600"
                                                : "border-neutral-500 bg-neutral-800"
                                        }`}
                                    >
                                        <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                            (bg.backgroundMusicCardBackgroundVisible ?? true)
                                                ? "left-4"
                                                : "left-0.5"
                                        }`} />
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 gap-2 @sm:grid-cols-2">
                                    {(bg.backgroundMusicCardBackgroundVisible ?? true) && (
                                        <label className={`flex min-w-0 items-center justify-between gap-2 ${controlBoxClassName}`}>
                                            <span className={valueClassName}>Background Color</span>
                                            <input
                                                type="color"
                                                value={bg.backgroundMusicCardBackgroundColor ?? defaultMusicCardBackground}
                                                onChange={(event) => upBg({
                                                    backgroundMusicCardBackgroundColor: event.target.value,
                                                })}
                                                aria-label="Music card background color"
                                                className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5"
                                            />
                                        </label>
                                    )}
                                    <label className={`flex min-w-0 items-center justify-between gap-2 ${controlBoxClassName}`}>
                                        <span className={valueClassName}>Font Color</span>
                                        <input
                                            type="color"
                                            value={bg.backgroundMusicCardFontColor ?? defaultMusicCardFontColor}
                                            onChange={(event) => upBg({
                                                backgroundMusicCardFontColor: event.target.value,
                                            })}
                                            aria-label="Music card font color"
                                            className="h-7 w-9 cursor-pointer border border-neutral-500 bg-neutral-900 p-0.5"
                                        />
                                    </label>
                                </div>
                                <label className="block space-y-1">
                                    <span className={valueClassName}>Font Family</span>
                                    <select
                                        value={bg.backgroundMusicCardFontFamily ?? "inherit"}
                                        onChange={(event) => upBg({
                                            backgroundMusicCardFontFamily: event.target.value === "inherit"
                                                ? undefined
                                                : event.target.value,
                                        })}
                                        aria-label="Music card font family"
                                        className="w-full border border-neutral-700 bg-neutral-950 px-2 py-2 text-xs text-gray-200"
                                    >
                                        <option value="inherit">Default</option>
                                        <option value="Arial, sans-serif">Arial</option>
                                        <option value="Inter, sans-serif">Inter</option>
                                        <option value="Georgia, serif">Georgia</option>
                                        <option value="'Courier New', monospace">Courier New</option>
                                        <option value="Verdana, sans-serif">Verdana</option>
                                    </select>
                                </label>
                                </div>
                            </div>
                            <div className="@container min-w-0 space-y-1">
                                <h4 className={`text-[13px] font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Frame Dimensions</h4>
                                <div className={`space-y-3 border p-3 ${borderClassName}`}>
                            <div className="space-y-3">
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <label htmlFor="music-card-width" className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Width</label>
                                        <div className="flex shrink-0 items-center gap-1">
                                            <input
                                                id="music-card-width"
                                                type="number"
                                                min="220"
                                                max="800"
                                                value={bg.backgroundMusicCardWidth ?? defaultMusicCardWidth}
                                                onChange={(event) => {
                                                    if (event.target.value === "") return;
                                                    upBg({
                                                        backgroundMusicCardWidth: Math.min(
                                                            800,
                                                            Math.max(220, Number(event.target.value))
                                                        ),
                                                    });
                                                }}
                                                className="w-11 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center font-mono text-xs text-white outline-none focus:border-neutral-300"
                                            />
                                            <span className="w-6 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center text-[10px] font-medium text-white">PX</span>
                                        </div>
                                    </div>
                                    <input
                                        type="range"
                                        min="220"
                                        max="800"
                                        step="4"
                                        value={bg.backgroundMusicCardWidth ?? defaultMusicCardWidth}
                                        onChange={(event) => upBg({
                                            backgroundMusicCardWidth: Number(event.target.value),
                                        })}
                                        aria-label="Music card width"
                                        className="block w-full min-w-0 cursor-pointer accent-neutral-400"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <label htmlFor="music-card-height" className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>Height</label>
                                        <div className="flex shrink-0 items-center gap-1">
                                            <input
                                                id="music-card-height"
                                                type="number"
                                                min="80"
                                                max="800"
                                                value={bg.backgroundMusicCardHeight ?? defaultMusicCardHeight}
                                                onChange={(event) => {
                                                    if (event.target.value === "") return;
                                                    upBg({
                                                        backgroundMusicCardHeight: Math.min(
                                                            800,
                                                            Math.max(80, Number(event.target.value))
                                                        ),
                                                    });
                                                }}
                                                className="w-11 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center font-mono text-xs text-white outline-none focus:border-neutral-300"
                                            />
                                            <span className="w-6 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center text-[10px] font-medium text-white">PX</span>
                                        </div>
                                    </div>
                                    <input
                                        type="range"
                                        min="80"
                                        max="800"
                                        step="4"
                                        value={bg.backgroundMusicCardHeight ?? defaultMusicCardHeight}
                                        onChange={(event) => upBg({
                                            backgroundMusicCardHeight: Number(event.target.value),
                                        })}
                                        aria-label="Music card height"
                                        className="block w-full min-w-0 cursor-pointer accent-neutral-400"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <label htmlFor="music-card-corner-radius" className={`text-xs font-medium ${isFloating ? "text-white" : "text-gray-400"}`}>
                                        Rounded Corners
                                    </label>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <input
                                            id="music-card-corner-radius"
                                            type="number"
                                            min="0"
                                            max="64"
                                            value={bg.backgroundMusicCardCornerRadius ?? defaultMusicCardRadius}
                                            onChange={(event) => {
                                                if (event.target.value === "") return;
                                                upBg({
                                                    backgroundMusicCardCornerRadius: Math.min(
                                                        64,
                                                        Math.max(0, Number(event.target.value))
                                                    ),
                                                });
                                            }}
                                            className="w-11 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center font-mono text-xs text-white outline-none focus:border-neutral-300"
                                        />
                                        <span className="w-6 border border-neutral-500 bg-neutral-950 px-0 py-0.5 text-center text-[10px] font-medium text-white">PX</span>
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min="0"
                                    max="64"
                                    step="1"
                                    value={bg.backgroundMusicCardCornerRadius ?? defaultMusicCardRadius}
                                    onChange={(event) => upBg({
                                        backgroundMusicCardCornerRadius: Number(event.target.value),
                                    })}
                                    aria-label="Music card corner radius"
                                    className="block w-full min-w-0 cursor-pointer accent-neutral-400"
                                />
                            </div>
                                </div>
                            </div>
                        </>
                    )}
                    {musicPlaybackStatus === "blocked" && (
                        <p className={valueClassName} role="status">
                            Autoplay was blocked by the browser. Press Play to start.
                        </p>
                    )}
                    {musicPlaybackStatus === "error" && (
                        <p className="text-xs text-amber-400" role="alert">
                            Could not load the saved audio. Replace the track to try again.
                        </p>
                    )}
                    {musicError && (
                        <p className="text-xs text-rose-400" role="alert">{musicError}</p>
                    )}
                </div>
            </section>

            {bg.backgroundMusicId && bg.backgroundMusicCardVisible && (
                <>
                    <ImageTransformSection
                        element={{
                            size: bg.backgroundMusicCardSize ?? 100,
                            rotation: bg.backgroundMusicCardRotation ?? 0,
                            opacity: bg.backgroundMusicCardOpacity ?? 1,
                        }}
                        updateElement={(updates) => upBg({
                            ...(updates.size !== undefined && {
                                backgroundMusicCardSize: updates.size,
                            }),
                            ...(updates.rotation !== undefined && {
                                backgroundMusicCardRotation: updates.rotation,
                            }),
                            ...(updates.opacity !== undefined && {
                                backgroundMusicCardOpacity: updates.opacity,
                            }),
                        })}
                        appearance="neutral"
                        isFloating={isFloating}
                    />
                    <ImageShadowSection
                        element={{
                            shadow: bg.backgroundMusicCardShadow ?? "none",
                            shadowColor: bg.backgroundMusicCardShadowColor ?? "#000000",
                            shadowBlur: bg.backgroundMusicCardShadowBlur ?? 12,
                            shadowOffsetX: bg.backgroundMusicCardShadowOffsetX ?? 0,
                            shadowOffsetY: bg.backgroundMusicCardShadowOffsetY ?? 4,
                            shadowSpread: bg.backgroundMusicCardShadowSpread ?? 0,
                        }}
                        updateElement={(updates) => upBg({
                            ...(updates.shadow !== undefined && {
                                backgroundMusicCardShadow: updates.shadow,
                            }),
                            ...(updates.shadowColor !== undefined && {
                                backgroundMusicCardShadowColor: updates.shadowColor,
                            }),
                            ...(updates.shadowBlur !== undefined && {
                                backgroundMusicCardShadowBlur: updates.shadowBlur,
                            }),
                            ...(updates.shadowOffsetX !== undefined && {
                                backgroundMusicCardShadowOffsetX: updates.shadowOffsetX,
                            }),
                            ...(updates.shadowOffsetY !== undefined && {
                                backgroundMusicCardShadowOffsetY: updates.shadowOffsetY,
                            }),
                            ...(updates.shadowSpread !== undefined && {
                                backgroundMusicCardShadowSpread: updates.shadowSpread,
                            }),
                        })}
                        appearance="neutral"
                        isFloating={isFloating}
                    />
                </>
            )}

            <button
                type="button"
                onClick={handleReset}
                className="w-full border border-neutral-500 bg-neutral-800 py-2 text-xs text-gray-300 transition hover:border-red-700 hover:bg-red-900/20 hover:text-red-400"
            >
                Reset to Default
            </button>
        </div>
    );
}
