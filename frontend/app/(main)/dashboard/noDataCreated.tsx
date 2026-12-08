"use client";

import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

type NoDataCreatedProps = {
    heading?: string;
    subHeading?: string;
    buttonTitle?: string;
    buttonSubtitle?: string;
    buttonHref?: string;
};

export default function NoDataCreated({
    heading = "Heading",
    subHeading = "Sub Heading",
    buttonTitle = "Random",
    buttonSubtitle = "Random",
    buttonHref = "example.com",
}: NoDataCreatedProps) {
    const router = useRouter();

    return (
        <main className="flex flex-col items-center gap-6 bg-[#000000] px-4 text-center">
            <Image
                src="/noDataCover.png"
                alt="No data available"
                width={1398}
                height={1125}
                className="h-auto w-full max-w-3xl"
            />
            <div>
                <h2 className="text-2xl font-semibold text-white">{heading}</h2>
                <p className="mt-2 text-base text-white/60">{subHeading}</p>
            </div>
            <section className="flex w-full justify-center">
                <button
                    type="button"
                    onClick={() => router.push(buttonHref)}
                    className="group flex w-fit max-w-full shrink-0 items-center gap-[clamp(0.75rem,1.2cqi,1.5rem)] border border-white/20 bg-white/[0.03] p-[clamp(0.75rem,1.4cqi,1.5rem)] text-left transition-colors hover:border-white/45 hover:bg-white/[0.07] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8E1D6] sm:min-w-[clamp(14rem,22cqi,24rem)]"
                >
                    <span className="grid size-[clamp(2.25rem,3cqi,3.5rem)] shrink-0 place-items-center border border-white/20 text-[#E8E1D6] transition-colors group-hover:bg-[#E8E1D6] group-hover:text-black">
                        <Plus className="size-[clamp(1rem,1.35cqi,1.5rem)]" strokeWidth={1.5} />
                    </span>
                    <span className="flex-1">
                        <span className="block text-[clamp(0.8rem,1cqi,1.125rem)] font-medium text-[#E8E1D6]">
                            {buttonTitle}
                        </span>
                        <span className="mt-1 block text-[clamp(0.65rem,0.82cqi,0.95rem)] text-white/40">
                            {buttonSubtitle}
                        </span>
                    </span>
                    <ArrowUpRight
                        className="size-[clamp(1rem,1.25cqi,1.4rem)] shrink-0 text-white/45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#E8E1D6]"
                    />
                </button>
            </section>
        </main>
    );
}