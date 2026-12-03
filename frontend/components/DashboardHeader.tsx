import { UserButton } from "@clerk/nextjs";
import type { ComponentProps } from "react";
import SearchBox from "@/components/SearchBox";
import SettingsMenu from "@/components/SettingsMenu";

type DashboardHeaderProps = {
    accountResult: ComponentProps<typeof SettingsMenu>["accountResult"];
};

export default function DashboardHeader({
    accountResult,
}: DashboardHeaderProps) {
    return (
        <div className="flex w-full justify-center">
            <div className="flex w-fit max-w-full min-w-0 items-center gap-2">
                <SearchBox profilePhoto={accountResult.photo} />

                <div className="flex shrink-0 items-center gap-2">
                    <SettingsMenu accountResult={accountResult} />
                    <UserButton />
                </div>
            </div>
        </div>
    );
}
