import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { Disc3, Music2, Pause, Play } from "lucide-react";
import type {
    BackgroundMusicPlaybackStatus,
    DashboardBackgroundSettings,
} from "../../../../types/elements";
import { loadBackgroundMusic, loadBackgroundMusicCover } from "../../../../utils/backgroundMusicStorage";

export type CanvasDashboardBackgroundProps = {
    backgroundSettings?: DashboardBackgroundSettings;
    isMusicPlaying?: boolean;
    onMusicPlaybackChange?: (playing: boolean) => void;
    isDrawMode: boolean;
    isEraserMode: boolean;
    onSelectBackground?: () => void;
    onMusicPlaybackStatusChange?: (status: BackgroundMusicPlaybackStatus) => void;
    updateBackgroundSettings: (updates: Partial<DashboardBackgroundSettings>) => void;
    children: React.ReactNode;
};

export type CanvasBackgroundProps = CanvasDashboardBackgroundProps;

type MusicPlaybackContextValue = {
    currentTime: number;
    duration: number;
    seek: (time: number) => void;
    isPlaying: boolean;
    setIsPlaying: (playing: boolean) => void;
};

const MusicPlaybackContext = createContext<MusicPlaybackContextValue>({
    currentTime: 0,
    duration: 0,
    seek: () => {},
    isPlaying: false,
    setIsPlaying: () => {},
});

export function CanvasDashboardBackground({
    backgroundSettings: bg,
    isMusicPlaying,
    onMusicPlaybackChange,
    isDrawMode,
    isEraserMode,
    onSelectBackground,
    onMusicPlaybackStatusChange,
    children,
}: CanvasDashboardBackgroundProps) {
    const canvasRef = useRef<HTMLDivElement | null>(null);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playbackProgress, setPlaybackProgress] = useState({ currentTime: 0, duration: 0 });
    const effectiveMusicPlaying = isMusicPlaying ?? bg?.backgroundMusicPlaying ?? false;
    const handlePlaybackTimeUpdate = useCallback((currentTime: number) => {
        setPlaybackProgress((progress) => ({ ...progress, currentTime }));
    }, []);
    const handlePlaybackDurationChange = useCallback((duration: number) => {
        setPlaybackProgress((progress) => ({ ...progress, duration }));
    }, []);
    const seekMusic = useCallback((time: number) => {
        const audio = audioRef.current;
        if (!audio || !Number.isFinite(audio.duration)) return;
        const nextTime = Math.max(0, Math.min(time, audio.duration));
        audio.currentTime = nextTime;
        setPlaybackProgress((progress) => ({ ...progress, currentTime: nextTime }));
    }, []);
    const setMusicPlaying = useCallback((playing: boolean) => {
        onMusicPlaybackChange?.(playing);
    }, [onMusicPlaybackChange]);
    const musicPlayback = {
        ...playbackProgress,
        seek: seekMusic,
        isPlaying: effectiveMusicPlaying,
        setIsPlaying: setMusicPlaying,
    };
    const handlePlaybackStatusChange = useCallback((status: BackgroundMusicPlaybackStatus) => {
        onMusicPlaybackStatusChange?.(status);
        if (status === "blocked" || status === "error" || status === "ended") {
            setMusicPlaying(false);
        }
    }, [onMusicPlaybackStatusChange, setMusicPlaying]);

    const getCanvasBg = () => {
        if (!bg || bg.type === "solid") {
            return {
                backgroundColor: bg?.color ?? "#ffffff",
                backgroundImage: (bg?.showGridDots ?? true)
                    ? `radial-gradient(${bg?.gridDotsColor ?? "#b8b8b8"} 1px, transparent 1px)`
                    : "none",
                backgroundSize: (bg?.showGridDots ?? true)
                    ? `${bg?.gridDotsSize ?? 20}px ${bg?.gridDotsSize ?? 20}px`
                    : undefined,
            };
        }
        if (bg.type === "gradient") {
            const grad =
                bg.gradientType === "radial"
                    ? `radial-gradient(circle, ${bg.gradientColor1}, ${bg.gradientColor2})`
                    : `linear-gradient(${bg.gradientAngle}deg, ${bg.gradientColor1}, ${bg.gradientColor2})`;
            return {
                backgroundImage: bg.showGridDots
                    ? `radial-gradient(${bg.gridDotsColor} 1px, transparent 1px), ${grad}`
                    : grad,
                backgroundSize: bg.showGridDots
                    ? `${bg.gridDotsSize}px ${bg.gridDotsSize}px, 100% 100%`
                    : "100% 100%",
            };
        }
        // image mode: handled via child divs
        return {
            backgroundColor: bg.color,
            backgroundImage: bg.showGridDots
                ? `radial-gradient(${bg.gridDotsColor} 1px, transparent 1px)`
                : "none",
            backgroundSize: bg.showGridDots
                ? `${bg.gridDotsSize}px ${bg.gridDotsSize}px`
                : undefined,
        };
    };

    return (
        <div
            ref={canvasRef}
            className="relative min-h-[1200px] w-full"
            style={getCanvasBg()}
        >
            <MusicPlaybackContext.Provider value={musicPlayback}>
                <BackgroundMusicPlayer
                    key={bg?.backgroundMusicId ?? "no-background-music"}
                    audioRef={audioRef}
                    musicId={bg?.backgroundMusicId}
                    volume={bg?.backgroundMusicVolume ?? 0.7}
                    loop={bg?.backgroundMusicLoop ?? true}
                    playing={effectiveMusicPlaying}
                    onStatusChange={handlePlaybackStatusChange}
                    onTimeUpdate={handlePlaybackTimeUpdate}
                    onDurationChange={handlePlaybackDurationChange}
                />
                {/* Background image layer */}
                {bg?.type === "image" && bg.imageUrl && (
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            backgroundImage: `url(${bg.imageUrl})`,
                            backgroundSize:
                                bg.imageFit === "tile" ? "auto" : bg.imageFit,
                            backgroundRepeat:
                                bg.imageFit === "tile" ? "repeat" : "no-repeat",
                            backgroundPosition: "center",
                            opacity: bg.imageOpacity,
                            filter:
                                bg.imageBlur > 0
                                    ? `blur(${bg.imageBlur}px)`
                                    : undefined,
                        }}
                    />
                )}
                {/* Overlay for image background */}
                {bg?.type === "image" &&
                    bg.imageUrl &&
                    bg.imageOverlayOpacity > 0 && (
                        <div
                            className="pointer-events-none absolute inset-0"
                            style={{
                                backgroundColor: bg.imageOverlayColor,
                                opacity: bg.imageOverlayOpacity,
                            }}
                        />
                    )}
                {/* Transparent "click background to edit" zone – sits below elements */}
                <div
                    className="absolute inset-0"
                    style={{ zIndex: 0 }}
                    onClick={() => {
                        if (!isDrawMode && !isEraserMode && onSelectBackground) {
                            onSelectBackground();
                        }
                    }}
                />

                {children}
            </MusicPlaybackContext.Provider>
        </div>
    );
}

export default CanvasDashboardBackground;

type BackgroundMusicPlayerProps = {
    audioRef: React.RefObject<HTMLAudioElement | null>;
    musicId?: string;
    volume: number;
    loop: boolean;
    playing: boolean;
    onStatusChange?: (status: BackgroundMusicPlaybackStatus) => void;
    onTimeUpdate: (currentTime: number) => void;
    onDurationChange: (duration: number) => void;
};

function BackgroundMusicPlayer({
    audioRef,
    musicId,
    volume,
    loop,
    playing,
    onStatusChange,
    onTimeUpdate,
    onDurationChange,
}: BackgroundMusicPlayerProps) {
    const lastStatusRef = useRef<BackgroundMusicPlaybackStatus>("idle");
    const [audioUrl, setAudioUrl] = useState<string | null>(null);

    const reportStatus = useCallback(
        (status: BackgroundMusicPlaybackStatus) => {
            lastStatusRef.current = status;
            onStatusChange?.(status);
        },
        [onStatusChange]
    );

    useEffect(() => {
        onTimeUpdate(0);
        onDurationChange(0);
        if (!musicId) {
            reportStatus("idle");
            return;
        }

        let isActive = true;
        let objectUrl: string | null = null;
        reportStatus("loading");

        void loadBackgroundMusic(musicId)
            .then((audioBlob) => {
                if (!audioBlob) {
                    throw new Error("The saved background music could not be found.");
                }

                objectUrl = URL.createObjectURL(audioBlob);
                if (!isActive) {
                    URL.revokeObjectURL(objectUrl);
                    return;
                }
                setAudioUrl(objectUrl);
            })
            .catch((error: unknown) => {
                if (!isActive) return;
                console.error("Could not load dashboard background music.", error);
                reportStatus("error");
            });

        return () => {
            isActive = false;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [musicId, onDurationChange, onTimeUpdate, reportStatus]);

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio || !audioUrl) return;
        let isActive = true;

        audio.volume = Math.max(0, Math.min(1, volume));
        audio.loop = loop;

        if (!playing) {
            audio.pause();
            if (!["blocked", "error", "ended"].includes(lastStatusRef.current)) {
                reportStatus("paused");
            }
            return () => {
                isActive = false;
            };
        }

        reportStatus("loading");
        void audio.play().then(
            () => {
                if (isActive) reportStatus("playing");
            },
            (error: unknown) => {
                if (!isActive) return;
                if (error instanceof DOMException && error.name === "AbortError") return;
                reportStatus("blocked");
            }
        );

        return () => {
            isActive = false;
        };
    }, [audioRef, audioUrl, loop, playing, reportStatus, volume]);

    return audioUrl ? (
        <audio
            ref={audioRef}
            src={audioUrl}
            preload="auto"
            className="hidden"
            onTimeUpdate={() => onTimeUpdate(audioRef.current?.currentTime ?? 0)}
            onLoadedMetadata={() => {
                const duration = audioRef.current?.duration ?? 0;
                onDurationChange(Number.isFinite(duration) ? duration : 0);
            }}
            onDurationChange={() => {
                const duration = audioRef.current?.duration ?? 0;
                onDurationChange(Number.isFinite(duration) ? duration : 0);
            }}
            onEnded={() => reportStatus("ended")}
            onError={() => reportStatus("error")}
        />
    ) : null;
}

type DashboardMusicCardProps = {
    canvasRef: React.RefObject<HTMLDivElement | null>;
    musicName: string;
    cardStyle: "dark" | "square" | "cd" | "bar";
    coverId?: string;
    cornerRadius?: number;
    backgroundColor?: string;
    fontColor?: string;
    fontFamily?: string;
    boxShadow?: string;
    contentShadow?: string;
    shadowOnContent?: boolean;
    contentScale?: number;
    contentWidth?: number;
    contentHeight?: number;
    disableInternalDrag?: boolean;
    x: number;
    y: number;
    updateBackgroundSettings: (updates: Partial<DashboardBackgroundSettings>) => void;
};

function formatPlaybackTime(time: number) {
    const totalSeconds = Math.floor(Math.max(0, time));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function MusicProgressControl({
    className = "",
    accentClassName = "accent-neutral-300",
    timeClassName = "text-neutral-400",
}: {
    className?: string;
    accentClassName?: string;
    timeClassName?: string;
}) {
    const { currentTime, duration, seek } = useContext(MusicPlaybackContext);
    const total = Number.isFinite(duration) ? Math.max(0, duration) : 0;
    const elapsed = Math.min(Math.max(0, currentTime), total);
    const remaining = Math.max(0, total - elapsed);

    return (
        <div className={`grid min-w-0 max-w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1 sm:gap-2 ${className}`}>
            <span className={`whitespace-nowrap text-[9px] tabular-nums sm:text-[10px] ${timeClassName}`}>
                {formatPlaybackTime(elapsed)}
            </span>
            <input
                type="range"
                min="0"
                max={total || 1}
                step="0.1"
                value={elapsed}
                disabled={total <= 0}
                onPointerDown={(event) => event.stopPropagation()}
                onChange={(event) => seek(Number(event.target.value))}
                aria-label="Seek background music"
                aria-valuetext={`${formatPlaybackTime(elapsed)} elapsed, ${formatPlaybackTime(remaining)} remaining`}
                className={`min-w-0 flex-1 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 ${accentClassName}`}
            />
            <span className={`whitespace-nowrap text-[9px] tabular-nums sm:text-[10px] ${timeClassName}`}>
                -{formatPlaybackTime(remaining)}
            </span>
        </div>
    );
}

export function DashboardMusicCard({
    canvasRef,
    musicName,
    cardStyle,
    coverId,
    cornerRadius,
    backgroundColor,
    fontColor,
    fontFamily,
    boxShadow,
    contentShadow,
    shadowOnContent = false,
    contentScale = 1,
    contentWidth,
    contentHeight,
    disableInternalDrag = false,
    x,
    y,
    updateBackgroundSettings,
}: DashboardMusicCardProps) {
    const { isPlaying, setIsPlaying } = useContext(MusicPlaybackContext);
    const cardRef = useRef<HTMLDivElement | null>(null);
    const dragStartRef = useRef<{
        pointerX: number;
        pointerY: number;
        x: number;
        y: number;
    } | null>(null);
    const [dragPosition, setDragPosition] = useState<{ x: number; y: number } | null>(null);
    const position = dragPosition ?? { x, y };
    const positionRef = useRef(position);
    const [isDragging, setIsDragging] = useState(false);
    const [coverUrl, setCoverUrl] = useState<string | null>(null);
    const [coverUrlId, setCoverUrlId] = useState<string | null>(null);
    const activeCoverUrl = coverUrlId === coverId ? coverUrl : null;

    useEffect(() => {
        if (!coverId) {
            return;
        }

        let isActive = true;
        let objectUrl: string | null = null;
        void loadBackgroundMusicCover(coverId)
            .then((imageBlob) => {
                if (!isActive || !imageBlob) return;
                objectUrl = URL.createObjectURL(imageBlob);
                setCoverUrl(objectUrl);
                setCoverUrlId(coverId);
            })
            .catch((error: unknown) => {
                console.error("Could not load dashboard music cover.", error);
            });

        return () => {
            isActive = false;
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [coverId]);

    const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
        if (disableInternalDrag || event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        positionRef.current = position;
        dragStartRef.current = {
            pointerX: event.clientX,
            pointerY: event.clientY,
            ...position,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setIsDragging(true);
    };

    const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
        if (disableInternalDrag) return;
        const dragStart = dragStartRef.current;
        const canvas = canvasRef.current;
        const card = cardRef.current;
        if (!dragStart || !canvas || !card) return;

        const canvasRect = canvas.getBoundingClientRect();
        const scaleX = canvas.offsetWidth ? canvasRect.width / canvas.offsetWidth : 1;
        const scaleY = canvas.offsetHeight ? canvasRect.height / canvas.offsetHeight : 1;
        const nextPosition = {
            x: Math.max(
                0,
                Math.min(
                    canvas.clientWidth - card.offsetWidth,
                    dragStart.x + (event.clientX - dragStart.pointerX) / scaleX
                )
            ),
            y: Math.max(
                0,
                Math.min(
                    canvas.clientHeight - card.offsetHeight,
                    dragStart.y + (event.clientY - dragStart.pointerY) / scaleY
                )
            ),
        };
        positionRef.current = nextPosition;
        setDragPosition(nextPosition);
        event.stopPropagation();
    };

    const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
        if (disableInternalDrag) return;
        if (!dragStartRef.current) return;
        event.stopPropagation();
        dragStartRef.current = null;
        setIsDragging(false);
        updateBackgroundSettings({
            backgroundMusicCardX: positionRef.current.x,
            backgroundMusicCardY: positionRef.current.y,
        });
        setDragPosition(null);
    };

    const cardClasses: Record<typeof cardStyle, string> = {
        dark: "bg-black text-white",
        square: "rounded-sm bg-neutral-50 text-neutral-900",
        cd: "border-0 rounded-none bg-transparent p-0 text-white",
        bar: "rounded-[2.4rem] bg-neutral-900/95 text-white backdrop-blur",
    };
    const iconClasses: Record<typeof cardStyle, string> = {
        dark: "border-neutral-700 bg-neutral-900 text-white",
        square: "border-neutral-300 bg-neutral-800 text-white",
        cd: "h-12 w-12 rounded-full border border-neutral-300 bg-[radial-gradient(circle,_#171717_0_18%,_#737373_19%_25%,_#111111_26%_44%,_#a3a3a3_45%_48%,_#262626_49%_100%)] text-neutral-300",
        bar: "rounded-md border border-neutral-600 bg-neutral-800 text-white",
    };
    const controlClasses: Record<typeof cardStyle, string> = {
        dark: "border-neutral-700 bg-neutral-900 text-white",
        square: "border-neutral-500 bg-neutral-800 text-white",
        cd: "border-neutral-500 bg-neutral-900/80 text-white",
        bar: "border-neutral-600 bg-neutral-800 text-white",
    };

    return (
        <div
            ref={cardRef}
            className={`${disableInternalDrag ? "relative z-auto" : "absolute z-[60]"} ${!disableInternalDrag && cardStyle !== "cd" && cardStyle !== "bar" ? (cardStyle === "square" ? "px-4 py-3" : "p-3") : ""} ${cardClasses[cardStyle]}`}
            style={{
                left: position.x,
                top: position.y,
                width: disableInternalDrag
                    ? "100%"
                    : cardStyle === "bar"
                        ? "min(30rem, calc(100% - 2rem))"
                        : "min(18rem, calc(100% - 2rem))",
                height: disableInternalDrag ? "100%" : undefined,
                background: backgroundColor ?? (cardStyle === "cd" ? "transparent" : undefined),
                border: "0",
                boxShadow: shadowOnContent ? "none" : boxShadow,
                backdropFilter: cardStyle === "cd" || backgroundColor === "transparent"
                    ? "none"
                    : undefined,
                borderRadius: cornerRadius,
                color: fontColor,
                fontFamily,
            }}
        >
            <div
                style={disableInternalDrag ? {
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: contentWidth,
                    height: contentHeight,
                    boxSizing: "border-box",
                    padding: cardStyle === "dark" ? 12 : cardStyle === "square" ? "12px 16px" : 0,
                    transform: `translate(-50%, -50%) scale(${contentScale})`,
                    transformOrigin: "center",
                    filter: shadowOnContent ? contentShadow : undefined,
                } : undefined}
            >
            {cardStyle === "square" ? (
                <>
                    <div
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className={`cursor-grab touch-none text-center ${isDragging ? "cursor-grabbing" : ""}`}
                        title="Drag to move the music card"
                    >
                        <p className="text-[10px] font-semibold tracking-[0.18em] text-neutral-400" style={{ color: fontColor }}>
                            PLAYING FROM PLAYLIST
                        </p>
                        <p className="mt-1 truncate text-xs text-neutral-500" title={musicName} style={{ color: fontColor }}>
                            Background Music
                        </p>
                    </div>
                    <div
                        className="mx-auto mt-3 flex aspect-square w-full items-center justify-center overflow-hidden rounded-sm border border-neutral-300 bg-neutral-800"
                        style={activeCoverUrl ? {
                            backgroundImage: `url("${activeCoverUrl}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        } : undefined}
                    >
                        {!activeCoverUrl && (
                            <div className="flex h-28 w-28 items-end justify-center gap-1.5 border-b-2 border-red-400/80 pb-3">
                                {[18, 32, 24, 42, 28, 52, 38, 46, 26, 40, 20].map((height, index) => (
                                    <span key={index} className="w-1 rounded-full bg-red-400/90" style={{ height }} />
                                ))}
                            </div>
                        )}
                    </div>
                    <div className="mt-3">
                        <div className="min-w-0">
                            <p className="truncate text-lg text-neutral-900" title={musicName} style={{ color: fontColor, fontFamily }}>
                                {musicName}
                            </p>
                            <p className="truncate text-xs text-neutral-500" style={{ color: fontColor }}>Background Music</p>
                        </div>
                    </div>
                    <div className="mt-3 flex min-w-0 items-center gap-2">
                        <button
                            type="button"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                                event.stopPropagation();
                                setIsPlaying(!isPlaying);
                            }}
                            aria-label={isPlaying ? "Pause background music" : "Play background music"}
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition ${controlClasses[cardStyle]}`}
                        >
                            {isPlaying ? <Pause size={17} /> : <Play size={17} />}
                        </button>
                        <MusicProgressControl
                            className="flex-1"
                            accentClassName="accent-neutral-600"
                            timeClassName="text-neutral-500"
                        />
                    </div>
                </>
            ) : cardStyle === "bar" ? (
                <div
                    className={`flex h-[92px] cursor-grab touch-none items-center gap-4 px-5 ${isDragging ? "cursor-grabbing" : ""}`}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerUp}
                    title="Drag to move the music bar"
                >
                    <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(135deg,#b0b0a5,#6a1c26,#1d1b22)]"
                        style={activeCoverUrl ? {
                            backgroundImage: `url("${activeCoverUrl}")`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        } : undefined}
                    >
                        {!activeCoverUrl && <Disc3 size={30} className="text-white/70" />}
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="truncate text-xl font-semibold leading-tight text-white" title={musicName} style={{ color: fontColor }}>
                            {musicName}
                        </p>
                        <p className="mt-1 truncate text-base leading-tight text-neutral-300" style={{ color: fontColor }}>
                            Background Music
                        </p>
                        <MusicProgressControl
                            className="mt-2"
                            accentClassName="accent-white"
                            timeClassName="text-white/70"
                        />
                    </div>
                    <button
                        type="button"
                        onPointerDown={(event) => event.stopPropagation()}
                        onClick={(event) => {
                            event.stopPropagation();
                            setIsPlaying(!isPlaying);
                        }}
                        aria-label={isPlaying ? "Pause background music" : "Play background music"}
                        className="flex h-14 w-14 shrink-0 items-center justify-center text-white transition hover:scale-105"
                    >
                        {isPlaying ? <Pause size={38} fill="currentColor" /> : <Play size={38} fill="currentColor" />}
                    </button>
                </div>
            ) : cardStyle === "cd" ? (
                <div className="flex flex-col items-center">
                    <div
                        className={`relative flex h-52 w-52 cursor-grab touch-none items-center justify-center rounded-full ${isDragging ? "cursor-grabbing" : ""}`}
                        title="Drag to move the music card"
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                    >
                        <div
                            className={`absolute inset-0 flex items-center justify-center rounded-full border-[10px] border-neutral-950 bg-[repeating-radial-gradient(circle,#171717_0,#171717_5px,#262626_6px,#171717_9px)] ${isPlaying ? "animate-[spin_3s_linear_infinite] motion-reduce:animate-none" : ""}`}
                        >
                            <div
                                className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white/80 bg-[linear-gradient(135deg,#d4d4d4,#52525b)]"
                                style={activeCoverUrl ? {
                                    backgroundImage: `url("${activeCoverUrl}")`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                } : undefined}
                            >
                                {!activeCoverUrl && <Disc3 size={42} className="text-neutral-800" />}
                            </div>
                        </div>
                    </div>
                    <p className="mt-4 max-w-full truncate text-center text-xl font-medium" title={musicName} style={{ color: fontColor }}>
                        {musicName}
                    </p>
                    <p className="mt-1 text-xs text-neutral-400" style={{ color: fontColor }}>Background Music</p>
                    <div className="mt-4 flex w-full min-w-0 flex-col items-center gap-2">
                        <button
                            type="button"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={(event) => {
                                event.stopPropagation();
                                setIsPlaying(!isPlaying);
                            }}
                            aria-label={isPlaying ? "Pause background music" : "Play background music"}
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${controlClasses[cardStyle]}`}
                        >
                            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                        </button>
                        <MusicProgressControl className="w-full" />
                    </div>
                </div>
            ) : (
                <>
                    <div
                        onPointerDown={handlePointerDown}
                        onPointerMove={handlePointerMove}
                        onPointerUp={handlePointerUp}
                        onPointerCancel={handlePointerUp}
                        className={`flex cursor-grab touch-none items-center gap-2 ${isDragging ? "cursor-grabbing" : ""}`}
                        title="Drag to move the music card"
                    >
                        <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden border ${iconClasses[cardStyle]}`}
                            style={activeCoverUrl ? {
                                backgroundImage: `url("${activeCoverUrl}")`,
                                backgroundSize: "cover",
                                backgroundPosition: "center",
                            } : undefined}
                        >
                            {!activeCoverUrl && <Music2 size={17} />}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium" title={musicName} style={{ color: fontColor }}>
                            {musicName}
                        </span>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                        <button
                            type="button"
                            onPointerDown={(event) => event.stopPropagation()}
                            onClick={() => setIsPlaying(!isPlaying)}
                            aria-label={isPlaying ? "Pause background music" : "Play background music"}
                            className={`flex h-8 w-8 shrink-0 items-center justify-center border transition hover:brightness-110 ${controlClasses[cardStyle]}`}
                        >
                            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                        </button>
                        <MusicProgressControl className="flex-1" />
                    </div>
                </>
            )}
            </div>
        </div>
    );
}

