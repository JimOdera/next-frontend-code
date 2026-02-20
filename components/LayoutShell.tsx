"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function LayoutShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Mobile overlay backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Sidebar wrapper
                - overflow-visible so absolute-positioned modals (dropdowns, notifications)
                  can render outside the sidebar bounds without being clipped
                - transition-all so width animates smoothly when collapsing
            */}
            <div
                className={`
                    fixed inset-y-0 left-0 z-40
                    md:relative md:flex-shrink-0 md:overflow-visible
                    transform
                    ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                    ${collapsed ? "md:w-16" : "md:w-64"}
                `}
            >
                <Sidebar
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    onMobileClose={() => setMobileOpen(false)}
                />
            </div>

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0 w-full overflow-hidden">
                <Header
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                    onMobileMenuToggle={() => setMobileOpen((prev) => !prev)}
                    mobileOpen={mobileOpen}
                />

                <main className="flex-1 p-2 md:p-6 overflow-y-auto bg-slate-100">
                    <div className="w-full md:w-[94%] mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}