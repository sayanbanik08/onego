"use client";

import { useState } from "react";
import {
    X,
    ChevronDown,
    ChevronUp,
    Trash2,
    Pencil
} from "lucide-react";
import Image from "next/image";
import ProfileVisibilityToggle from "@/components/ProfileVisibilityToggle";
import { useClerk } from "@clerk/nextjs";
import { useRouter } from "next/navigation";

type AccountResult = {
    search_by_id: number;
    email_id: string;
    full_name: string;
    photo: string | null;
};

type SettingsMenuProps = {
    accountResult: AccountResult;
};

export default function SettingsMenu({ accountResult }: SettingsMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isAccountOpen, setIsAccountOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isDashboardOpen, setIsDashboardOpen] = useState(false);
    const { signOut } = useClerk();
    const router = useRouter();

    return (
        <>
            {/* Settings Icon */}
            <button
                type="button"
                aria-label="Dashboard Settings"
                onClick={() => setIsOpen(true)}
                className="-ml-px -mr-0.5 rounded-full p-0 transition"
            >
                <Image
                    src="/SettingIco.avif"
                    alt=""
                    width={40}
                    height={40}
                    preload
                    unoptimized
                    className="transition-all duration-700 ease-in-out hover:rotate-180 hover:drop-shadow-[0_0_6px_rgba(107,114,128,0.7)]"
                />
            </button>

            {/* Side Menu */}
            <div
                className={`fixed inset-0 z-50 ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}
                aria-hidden={!isOpen}
                inert={!isOpen}
            >

                {/* Background overlay */}
                <div
                    className={`absolute inset-0 bg-black/20 transition-opacity duration-500 ease-in-out ${isOpen ? "opacity-100" : "opacity-0"}`}
                    onClick={() => setIsOpen(false)}
                />

                {/* Right Side Menu */}
                <div
                    className="relative mx-auto h-full w-full max-w-[1831px] overflow-hidden pointer-events-none"
                >
                    <div
                        className={`settings-menu-scrollbar-hidden pointer-events-auto absolute top-0 right-0 flex h-full w-full flex-col overflow-y-auto bg-white/15 text-black shadow-xl backdrop-blur-xl transition-transform duration-700 ease-in-out @container sm:w-1/2 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                    >

                    {/* Header */}
                    <div className="flex items-center justify-between p-5 border-b">
                        <h2 className="text-[clamp(2rem,12cqi,6rem)] font-light uppercase tracking-wide text-white">
                            Settings
                        </h2>

                        <button
                            type="button"
                            aria-label="Close"
                            onClick={() => setIsOpen(false)}
                            className="p-2 rounded-full text-white transition hover:bg-white/25 hover:text-black"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    {/* Menu Content */}
                    <div
                        className={`grid flex-1 grid-cols-1 p-5 transition-[grid-template-rows] duration-700 ease-in-out ${
                            isAccountOpen || isProfileOpen
                                ? "grid-rows-[0fr_auto_1fr]"
                                : "grid-rows-[1fr_auto_1fr]"
                        }`}
                    >
                        <div className="min-h-0" />
                        <div className="min-h-0">

                            {/* ACCOUNT SETTING */}
                            <button
                                type="button"
                                onClick={() => {
                                    setIsAccountOpen(!isAccountOpen);
                                    setIsProfileOpen(false);
                                    setIsDashboardOpen(false);
                                }}
                                className="flex items-center justify-between w-full 
                                text-left p-3 rounded-lg text-white hover:bg-white/10 transition"
                            >
                                <span className="whitespace-nowrap text-[clamp(1rem,7.5cqi,4rem)] font-light uppercase tracking-wide">
                                    Account Setting
                                </span>

                                {isAccountOpen ? (
                                    <ChevronUp size={20} />
                                ) : (
                                    <ChevronDown size={20} />
                                )}
                            </button>

                            {/* ACCOUNT DETAILS */}
                            <div
                                className={`overflow-hidden transition-[max-height,opacity] duration-900 ease-in-out ${
                                    isAccountOpen
                                        ? "max-h-[1200px] opacity-100"
                                        : "max-h-0 opacity-0"
                                }`}
                                aria-hidden={!isAccountOpen}
                                inert={!isAccountOpen}
                            >
                                <div className="mt-4 ml-2 mr-2 space-y-4">

                                    {/* Profile Card */}
                                    <div className="bg-white/40 p-5 shadow-sm">

                                        <div className="flex items-center gap-4">

                                            {/* Profile Photo */}
                                            <div className="relative shrink-0">
                                                {accountResult.photo ? (
                                                    <Image
                                                        src={accountResult.photo}
                                                        alt="Profile photo"
                                                        width={64}
                                                        height={64}
                                                        unoptimized
                                                        className="h-16 w-16 rounded-full border border-gray-200 object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-16 w-16 items-center justify-center 
                                                    rounded-full bg-gray-100 text-lg font-semibold text-gray-500">
                                                        {accountResult.full_name?.charAt(0)?.toUpperCase() || "U"}
                                                    </div>
                                                )}

                                                {/* Fake Edit Button */}
                                                <button
                                                    type="button"
                                                    aria-label="Edit profile photo"
                                                    className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border 
                                                    border-gray-200 bg-white shadow-sm transition hover:bg-gray-50"
                                                >
                                                    <Pencil size={13} />
                                                </button>
                                            </div>

                                            {/* Name & Email */}
                                            {/* Name & Email */}
                                            <div className="flex min-w-0 flex-1 items-center justify-between gap-4">

                                                {/* Name & Email */}
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="truncate text-base font-semibold text-white">
                                                            {accountResult.full_name}
                                                        </h3>

                                                        <button
                                                            type="button"
                                                            aria-label="Edit full name"
                                                            className="shrink-0 rounded-full p-1 text-white transition hover:bg-gray-100 hover:text-gray-700"
                                                        >
                                                            <Pencil size={14} />
                                                        </button>
                                                    </div>

                                                    <p className="mt-1 truncate text-sm text-white">
                                                        {accountResult.email_id}
                                                    </p>
                                                </div>

                                                {/* Log out */}
                                                <button
                                                    type="button"
                                                    onClick={() => signOut({ redirectUrl: "/login" })}
                                                    className="shrink-0 bg-black px-4 py-2 text-sm font-medium text-white transition 
                                                    hover:bg-white hover:text-black hover:border hover:border-black"
                                                >
                                                    Log out
                                                </button>

                                            </div>

                                        </div>

                                        {/* Search ID */}
                                        <div className="mt-5 border-t border-gray-100 pt-4">
                                            <p className="text-xs font-medium uppercase tracking-wide text-white">
                                                Search By ID
                                            </p>

                                            <div className="mt-2 bg-gray-50 px-4 py-3">
                                                <p className="text-sm font-semibold tracking-wide text-gray-900">
                                                    {accountResult.search_by_id}
                                                </p>
                                            </div>
                                        </div>

                                    </div>


                                    {/* Profile Visibility */}
                                    <div className="bg-white/40 p-5 shadow-sm">

                                        <div className="flex items-center justify-between gap-4">

                                            <div className="min-w-0">
                                                <h3 className="text-sm font-semibold text-white">
                                                    Profile Visibility
                                                </h3>

                                                <p className="mt-1 text-xs leading-5 text-black">
                                                    Control whether your onego profile is visible publicly.
                                                </p>
                                            </div>

                                            <div className="shrink-0">
                                                <ProfileVisibilityToggle />
                                            </div>

                                        </div>

                                    </div>
                                    {/* DANGER ZONE */}
                                    <div className="bg-white/40 p-5 shadow-sm">

                                        <div>
                                            <h3 className="text-sm font-semibold text-red-600">
                                                Danger Zone
                                            </h3>

                                            <p className="mt-1 text-xs leading-5 text-black">
                                                Permanently delete your onego account and all associated data.
                                            </p>
                                        </div>

                                        <div className="mt-4 border-t border-red-100 pt-4">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    // TODO: Delete Account API
                                                }}
                                                className="flex w-full items-center justify-center gap-2 rounded-none 
                                                border border-red-300 bg-white px-4 py-3 text-sm font-semibold 
                                                text-red-600 transition hover:bg-red-600 hover:text-white"
                                            >
                                                <Trash2 size={17} />
                                                Delete Account
                                            </button>
                                        </div>

                                    </div>

                                </div>
                            </div>

                            {/* PROFILE SETTING */}
                            {!isAccountOpen && (
                                <div className="mt-19">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setIsProfileOpen(!isProfileOpen)
                                        }
                                        className="flex items-center justify-between w-full 
                                        text-left p-3 rounded-lg text-white hover:bg-white/10 transition"
                                    >
                                        <span className="whitespace-nowrap text-[clamp(1rem,7.5cqi,4rem)] font-light uppercase tracking-wide">
                                            Profile Setting
                                        </span>

                                        {isProfileOpen ? (
                                            <ChevronUp size={20} />
                                        ) : (
                                            <ChevronDown size={20} />
                                        )}
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-[max-height,opacity] duration-900 ease-in-out ${
                                            isProfileOpen
                                                ? "max-h-[600px] opacity-100"
                                                : "max-h-0 opacity-0"
                                        }`}
                                        aria-hidden={!isProfileOpen}
                                        inert={!isProfileOpen}
                                    >
                                        <div className="ml-4">

                                            {/* DASHBOARD SETTING */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setIsDashboardOpen(
                                                        !isDashboardOpen
                                                    )
                                                }
                                                className="flex items-center justify-between 
                                                w-full text-left p-3 rounded-lg text-white hover:bg-white/10 transition"
                                            >
                                                <span className="whitespace-nowrap text-[clamp(1rem,3.75cqi,2rem)] font-light uppercase tracking-wide">
                                                    Dashboard Setting
                                                </span>

                                                {isDashboardOpen ? (
                                                    <ChevronUp size={20} />
                                                ) : (
                                                    <ChevronDown size={20} />
                                                )}
                                            </button>

                                            <div
                                                className={`overflow-hidden transition-[max-height,opacity] duration-900 ease-in-out ${
                                                    isDashboardOpen
                                                        ? "max-h-[300px] opacity-100"
                                                        : "max-h-0 opacity-0"
                                                }`}
                                                aria-hidden={!isDashboardOpen}
                                                inert={!isDashboardOpen}
                                            >
                                                <div className="ml-4 space-y-7">
                                                    <button className="block w-full whitespace-nowrap text-left p-3 rounded-lg text-[clamp(1.0625rem,2.75cqi,1.375rem)] text-white hover:bg-white/10 transition">
                                                        Default Template
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setIsOpen(false);
                                                            router.push("/dashboard/custom-template");
                                                        }}
                                                        className="block w-full whitespace-nowrap text-left p-3 rounded-lg text-[clamp(1.0625rem,2.75cqi,1.375rem)] text-white hover:bg-white/10 transition"
                                                    >
                                                        Custom Template
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="min-h-0" />
                </div>
            </div>
            </div>
            </div>
        </>
    );
}