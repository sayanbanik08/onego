import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check, RefreshCw, Server } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default async function BackendError() {
    const { isAuthenticated } = await auth();

    if (!isAuthenticated) {
        redirect("/login");
    }

    return (
        <div className="min-h-screen w-full bg-[#000000]">
        <div className="mx-auto w-full max-w-[1831px] bg-[#000000]">
        <Header />
        <main
            className="relative isolate min-h-[calc(100vh-20px)] overflow-hidden bg-[#000000] text-[#E8E1D6]"
            style={{ fontFamily: "var(--font-comfortaa)" }}
        >
            <div aria-hidden="true" className="pointer-events-none absolute -right-36 -top-44 size-[34rem] rounded-full border border-white/[0.06]" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 size-[24rem] rounded-full border border-white/[0.06]" />
            <div className="relative z-10 mx-auto grid min-h-[calc(100vh-20px)] w-full max-w-[1831px] items-start gap-12 pt-8 pb-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:pb-20">
                <section className="text-center lg:text-left">
                    <p className="mb-6 flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-[#8de7a9] lg:justify-start">
                        <span className="h-px w-8 bg-[#8de7a9]/70" />
                        Connection interrupted
                    </p>

                    <h1 className="mx-auto max-w-3xl text-[clamp(3.2rem,8vw,7.5rem)] font-light leading-[0.96] tracking-[-0.06em] lg:mx-0">
                        Your workspace
                        <br />
                        is taking a
                        <br />
                        <span className="text-[#8de7a9]">pause.</span>
                    </h1>

                    <p className="mx-auto mt-8 max-w-xl text-base leading-7 text-white/55 sm:text-lg sm:leading-8 lg:mx-0">
                        We couldn&apos;t load your dashboard right now. Your sign-in is still active;
                        give the connection a moment, then try again.
                    </p>

                    <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
                        <Link
                            href="/dashboard"
                            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#8de7a9] px-6 text-sm font-semibold text-[#101010] transition-colors hover:bg-[#b0f2c2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8de7a9]"
                        >
                            <RefreshCw size={17} aria-hidden="true" />
                            Retry dashboard
                            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                        <span className="text-xs text-white/35">Your saved work is not affected.</span>
                    </div>
                </section>

                <div className="space-y-7">
                    <aside
                        aria-label="Dashboard connection status"
                        className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-transparent p-5 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-8"
                    >
                    <div className="relative flex items-center justify-between border-b border-white/10 pb-5">
                        <div>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">Connection check</p>
                            <p className="mt-2 text-sm font-medium">Dashboard request</p>
                        </div>
                        <span className="rounded-full border border-amber-200/20 bg-amber-200/[0.08] px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-amber-100/80">
                            Needs attention
                        </span>
                    </div>

                    <div className="relative mt-7 space-y-3">
                        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#8de7a9]/10 text-[#8de7a9]">
                                <Check size={19} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-medium">Account session</p>
                                <p className="mt-1 text-xs text-white/40">Verified and active</p>
                            </div>
                            <span className="ml-auto text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8de7a9]">Ready</span>
                        </div>

                        <div aria-hidden="true" className="ml-9 h-7 border-l border-dashed border-white/20" />

                        <div className="flex items-center gap-4 rounded-2xl border border-amber-200/15 bg-amber-100/[0.035] p-4">
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-amber-200/10 text-amber-100/80">
                                <Server size={19} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <p className="text-sm font-medium">Dashboard data</p>
                                <p className="mt-1 text-xs text-white/40">Could not be loaded</p>
                            </div>
                            <span className="ml-auto size-2 rounded-full bg-amber-200/80" />
                        </div>
                    </div>

                        <p className="relative mt-6 border-t border-white/10 pt-5 text-xs leading-6 text-white/40">
                            Please wait a moment and try again. Your account is still safe.
                        </p>
                    </aside>

                    <section className="border-t border-white/10 pt-5">
                        <div>
                            <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-white/55">
                                A few things to try
                            </h2>
                            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/40">
                                <li>
                                    <span className="mr-2 font-mono text-[#8de7a9]">01</span>
                                    Check that your internet connection is working.
                                </li>
                                <li>
                                    <span className="mr-2 font-mono text-[#8de7a9]">02</span>
                                    Wait a moment, then try loading your dashboard again.
                                </li>
                                <li>
                                    <span className="mr-2 font-mono text-[#8de7a9]">03</span>
                                    If it still doesn&apos;t load, please try again a little later.
                                </li>
                            </ul>
                        </div>
                    </section>
                </div>
            </div>
        </main>
        <Footer />
        </div>
        </div>
    );
}
