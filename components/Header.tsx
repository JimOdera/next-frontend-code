"use client";

import { usePathname } from "next/navigation";
import { ChevronsRight, Menu, X, Bell } from "lucide-react";
import { FeedBackSVG, InfoSVG } from "./SVG";
import { useStatus } from "@/contexts/StatusContext";
import { useEffect, useRef, useState } from "react";
import HelpSupportModal from "./modals/HelpSupportModal";
import FeedbackModal from "./modals/FeedbackModal";

interface HeaderProps {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    onMobileMenuToggle: () => void;
    mobileOpen: boolean;
}

type MobileModal = "notifications" | null;
type DesktopModal = "help" | "feedback" | null;

const STATUS_COLORS: Record<string, string> = {
    Available: "bg-green-500",
    Away: "bg-orange-400",
    Busy: "bg-red-500",
    Offline: "bg-gray-400",
};

const user = {
    name: "James Nyang'oma",
    initials: "JN",
};

export default function Header({
    collapsed,
    setCollapsed,
    onMobileMenuToggle,
    mobileOpen,
}: HeaderProps) {
    const pathname = usePathname();
    const { status } = useStatus();
    const [mobileModal, setMobileModal] = useState<MobileModal>(null);
    const [desktopModal, setDesktopModal] = useState<DesktopModal>(null);

    const sheetRef = useRef<HTMLDivElement>(null);

    const getPageTitle = () => {
        if (pathname === "/" || pathname === "/admin") return "Homepage";
        const segments = pathname.split("/").filter(Boolean);
        const relevantSegments = segments[0] === "admin" ? segments.slice(1) : segments;
        return relevantSegments
            .map(segment =>
                segment.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")
            )
            .join(" / ");
    };

    useEffect(() => {
        function handleClick(e: MouseEvent) {
            if (sheetRef.current && !sheetRef.current.contains(e.target as Node)) {
                setMobileModal(null);
            }
        }
        if (mobileModal) document.addEventListener("mousedown", handleClick);
        return () => document.removeEventListener("mousedown", handleClick);
    }, [mobileModal]);

    return (
        <>
            <header className="h-16 bg-white border-b border-gray-300 flex items-center justify-between px-4 md:px-6 flex-shrink-0">
                <div className="flex items-center gap-3">
                    {/* Hamburger — mobile only */}
                    <button
                        onClick={onMobileMenuToggle}
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition md:hidden"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? (
                            <X strokeWidth={1.5} size={22} />
                        ) : (
                            <Menu strokeWidth={1.5} size={22} />
                        )}
                    </button>

                    {/* Expand sidebar — desktop only */}
                    {collapsed && (
                        <button
                            onClick={() => setCollapsed(false)}
                            className="p-1.5 rounded-full hover:bg-gray-200 transition cursor-pointer hidden md:flex"
                        >
                            <ChevronsRight strokeWidth={1} />
                        </button>
                    )}

                    <h2 className="text-sm md:text-base font-medium truncate max-w-[140px] sm:max-w-xs md:max-w-none">
                        {getPageTitle()}
                    </h2>
                </div>

                <div className="flex items-center gap-3">
                    {/* Desktop: info + feedback */}
                    <button
                        onClick={() => setDesktopModal("help")}
                        className="hidden md:inline-block cursor-pointer hover:opacity-70 transition"
                    >
                        <InfoSVG />
                    </button>
                    <button
                        onClick={() => setDesktopModal("feedback")}
                        className="hidden md:inline-block cursor-pointer hover:opacity-70 transition"
                    >
                        <FeedBackSVG />
                    </button>

                    {/* Mobile: notifications bell */}
                    <button
                        onClick={() => setMobileModal(mobileModal === "notifications" ? null : "notifications")}
                        className="relative p-1.5 rounded-lg hover:bg-gray-100 transition md:hidden"
                        aria-label="Notifications"
                    >
                        <Bell strokeWidth={1.25} size={22} />
                        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                    </button>

                    {/* Mobile: non-interactive avatar */}
                    <div className="relative md:hidden pointer-events-none">
                        <div className="w-9 h-9 rounded-full bg-orange-100/50 text-orange-500 flex items-center justify-center font-semibold border border-orange-200/50 text-sm select-none">
                            {user.initials}
                        </div>
                        <span
                            className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${STATUS_COLORS[status] ?? "bg-gray-400"}`}
                        />
                    </div>
                </div>
            </header>

            {/* Mobile bottom sheet backdrop */}
            {mobileModal && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 md:hidden"
                    onClick={() => setMobileModal(null)}
                />
            )}

            {/* Notifications bottom sheet */}
            <div
                ref={sheetRef}
                className={`
                    fixed bottom-0 left-0 right-0 z-50 md:hidden
                    bg-white rounded-t-2xl shadow-2xl
                    transition-transform duration-300 ease-in-out
                    ${mobileModal === "notifications" ? "translate-y-0" : "translate-y-full"}
                `}
                style={{ height: "50vh" }}
            >
                <div className="flex justify-center pt-3 pb-2">
                    <div className="w-10 h-1 rounded-full bg-gray-300" />
                </div>

                <div className="flex items-center justify-between px-5 pb-4 border-b border-gray-100">
                    <h3 className="font-semibold text-base">Notifications</h3>
                    <button
                        onClick={() => setMobileModal(null)}
                        className="p-1.5 rounded-full hover:bg-gray-100 transition"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="flex flex-col items-center justify-center h-[calc(100%-80px)] text-center gap-3 px-5">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                        <Bell size={24} strokeWidth={1.25} className="text-gray-400" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">No notifications yet</p>
                    <p className="text-xs text-gray-400">You're all caught up! Check back later.</p>
                </div>
            </div>

            {/* Desktop modal backdrop */}
            {desktopModal && (
                <div
                    className="fixed inset-0 bg-black/40 z-50 hidden md:block"
                    onClick={() => setDesktopModal(null)}
                />
            )}

            {/* Modals */}
            <HelpSupportModal
                isOpen={desktopModal === "help"}
                onClose={() => setDesktopModal(null)}
            />
            <FeedbackModal
                isOpen={desktopModal === "feedback"}
                onClose={() => setDesktopModal(null)}
            />
        </>
    );
}