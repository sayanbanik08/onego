import type { CardElement } from "./card";
import type { TimelineElement } from "./timeline";
import type { ButtonElement, ButtonShadowPreset } from "./button";
import type { IconElement } from "./icon-types";
import type { ImageElement } from "./image";
import type { FormElement } from "./form";
import type { GridElement } from "./grid";
import type { ProgressElement } from "./progress";
import type { NavigationElement } from "./navigation";
import type { EraserPath } from "./common";
export type { EraserPath, ButtonElement, IconElement, ImageElement, FormElement, GridElement, ProgressElement, NavigationElement };

export type TextElement = {
    id: string;
    type: "text";
    serialNumber: number;
    x: number;
    y: number;
    text: string;
    color: string;
    backgroundColor?: string;
    fontFamily: string;
    fontStyle: "normal" | "italic" | "underline" | "italic-underline";
    underline?: boolean;
    size?: number;
    width?: number;
    height?: number;
    widthUnit?: "px" | "%";
    heightUnit?: "px" | "%";
    strokeWidth?: number;
    rotation: number;
    opacity?: number;
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
    eraserPaths?: EraserPath[];
};

export type DrawShapeCategory =
    | "lines"
    | "basic"
    | "polygons"
    | "stars"
    | "arrows"
    | "callouts"
    | "symbols";

export type DrawShapeType = string;

export type DrawElement = {
    id: string;
    type: "draw";
    serialNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
    widthUnit?: "px" | "%";
    heightUnit?: "px" | "%";
    pathWidth?: number;
    pathHeight?: number;
    pathData: string;
    strokeWidth: number;
    opacity: number;
    color: string;
    rotation: number;
    size?: number;
    eraserPaths?: EraserPath[];
    fillColor?: string;
    fillLayers?: string[];
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
    shapeType?: DrawShapeType;
    shapeClosed?: boolean;
};

export type TablePreset =
    | "minimal"
    | "dark"
    | "ocean"
    | "emerald"
    | "sunset"
    | "classic";

export type TableElement = {
    id: string;
    type: "table";
    serialNumber: number;
    x: number;
    y: number;
    rows: number;
    cols: number;
    headers: string[];
    data: string[][];
    hasHeader: boolean;
    preset?: TablePreset;

    // Header Styles
    headerBg: string;
    headerColor: string;
    headerFontWeight: number;
    headerAlign: "left" | "center" | "right";

    // Body Styles
    rowBg: string;
    altRowBg: string;
    cellColor: string;
    cellAlign: "left" | "center" | "right";
    fontSize: number;

    // Borders & Container
    borderColor: string;
    borderWidth: number;
    borderStyle: "solid" | "dashed" | "dotted" | "none";
    cellPadding: number;
    borderRadius: number;
    shadow: "none" | "sm" | "md" | "lg";

    // Transform
    size: number;
    rotation: number;
    opacity?: number;
    eraserPaths?: EraserPath[];
};

export type ClockDesign =
    | "digital-minimal"
    | "analog-classic"
    | "digital-neon"
    | "analog-swiss"
    | "flip-card"
    | "smartwatch";

export type ClockTimeMode = "live" | "custom" | "static";

export type ClockDateMode = "live" | "custom";

export type ClockElement = {
    id: string;
    type: "clock";
    serialNumber: number;
    x: number;
    y: number;

    design: ClockDesign;
    timeMode: ClockTimeMode;

    // Custom / starting time values
    customHour: number; // 0-23
    customMinute: number; // 0-59
    customSecond: number; // 0-59
    startEpochMs: number; // reference point for custom running time

    is24Hour: boolean;
    showSeconds: boolean;

    // Date
    showDate: boolean;
    dateMode: "live" | "custom";
    customDateStr: string;

    // Visual styles
    bgColor: string;
    textColor: string;
    accentColor: string;
    borderColor: string;
    borderWidth: number;
    borderRadius: number;
    shadow: "none" | "sm" | "md" | "lg";

    // Transform
    size: number;
    rotation: number;
    opacity?: number;
    eraserPaths?: EraserPath[];
};

export type MusicCardElement = {
    id: string;
    type: "music-card";
    serialNumber: number;
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
    size: number;
    opacity?: number;
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
    eraserPaths?: EraserPath[];
};

export type CanvasElement =
    | TextElement
    | DrawElement
    | TableElement
    | ClockElement
    | TimelineElement
    | CardElement
    | ButtonElement
    | IconElement
    | ImageElement
    | FormElement
    | GridElement
    | ProgressElement
    | NavigationElement
    | MusicCardElement;

export type PencilSettings = {
    strokeWidth: number;
    opacity: number;
    color: string;
    fillColor?: string;
    widthScale?: number;
    heightScale?: number;
    shadow?: ButtonShadowPreset;
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    shadowSpread?: number;
    rotation?: number;
    size?: number;
};

export type EraserSettings = {
    size: number;
    opacity: number;
    restorePath?: boolean;
};

export type BackgroundType = "solid" | "gradient" | "image";
export type BackgroundMusicPlaybackStatus =
    | "idle"
    | "loading"
    | "playing"
    | "paused"
    | "blocked"
    | "error"
    | "ended";

export type DashboardBackgroundSettings = {
    type: BackgroundType;
    color: string;
    gradientType: "linear" | "radial";
    gradientAngle: number;
    gradientColor1: string;
    gradientColor2: string;
    imageUrl: string;
    imageFit: "cover" | "contain" | "tile";
    imageOpacity: number;
    imageBlur: number;
    imageOverlayColor: string;
    imageOverlayOpacity: number;
    showGridDots: boolean;
    gridDotsColor: string;
    gridDotsSize: number;
    backgroundMusicId?: string;
    backgroundMusicName?: string;
    backgroundMusicVolume?: number;
    backgroundMusicLoop?: boolean;
    backgroundMusicPlaying?: boolean;
    backgroundMusicCardVisible?: boolean;
    backgroundMusicCardStyle?: "dark" | "square" | "cd" | "bar";
    backgroundMusicCardWidth?: number;
    backgroundMusicCardHeight?: number;
    backgroundMusicCardCornerRadius?: number;
    backgroundMusicCardBackgroundVisible?: boolean;
    backgroundMusicCardBackgroundColor?: string;
    backgroundMusicCardFontColor?: string;
    backgroundMusicCardFontFamily?: string;
    backgroundMusicCardSize?: number;
    backgroundMusicCardRotation?: number;
    backgroundMusicCardOpacity?: number;
    backgroundMusicCardShadow?: ButtonShadowPreset;
    backgroundMusicCardShadowColor?: string;
    backgroundMusicCardShadowBlur?: number;
    backgroundMusicCardShadowOffsetX?: number;
    backgroundMusicCardShadowOffsetY?: number;
    backgroundMusicCardShadowSpread?: number;
    backgroundMusicCoverId?: string;
    backgroundMusicCoverName?: string;
    backgroundMusicCardX?: number;
    backgroundMusicCardY?: number;
    backgroundMusicCardEraserPaths?: EraserPath[];
    backgroundMusicCardZIndex?: number;
};
