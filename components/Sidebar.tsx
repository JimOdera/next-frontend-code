"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    ChevronsLeft,
    ChevronDown,
    Bell,
    EllipsisVertical,
    ChevronRight,
    X,
    LogOut,
    UserCircle,
} from "lucide-react";
import {
    Bulb,
    CampaignsIcon,
    ChatBotIcon,
    CompanySVG,
    CustomerGroupsIcon,
    DeveloperTools,
    RocketSVG,
    UserSVG,
} from "./SVG";
import { useStatus } from "@/contexts/StatusContext";

interface SidebarProps {
    collapsed: boolean;
    setCollapsed: (value: boolean) => void;
    onMobileClose: () => void;
}

type ModalType = "notifications" | "profile" | null;
type MenuModalType = string | null;

const MENU = [
    { label: "Guide", icon: Bulb, type: "link", href: "/guide" },
    {
        label: "Campaigns",
        icon: CampaignsIcon,
        type: "dropdown",
        children: [
            { name: "Dashboard", href: "/admin/campaigns/dashboard" },
            { name: "Broadcasts", href: "/admin/campaigns/broadcasts" },
            { name: "Send SMS", href: "/admin/campaigns/send-sms" },
            { name: "Reporting", href: "/admin/campaigns/reporting" },
        ],
    },
    {
        label: "Customer Groups",
        icon: CustomerGroupsIcon,
        type: "dropdown",
        children: [
            { name: "Overview", href: "/admin/customer-groups/overview" },
            { name: "Customer Groups", href: "/admin/customer-groups/customer-groups" },
            { name: "Do Not Disturb", href: "/admin/customer-groups/do-not-disturb" },
        ],
    },
    {
        label: "Users",
        icon: UserSVG,
        type: "dropdown",
        children: [
            { name: "Users", href: "/admin/users/users" },
            { name: "User Groups", href: "/admin/users/user-groups" },
        ],
    },
    {
        label: "Developer Tools",
        icon: DeveloperTools,
        type: "dropdown",
        children: [
            { name: "API Keys", href: "/admin/developer-tools/api-keys" },
            { name: "API Transaction Log", href: "/admin/developer-tools/api-transaction-logs" },
        ],
    },
    { label: "Manage Companies", icon: CompanySVG, type: "link", href: "/admin/manage-companies" },
    { label: "Sender IDs", icon: RocketSVG, type: "link", href: "/admin/sender-ids" },
    {
        label: "Support",
        icon: ChatBotIcon,
        type: "dropdown",
        children: [
            { name: "Spam Words", href: "/admin/support/spam-words" },
            { name: "Agent Profile", href: "/profile" },
        ],
    },
];

const STATUS_COLORS: Record<string, string> = {
    Available: "bg-green-500",
    Away: "bg-orange-400",
    Busy: "bg-red-500",
    Offline: "bg-gray-400",
};

export default function Sidebar({ collapsed, setCollapsed, onMobileClose }: SidebarProps) {
    const pathname = usePathname();

    const getInitialOpen = () => {
        return MENU.find(
            (item) =>
                item.type === "dropdown" &&
                item.children?.some(
                    (child) => pathname === child.href || pathname?.startsWith(child.href + "/")
                )
        )?.label ?? null;
    };

    const [open, setOpen] = useState<string | null>(getInitialOpen);
    const [modal, setModal] = useState<ModalType>(null);
    const [menuModal, setMenuModal] = useState<MenuModalType>(null);
    const [menuModalPos, setMenuModalPos] = useState<number>(0);

    const { status } = useStatus();
    const modalRef = useRef<HTMLDivElement | null>(null);
    const menuModalRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                setModal(null);
            }
        }
        if (modal) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [modal]);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuModalRef.current && !menuModalRef.current.contains(event.target as Node)) {
                setMenuModal(null);
            }
        }
        if (menuModal) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [menuModal]);

    const user = {
        name: "James Nyang'oma",
        initials: "JN",
        email: "james@nano.com",
    };

    const isActiveLink = (href: string) => {
        return pathname === href || pathname?.startsWith(href + "/");
    };

    const handleNavClick = () => {
        onMobileClose();
    };

    const handleMenuItemClick = (label: string, event: React.MouseEvent<HTMLButtonElement>) => {
        const isMobile = window.innerWidth < 768;
        if (collapsed && !isMobile) {
            const rect = event.currentTarget.getBoundingClientRect();
            const sidebarRect = event.currentTarget.closest("aside")!.getBoundingClientRect();
            setMenuModalPos(rect.top - sidebarRect.top);
            setMenuModal(menuModal === label ? null : label);
        } else {
            setOpen(open === label ? null : label);
        }
    };

    const activeMenuModal = MENU.find((m) => m.label === menuModal);

    return (
        // ⚠️ No overflow-hidden here — it would clip the absolute-positioned modals
        <aside
            className={`
                relative bg-white border-r border-gray-300 flex flex-col h-full
                w-64
                ${collapsed ? "md:w-16" : "md:w-64"}
            `}
        >
            {/* Top */}
            <div className={`h-16 flex items-center justify-between px-4 border-b border-gray-300 flex-shrink-0 ${collapsed ? "md:justify-center" : ""}`}>
                <h1 className="font-bold text-lg">
                    <span className="md:hidden">NANO</span>
                    <span className="hidden md:inline">{collapsed ? "N" : "NANO"}</span>
                </h1>

                <div className={`flex items-center gap-1 ${collapsed ? "md:hidden" : ""}`}>
                    {/* Desktop collapse */}
                    <button
                        onClick={() => setCollapsed(true)}
                        className="p-1.5 rounded-full hover:bg-gray-200 transition cursor-pointer hidden md:flex"
                    >
                        <ChevronsLeft strokeWidth={1} />
                    </button>
                    {/* Mobile close */}
                    <button
                        onClick={onMobileClose}
                        className="p-1.5 rounded-full hover:bg-gray-200 transition cursor-pointer md:hidden"
                    >
                        <X strokeWidth={1.5} size={18} />
                    </button>
                </div>
            </div>

            {/* Menu — overflow-hidden lives here on the nav, not the aside */}
            <nav className="flex-1 p-2 space-y-1 overflow-y-auto overflow-x-hidden">
                {MENU.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div key={item.label}>
                            {item.type === "link" ? (
                                <Link
                                    href={item.href!}
                                    onClick={handleNavClick}
                                    className={`
                                        flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-200 transition whitespace-nowrap
                                        ${collapsed ? "md:justify-center" : ""}
                                        ${isActiveLink(item.href!) ? "bg-slate-200" : ""}
                                    `}
                                >
                                    <span className="flex-shrink-0"><Icon /></span>
                                    <span className={`transition-all duration-300 ${collapsed ? "md:hidden" : ""}`}>
                                        {item.label}
                                    </span>
                                </Link>
                            ) : (
                                <button
                                    onClick={(e) => handleMenuItemClick(item.label, e)}
                                    className={`
                                        w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-200 transition cursor-pointer whitespace-nowrap
                                        ${collapsed ? "md:justify-center" : ""}
                                        ${collapsed && menuModal === item.label ? "md:bg-slate-200" : ""}
                                    `}
                                >
                                    <span className="flex-shrink-0"><Icon /></span>
                                    <span className={`transition-all duration-300 ${collapsed ? "md:hidden" : ""}`}>
                                        {item.label}
                                    </span>
                                    <ChevronDown
                                        size={16}
                                        className={`
                                            ml-auto flex-shrink-0 transition-transform
                                            ${open === item.label ? "rotate-180" : ""}
                                            ${collapsed ? "md:hidden" : ""}
                                        `}
                                    />
                                </button>
                            )}

                            {/* Dropdown children */}
                            {item.type === "dropdown" && open === item.label && (
                                <div className={`ml-10 mt-1 space-y-1 ${collapsed ? "md:hidden" : ""}`}>
                                    {item.children?.map((child) => (
                                        <Link
                                            key={child.name}
                                            href={child.href}
                                            onClick={handleNavClick}
                                            className={`block px-2 py-1 text-sm text-gray-500 hover:bg-slate-100 border-l border-gray-300
                                                ${isActiveLink(child.href) ? "bg-slate-100 text-gray-900 font-medium" : ""}`}
                                        >
                                            {child.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* ── DESKTOP bottom section ── */}
            <div className="border-t border-gray-300 px-3 py-3 space-y-1 flex-shrink-0 hidden md:block">
                <button
                    onClick={() => setModal(modal === "notifications" ? null : "notifications")}
                    className={`w-full flex items-center gap-3 rounded-lg hover:bg-slate-100 transition ${collapsed ? "justify-center p-2" : "pl-2 py-2"}`}
                >
                    <Bell strokeWidth={1} className="flex-shrink-0" />
                    {!collapsed && (
                        <div className="flex-1 flex items-center justify-between">
                            <span className="text-sm font-medium">Notifications</span>
                            <ChevronRight size={16} />
                        </div>
                    )}
                </button>

                <button
                    onClick={() => setModal(modal === "profile" ? null : "profile")}
                    className={`w-full flex items-center gap-3 rounded-lg hover:bg-slate-100 transition ${collapsed ? "justify-center" : ""}`}
                >
                    <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-orange-100/50 text-orange-500 flex items-center justify-center font-semibold border border-orange-200/50">
                            {user.initials}
                        </div>
                        <span
                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${STATUS_COLORS[status] ?? "bg-gray-400"}`}
                            title={status}
                        />
                    </div>
                    {!collapsed && (
                        <div className="flex-1 flex items-center justify-between overflow-hidden">
                            <span className="text-sm font-semibold truncate">{user.name}</span>
                            <EllipsisVertical size={16} className="flex-shrink-0" />
                        </div>
                    )}
                </button>
            </div>

            {/* ── MOBILE bottom section ── */}
            <div className="border-t border-gray-300 px-3 py-4 flex-shrink-0 md:hidden">
                <div className="flex items-center gap-3 mb-3">
                    <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 rounded-full bg-orange-100/50 text-orange-500 flex items-center justify-center font-semibold border border-orange-200/50">
                            {user.initials}
                        </div>
                        <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${STATUS_COLORS[status] ?? "bg-gray-400"}`} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    </div>
                </div>

                <Link
                    href="/profile"
                    onClick={handleNavClick}
                    className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-slate-100 transition"
                >
                    <UserCircle strokeWidth={1.5} size={18} className="text-gray-500" />
                    <span>View Profile</span>
                </Link>

                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 transition">
                    <LogOut strokeWidth={1.5} size={18} className="text-red-500" />
                    <span>Log Out</span>
                </button>
            </div>

            {/* ── Collapsed icon-only dropdown modal — desktop only ── */}
            {menuModal && collapsed && activeMenuModal?.type === "dropdown" && (
                <div
                    ref={menuModalRef}
                    style={{ top: menuModalPos }}
                    className="absolute left-full ml-3 w-48 bg-white border border-gray-200 rounded-xl shadow-xl p-3 z-50"
                >
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-sm">{activeMenuModal.label}</h3>
                        <button onClick={() => setMenuModal(null)} className="p-1 rounded hover:bg-gray-100">
                            <X size={14} />
                        </button>
                    </div>
                    <div className="space-y-0.5">
                        {activeMenuModal.children?.map((child) => (
                            <Link
                                key={child.name}
                                href={child.href}
                                onClick={() => { setMenuModal(null); handleNavClick(); }}
                                className={`block px-2 py-1.5 text-sm rounded-lg text-gray-500 hover:bg-slate-100
                                    ${isActiveLink(child.href) ? "bg-slate-100 text-gray-900 font-medium" : ""}`}
                            >
                                {child.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* ── Desktop notifications/profile modal ── */}
            {modal && (
                <div
                    ref={modalRef}
                    className="absolute bottom-4 left-full ml-3 w-72 bg-white border border-gray-200 rounded-xl shadow-xl p-4 z-50"
                >
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="font-semibold text-sm capitalize">{modal}</h3>
                        <button onClick={() => setModal(null)} className="p-1 rounded hover:bg-gray-100">
                            <X size={14} />
                        </button>
                    </div>
                    <div className="text-sm text-gray-500">
                        {modal === "notifications" ? "No notifications yet." : "Profile options coming soon."}
                    </div>
                </div>
            )}
        </aside>
    );
}