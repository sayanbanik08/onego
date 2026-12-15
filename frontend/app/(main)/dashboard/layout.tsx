import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import accDetailsGetter from "@/lib/clerkUser";
import DashboardHeader from "@/components/DashboardHeader";
import DashboardHeaderVisibility from "@/components/DashboardHeaderVisibility";
import { backendBaseUrl } from "@/lib/backendUrl";

type DashboardLayoutProps = {
    children: ReactNode;
};

export default async function DashboardLayout({
    children,
}: DashboardLayoutProps) {
    const { isAuthenticated, getToken } = await auth();

    if (!isAuthenticated) {
        redirect("/login");
    }

    const accDetails = await accDetailsGetter();

    if (!accDetails) {
        redirect("/login");
    }

    const token = await getToken();

    if (!token) {
        redirect("/login");
    }

    let response: Response;
    try {
        response = await fetch(`${backendBaseUrl}/api/account`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`,
            },
            body: JSON.stringify(accDetails),
        });
    } catch (error) {
        console.error("Could not reach the account backend:", error);
        redirect("/backend-error");
    }

    if (!response.ok) {
        console.error(
            `Account API returned ${response.status} ${response.statusText}`
        );
        redirect("/backend-error");
    }

    let accountResult;
    try {
        accountResult = await response.json();
    } catch (error) {
        console.error("Account API returned an invalid response:", error);
        redirect("/backend-error");
    }

    return (
        <div className="min-h-screen bg-[#000000] font-[family-name:var(--font-comfortaa)]">
            <div className="mx-auto w-full max-w-[1831px]">
                <DashboardHeaderVisibility>
                    <div className="px-4 pt-1 pb-2">
                        <DashboardHeader accountResult={accountResult} />
                    </div>
                </DashboardHeaderVisibility>
                {children}
            </div>
        </div>
    );
}
