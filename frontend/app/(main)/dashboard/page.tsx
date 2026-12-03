import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import accDetailsGetter from "@/lib/clerkUser";;
import DashboardHeader from "@/components/DashboardHeader";
import Footer from "@/components/Footer";
import { backendBaseUrl } from "@/lib/backendUrl";

export default async function Dashboard() {
    const { isAuthenticated, getToken } = await auth();

    // agar mera user logged in nhi hain tab login page pr bhej dena.
    if (!isAuthenticated) {
        redirect("/login");
    }

    // Clerk se account details get karo
    const accDetails = await accDetailsGetter();

    if (!accDetails) {
        redirect("/login");
    }

    // Clerk authentication token lo
    const token = await getToken();

    if (!token) {
        redirect("/login");
    }

    // Account details Java backend ko bhejo
    let response: Response;
    try {
        response = await fetch(
            `${backendBaseUrl}/api/account`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    // Clerk session token
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(accDetails)
            }
        );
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
                <div className="min-h-screen px-4 pt-1 pb-4">
                    <DashboardHeader accountResult={accountResult} />
                </div>
                <Footer />
            </div>
        </div>
    );
}

// // app/(main)/dashboard/page.tsx ← Dashboard(Dashboard page ka sara code)