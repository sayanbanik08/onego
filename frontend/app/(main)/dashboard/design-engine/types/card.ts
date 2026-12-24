export type CardStyle =
    | "neon-glow"
    | "corner-fold"
    | "neumorphic"
    | "social-marquee";

export type CardShadow = ButtonShadowPreset;

export type SocialPlatformKey =
    | "vimeo"
    | "threads"
    | "instagram"
    | "whatsapp"
    | "linkedin"
    | "soundcloud"
    | "twitch"
    | "discord"
    | "twitter"
    | "vk"
    | "snapchat"
    | "dribbble"
    | "behance"
    | "reddit"
    | "youtube"
    | "github";

export type SocialHandleItem = {
    id: string;
    platform: SocialPlatformKey;
    label: string;
    url: string;
    customColor?: string;
};
import type { EraserPath } from "./common";
import type { ButtonShadowPreset } from "./button";

export type CardElement = {
    id: string;
    type: "card";
    serialNumber: number;
    x: number;
    y: number;

    // Design Preset
    design: CardStyle;

    // Dimensions & Container
    cardWidth: number;
    cardWidthUnit?: "px" | "%";
    cardMinHeight: number;
    cardMinHeightUnit?: "px" | "%";
    cardBg: string;
    cardBorderWidth: number;
    cardBorderColor: string;
    cardBorderStyle?: "solid" | "dashed" | "dotted" | "none";
    borderRadius: number;
    shadow: CardShadow;
    shadowColor: string;
    shadowBlur: number;
    shadowOffsetX: number;
    shadowOffsetY: number;
    shadowSpread: number;
    accentColor: string;

    // Section 1: Heading
    heading: string;
    headingColor: string;
    headingFontSize: number;
    headingFontWeight: number;

    // Section 2: Body Text
    bodyText: string;
    bodyColor: string;
    bodyFontSize: number;

    // Section 3: Button (Optional / Toggleable)
    showButton: boolean;
    buttonText: string;
    buttonBgColor: string;
    buttonTextColor: string;
    buttonBorderRadius: number;
    buttonFontSize: number;
    buttonPaddingX: number;
    buttonPaddingY: number;
    buttonLink: string; // "map to" redirection field

    // Special: Social Marquee Handles
    socialHandles: SocialHandleItem[];
    socialMarqueeSpeed: number; // in seconds

    // Transform & Element Props
    size: number;
    rotation: number;
    opacity?: number;
    eraserPaths?: EraserPath[];
};
