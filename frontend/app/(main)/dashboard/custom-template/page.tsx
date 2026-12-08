"use client";

import { useEffect } from "react";
import Footer from "@/components/Footer";
import { useFitHeading } from "@/components/useFitHeading";
import NoDataCreated from "../noDataCreated";

export default function CustomTemplatePage() {
    const headingRef = useFitHeading();

    useEffect(() => {
        document.documentElement.classList.add("custom-template-scrollbar-hidden");

        return () => {
            document.documentElement.classList.remove("custom-template-scrollbar-hidden");
        };
    }, []);

    return (
        <>
            <main
                className="@container relative isolate mx-auto w-full max-w-[1831px] overflow-hidden bg-[#000000] pt-1 text-[#E8E1D6]"
                style={{ fontFamily: "var(--font-comfortaa)" }}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 -top-32 -z-10 size-[28rem] rounded-full border border-white/[0.04]"
                />

                <h1 className="mt-[clamp(0.75rem,1.5cqi,1.5rem)] w-full overflow-hidden whitespace-nowrap text-center font-light leading-[1.05] tracking-normal text-[#E8E1D6]">
                    <span ref={headingRef} className="inline-block whitespace-nowrap">
                        Custom Templates
                    </span>
                </h1>

                <div className="w-full">
                    <div className="my-[2cm]">
                        <NoDataCreated heading="Custom Templates" 
                                       subHeading="Your collection is empty. Let's build your first custom template." 
                                       buttonTitle="Open oneIDE" 
                                       buttonSubtitle="Start creating..." 
                                       buttonHref="/dashboard/design-engine" 
                            />
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
