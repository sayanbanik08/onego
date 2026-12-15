"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

type DashboardHeaderVisibilityProps = {
    children: ReactNode;
};

export default function DashboardHeaderVisibility({
    children,
}: DashboardHeaderVisibilityProps) {
    const pathname = usePathname();

    if (
        pathname === "/dashboard/design-engine" ||
        pathname.startsWith("/dashboard/design-engine/")
    ) {
        return null;
    }

    return children;
}
