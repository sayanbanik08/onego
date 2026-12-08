"use client";

import Footer from "@/components/Footer";
import NoDataCreated from "./noDataCreated";
import { useEffect } from "react";


export default function Dashboard() {
    useEffect(() => {
        document.documentElement.classList.add("custom-template-scrollbar-hidden");

        return () => {
            document.documentElement.classList.remove("custom-template-scrollbar-hidden");
        };
    }, []);
    return (
        <>
            <div className="w-full">
                <div className="w-full">
                    <div className="my-[2cm]">
                        <NoDataCreated
                            heading="Your Dashboard"
                            subHeading="Your dashboard is empty. Let's build your first dashboard."
                            buttonTitle="Open Custom Template"
                            buttonSubtitle="Start creating..."
                            buttonHref="/dashboard/custom-template"
                        />
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}



