"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import { useFitHeading } from "@/components/useFitHeading";

export default function CustomTemplatePage() {
    const router = useRouter();
    const headingRef = useFitHeading();

    return (
        <>
            <main
                className="@container relative isolate mx-auto w-full max-w-[1831px] overflow-hidden bg-[#000000] pb-[1cm] pt-1 text-[#E8E1D6]"
                style={{ fontFamily: "var(--font-comfortaa)" }}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 -top-32 -z-10 size-[28rem] rounded-full border border-white/[0.04]"
                />

                <h1 className="mt-[clamp(0.75rem,1.5cqi,1.5rem)] w-full overflow-hidden whitespace-nowrap text-center font-light leading-[1.05] tracking-normal text-[#E8E1D6]">
                    <span ref={headingRef} className="inline-block whitespace-nowrap">
                        Custom Template
                    </span>
                </h1>

                <div className="w-full">
                    <section className="mt-[clamp(1rem,2.2cqi,2.25rem)] flex w-full flex-col gap-[clamp(1rem,2.5cqi,2rem)] sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0 flex-1">
                            <h2 className="mt-[clamp(0.4rem,0.9cqi,0.95rem)] text-[clamp(1rem,1.75cqi,2rem)] font-light tracking-wide text-[#E8E1D6]">
                                Create your first custom template
                            </h2>
                            <p className="mt-[clamp(0.35rem,0.7cqi,0.75rem)] text-[clamp(0.75rem,1cqi,1.1rem)] leading-[1.6] text-white/45">
                                Start with a blank canvas and build a look that feels
                                unmistakably yours.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => router.push("/dashboard/design-engine")}
                            className="group flex w-full shrink-0 items-center gap-[clamp(0.75rem,1.2cqi,1.5rem)] border border-white/20 bg-white/[0.03] p-[clamp(0.75rem,1.4cqi,1.5rem)] text-left transition-colors hover:border-white/45 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8E1D6] sm:w-auto sm:min-w-[clamp(14rem,22cqi,24rem)]"
                        >
                            <span className="grid size-[clamp(2.25rem,3cqi,3.5rem)] shrink-0 place-items-center border border-white/20 text-[#E8E1D6] transition-colors group-hover:bg-[#E8E1D6] group-hover:text-black">
                                <Plus className="size-[clamp(1rem,1.35cqi,1.5rem)]" strokeWidth={1.5} />
                            </span>
                            <span className="flex-1">
                                <span className="block text-[clamp(0.8rem,1cqi,1.125rem)] font-medium text-[#E8E1D6]">
                                    Open one IDE
                                </span>
                                <span className="mt-1 block text-[clamp(0.65rem,0.82cqi,0.95rem)] text-white/40">
                                    Start creating...
                                </span>
                            </span>
                            <ArrowUpRight
                                className="size-[clamp(1rem,1.25cqi,1.4rem)] shrink-0 text-white/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8E1D6]"
                            />
                        </button>
                    </section>
                    <section className="mt-[clamp(1.5rem,4cqi,4rem)] w-full">
                        <div className="@container relative w-full">
                            <div
                                aria-hidden="true"
                                className="flex min-h-[clamp(28rem,60cqi,64rem)] w-full flex-col justify-between bg-white/[0.025] px-0 py-[clamp(1.25rem,3.5cqi,3.75rem)] shadow-[0_24px_80px_rgba(0,0,0,0.28)]"
                            >
                                <div className="flex items-center justify-between border-b border-white/10 pb-[clamp(0.75rem,2cqi,2rem)]">
                                    <div className="flex items-center gap-[clamp(0.5rem,1.4cqi,1.25rem)]">
                                        <span className="grid size-[clamp(1.75rem,3.2cqi,3.5rem)] place-items-center border border-white/15 text-[#E8E1D6]/70">
                                            <Plus className="size-[clamp(0.875rem,1.6cqi,1.65rem)]" strokeWidth={1.5} />
                                        </span>
                                        <span className="text-[clamp(0.75rem,1.25cqi,1.35rem)] tracking-wide text-white/65">
                                            one IDE
                                        </span>
                                    </div>
                                    <span className="text-[clamp(0.55rem,0.95cqi,0.95rem)] uppercase tracking-[0.2em] text-white/35">
                                        Saved locally
                                    </span>
                                </div>

                                <div className="mt-[clamp(1.25rem,3.2cqi,3.5rem)] grid grid-cols-[auto_1fr] items-center gap-[clamp(0.875rem,2.4cqi,2.5rem)]">
                                    <div className="ide-skeleton-glow size-[clamp(2.75rem,7cqi,7.25rem)] rounded-full border border-white/15 bg-white/[0.04]" />
                                    <div className="min-w-0">
                                        <div
                                            className="ide-skeleton-glow h-[clamp(0.45rem,0.85cqi,0.9rem)] w-[30%] bg-white/30"
                                            style={{ "--shimmer-delay": "0.1s" } as CSSProperties}
                                        />
                                        <div
                                            className="ide-skeleton-glow mt-[clamp(0.55rem,1.2cqi,1.25rem)] h-[clamp(0.45rem,0.85cqi,0.9rem)] w-[55%] bg-white/10"
                                            style={{ "--shimmer-delay": "0.16s" } as CSSProperties}
                                        />
                                        <div
                                            className="ide-skeleton-glow mt-[clamp(0.45rem,0.95cqi,1rem)] h-[clamp(0.45rem,0.85cqi,0.9rem)] w-[38%] bg-white/[0.07]"
                                            style={{ "--shimmer-delay": "0.22s" } as CSSProperties}
                                        />
                                    </div>
                                </div>

                                <div className="mt-[clamp(1.5rem,3.5cqi,3.75rem)] flex flex-1 flex-col border-t border-white/10 pt-[clamp(1rem,2.4cqi,2.5rem)]">
                                    <div
                                        className="ide-skeleton-glow h-[clamp(0.45rem,0.85cqi,0.9rem)] w-[18%] bg-white/25"
                                        style={{ "--shimmer-delay": "0.08s" } as CSSProperties}
                                    />
                                    <div className="mt-[clamp(0.75rem,2cqi,2rem)] grid flex-1 grid-cols-2 gap-[clamp(0.625rem,1.75cqi,1.75rem)]">
                                        <div
                                            className="ide-skeleton-glow min-h-[clamp(9rem,28cqi,34rem)] border border-white/10 bg-gradient-to-br from-white/[0.08] to-transparent"
                                            style={{ "--shimmer-delay": "0.15s" } as CSSProperties}
                                        />
                                        <div
                                            className="ide-skeleton-glow min-h-[clamp(9rem,28cqi,34rem)] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent"
                                            style={{ "--shimmer-delay": "0.4s" } as CSSProperties}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
