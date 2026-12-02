import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import accDetailsGetter from "@/lib/clerkUser";;
import SettingsMenu from "@/components/SettingsMenu";
import SearchBox from "@/components/SearchBox";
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
        <div className="min-h-screen p-4">

            {/* Top Bar */}
            <div className="relative flex items-center justify-between">

                {/* Search - Top Middle */}
                <div className="absolute left-1/2 -translate-x-1/2">
                    <SearchBox profilePhoto={accountResult.photo} />
                </div>

                {/* Right Side */}
                <div className="ml-auto flex items-center gap-2">
                    <SettingsMenu accountResult={accountResult} />
                    <UserButton />
                </div>

            </div>

        </div>
    );
}

// // app/(main)/dashboard/page.tsx ← Dashboard(Dashboard page ka sara code)