"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type {
    CardElement,
    SocialHandleItem,
    SocialPlatformKey,
} from "../../../types/card";

export const SOCIAL_PLATFORMS: {
    value: SocialPlatformKey;
    label: string;
}[] = [
    { value: "instagram", label: "Instagram" },
    { value: "twitter", label: "Twitter / X" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "github", label: "GitHub" },
    { value: "youtube", label: "YouTube" },
    { value: "twitch", label: "Twitch" },
    { value: "discord", label: "Discord" },
    { value: "reddit", label: "Reddit" },
    { value: "whatsapp", label: "WhatsApp" },
    { value: "snapchat", label: "Snapchat" },
    { value: "threads", label: "Threads" },
    { value: "vimeo", label: "Vimeo" },
    { value: "dribbble", label: "Dribbble" },
    { value: "behance", label: "Behance" },
    { value: "soundcloud", label: "SoundCloud" },
    { value: "vk", label: "VK" },
];

export function CardSocialMarqueeSection({
    element: el,
    updateElement,
    isFloating = false,
}: {
    element: CardElement;
    updateElement: (updates: Partial<CardElement>) => void;
    isFloating?: boolean;
}) {
    const [newPlatform, setNewPlatform] =
        useState<SocialPlatformKey>("instagram");
    const [newLabel, setNewLabel] = useState("");
    const [newUrl, setNewUrl] = useState("");

    const addSocialHandle = () => {
        const handle: SocialHandleItem = {
            id: crypto.randomUUID(),
            platform: newPlatform,
            label: newLabel || newPlatform,
            url: newUrl,
        };
        updateElement({
            socialHandles: [...(el.socialHandles ?? []), handle],
        });
        setNewLabel("");
        setNewUrl("");
    };

    const removeSocialHandle = (id: string) => {
        updateElement({
            socialHandles: (el.socialHandles ?? []).filter((h) => h.id !== id),
        });
    };

    const updateSocialHandle = (
        id: string,
        field: keyof SocialHandleItem,
        value: string
    ) => {
        updateElement({
            socialHandles: (el.socialHandles ?? []).map((h) =>
                h.id === id ? { ...h, [field]: value } : h
            ),
        });
    };

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Social Marquee Settings</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>

            {/* Marquee Speed */}
            <div className="space-y-1">
                <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                    Scroll Speed
                </div>
                <div className={`flex items-center justify-between gap-3 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <span className={`text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                        Adjust the time for each marquee loop
                    </span>
                    <div className="w-1/2 min-w-0 space-y-1">
                        <div className="flex justify-end text-xs">
                            <span className={`font-mono ${isFloating ? "text-white" : "text-gray-400"}`}>
                                {el.socialMarqueeSpeed ?? 20}s
                            </span>
                        </div>
                        <input
                            type="range"
                            min={5}
                            max={60}
                            step={5}
                            value={el.socialMarqueeSpeed ?? 20}
                            onChange={(e) =>
                                updateElement({
                                    socialMarqueeSpeed: Number(e.target.value),
                                })
                            }
                            className="w-full cursor-pointer accent-neutral-400"
                        />
                        <div className={`flex justify-between text-[10px] ${isFloating ? "text-white" : "text-gray-500"}`}>
                            <span>Fast (5s)</span>
                            <span>Slow (60s)</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Existing handles */}
            <div className="space-y-1">
                <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                    Active Handles ({(el.socialHandles ?? []).length})
                </div>
                {(el.socialHandles ?? []).length > 0 && (
                    <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                        {(el.socialHandles ?? []).map((handle) => (
                        <div
                            key={handle.id}
                            className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}
                        >
                            <div className="flex items-center gap-2">
                                <select
                                    value={handle.platform}
                                    onChange={(e) =>
                                        updateSocialHandle(
                                            handle.id,
                                            "platform",
                                            e.target.value
                                        )
                                    }
                                    className="min-w-0 flex-1 border border-neutral-500 bg-neutral-800 px-2 py-1 text-xs text-white outline-none focus:border-neutral-300"
                                >
                                    {SOCIAL_PLATFORMS.map((p) => (
                                        <option key={p.value} value={p.value}>
                                            {p.label}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    onClick={() => removeSocialHandle(handle.id)}
                                    className="flex h-7 w-7 shrink-0 items-center justify-center border border-red-900 bg-red-950/40 text-red-400 transition hover:bg-red-900/60 hover:text-white"
                                    title="Delete handle"
                                >
                                    <Trash2 size={13} />
                                </button>
                            </div>
                            <input
                                type="text"
                                placeholder="Label (e.g. @yourname)"
                                value={handle.label}
                                onChange={(e) =>
                                    updateSocialHandle(
                                        handle.id,
                                        "label",
                                        e.target.value
                                    )
                                }
                                className="w-full border border-neutral-500 bg-neutral-800 px-2 py-1 text-xs text-white outline-none focus:border-neutral-300"
                            />
                            <input
                                type="text"
                                placeholder="URL (Map to)"
                                value={handle.url}
                                onChange={(e) =>
                                    updateSocialHandle(
                                        handle.id,
                                        "url",
                                        e.target.value
                                    )
                                }
                                className="w-full border border-neutral-500 bg-neutral-800 px-2 py-1 text-xs text-white outline-none focus:border-neutral-300"
                            />
                        </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add new handle */}
            <div className="space-y-1">
                <div className={`text-xs ${isFloating ? "text-white" : "text-gray-400"}`}>
                    Add New Handle
                </div>
                <div className={`space-y-2 border p-2.5 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
                    <select
                        value={newPlatform}
                        onChange={(e) =>
                            setNewPlatform(e.target.value as SocialPlatformKey)
                        }
                        className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                    >
                        {SOCIAL_PLATFORMS.map((p) => (
                            <option key={p.value} value={p.value}>
                                {p.label}
                            </option>
                        ))}
                    </select>
                    <input
                        type="text"
                        placeholder="Label (e.g. @sayan)"
                        value={newLabel}
                        onChange={(e) => setNewLabel(e.target.value)}
                        className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                    />
                    <input
                        type="text"
                        placeholder="URL (https://...)"
                        value={newUrl}
                        onChange={(e) => setNewUrl(e.target.value)}
                        className="w-full border border-neutral-500 bg-neutral-800 px-2.5 py-1.5 text-xs text-white outline-none focus:border-neutral-300"
                    />
                    <button
                        type="button"
                        onClick={addSocialHandle}
                        className="flex w-full items-center justify-center gap-1.5 border border-neutral-500 bg-neutral-800 py-1.5 text-xs font-medium text-white transition hover:border-neutral-300 hover:bg-neutral-700"
                    >
                        <Plus size={14} />
                        Add Handle
                    </button>
                </div>
        </div>
            </div>
        </section>
    );
}
