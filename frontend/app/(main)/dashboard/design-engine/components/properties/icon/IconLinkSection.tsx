"use client";

import React, { useState } from "react";
import { Link2, ExternalLink, AlertCircle, CheckCircle2 } from "lucide-react";
import type { IconElement } from "../../../types/icon-types";

type IconLinkSectionProps = {
    element: IconElement;
    updateElement: (updates: Partial<IconElement>) => void;
    isFloating?: boolean;
};

export default function IconLinkSection({
    element,
    updateElement,
    isFloating = false,
}: IconLinkSectionProps) {
    const [testClicked, setTestClicked] = useState(false);

    const isValidUrl = (url: string) => {
        if (!url || !url.trim()) return false;
        try {
            const trimmed = url.trim();
            const toTest =
                trimmed.startsWith("http://") || trimmed.startsWith("https://")
                    ? trimmed
                    : `https://${trimmed}`;
            new URL(toTest);
            return true;
        } catch {
            return false;
        }
    };

    const handleTestRedirect = () => {
        if (!element.linkUrl) return;
        let url = element.linkUrl.trim();
        if (!url.startsWith("http://") && !url.startsWith("https://")) {
            url = `https://${url}`;
        }
        window.open(url, "_blank", "noopener,noreferrer");
        setTestClicked(true);
        setTimeout(() => setTestClicked(false), 2000);
    };

    const isUrlValid = isValidUrl(element.linkUrl);

    return (
        <section className="w-full min-w-0 max-w-full space-y-3">
            <h3 className="text-sm font-medium text-gray-200">Map To (Redirect Link)</h3>
            <div className={`space-y-3 border p-3 ${isFloating ? "border-white/60" : "border-neutral-700"}`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                    <Link2 size={14} className="text-gray-400 shrink-0" />
                    <span className="text-xs font-medium text-gray-300 truncate">Enable redirect link</span>
                </div>

                {/* ON / OFF Toggle */}
                <button
                    type="button"
                    onClick={() =>
                        updateElement({ enableLink: !element.enableLink })
                    }
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border transition-colors duration-200 ease-in-out focus:outline-none ${
                        element.enableLink ? "border-neutral-300 bg-neutral-600" : "border-neutral-500 bg-neutral-800"
                    }`}
                >
                    <span
                        className={`pointer-events-none absolute top-0.5 h-3.5 w-3.5 rounded-full bg-white shadow-sm transition-transform ${
                            element.enableLink ? "translate-x-3.5" : "translate-x-0"
                        }`}
                    />
                </button>
            </div>

            {/* When Map To is ON: Display URL input field & validation */}
            {element.enableLink && (
                <div className="w-full min-w-0 space-y-2 border-t border-neutral-700 pt-2.5">
                    <div className="flex items-center justify-between text-xs">
                        <span className={isFloating ? "text-white" : "text-gray-400"}>Destination URL</span>
                        {element.linkUrl && (
                            <span
                                className={`flex items-center gap-1 text-[10px] shrink-0 ${
                                    isUrlValid
                                        ? "text-emerald-400"
                                        : "text-amber-400"
                                }`}
                            >
                                {isUrlValid ? (
                                    <>
                                        <CheckCircle2 size={11} /> Valid
                                    </>
                                ) : (
                                    <>
                                        <AlertCircle size={11} /> Check Format
                                    </>
                                )}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-1.5 w-full min-w-0">
                        <input
                            type="text"
                            placeholder="https://example.com"
                            value={element.linkUrl || ""}
                            onChange={(e) =>
                                updateElement({ linkUrl: e.target.value })
                            }
                            className="w-full min-w-0 flex-1 border border-neutral-500 bg-neutral-800 px-2 py-1.5 font-mono text-xs text-white placeholder-gray-500 outline-none focus:border-neutral-300"
                        />
                        <button
                            type="button"
                            onClick={handleTestRedirect}
                            disabled={!element.linkUrl}
                            className="flex shrink-0 items-center gap-1 border border-neutral-500 bg-neutral-800 px-2 py-1.5 text-xs text-gray-300 transition hover:border-neutral-300 hover:text-white disabled:opacity-40"
                            title="Test open destination"
                        >
                            <ExternalLink size={12} />
                            <span className="text-[10px]">
                                {testClicked ? "Opened" : "Test"}
                            </span>
                        </button>
                    </div>

                    <p className="break-words text-[10px] leading-relaxed text-gray-500">
                        When enabled, clicking this icon on the canvas opens the destination in a new tab.
                    </p>
                </div>
            )}
            </div>
        </section>
    );
}
