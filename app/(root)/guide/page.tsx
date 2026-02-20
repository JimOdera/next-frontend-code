"use client";

import { EmailSVG, SmsSVG, ViberSVG, VoiceSVG, WhatsAppSVG } from "@/components/SVG";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Info, PlusCircle, CheckCircle2, Circle } from "lucide-react";
import { useState, useRef, useEffect } from "react";

import type { Step, Channel } from "@/components/guide/shared/types";

import { businessSmsSteps } from "@/components/guide/business/sms";
import { businessEmailSteps } from "@/components/guide/business/email";
import { businessViberSteps } from "@/components/guide/business/viber";
import { businessVoiceSteps } from "@/components/guide/business/voice";
import { businessWhatsAppSteps } from "@/components/guide/business/whatsapp";

import { devSmsSteps } from "@/components/guide/developer/sms";
import { devEmailSteps } from "@/components/guide/developer/email";
import { devViberSteps } from "@/components/guide/developer/viber";
import { devVoiceSteps } from "@/components/guide/developer/voice";
import { devWhatsAppSteps } from "@/components/guide/developer/whatsapp";

const BUSINESS_CHANNELS: Channel[] = [
    { id: "sms", name: "SMS", icon: SmsSVG, steps: businessSmsSteps },
    { id: "email", name: "Email", icon: EmailSVG, steps: businessEmailSteps },
    { id: "viber", name: "Viber", icon: ViberSVG, steps: businessViberSteps },
    { id: "voice", name: "Voice", icon: VoiceSVG, steps: businessVoiceSteps },
    { id: "whatsapp", name: "WhatsApp", icon: WhatsAppSVG, steps: businessWhatsAppSteps },
];

const DEV_CHANNELS: Channel[] = [
    { id: "sms", name: "SMS", icon: SmsSVG, steps: devSmsSteps },
    { id: "email", name: "Email", icon: EmailSVG, steps: devEmailSteps },
    { id: "viber", name: "Viber", icon: ViberSVG, steps: devViberSteps },
    { id: "voice", name: "Voice", icon: VoiceSVG, steps: devVoiceSteps },
    { id: "whatsapp", name: "WhatsApp", icon: WhatsAppSVG, steps: devWhatsAppSteps },
];

const VISIBLE_CHANNELS = ["sms", "whatsapp"];
const DISABLED_CHANNELS = ["whatsapp"];
const SHOW_ADD_CHANNEL_BUTTON = false;

// ─── StepItem ─────────────────────────────────────────────────────────────────

function StepItem({ step }: { step: Step }) {
    const [expanded, setExpanded] = useState(false);
    const StepContent = step.component;

    return (
        <div className="border border-gray-200 rounded-lg overflow-hidden">
            <button
                onClick={() => setExpanded((p) => !p)}
                className="w-full flex items-center justify-between px-3 py-3 md:px-4 md:py-3.5 text-left hover:bg-gray-50 transition"
            >
                <div className="flex items-center gap-2 md:gap-3 min-w-0">
                    {step.completed ? (
                        <CheckCircle2 size={18} className="text-green-500 shrink-0" />
                    ) : (
                        <Circle size={18} className="text-gray-400 shrink-0" />
                    )}
                    <span className="text-xs md:text-sm font-medium text-gray-700 truncate">{step.label}</span>
                </div>
                {expanded
                    ? <ChevronUp size={15} className="text-gray-400 shrink-0 ml-2" />
                    : <ChevronDown size={15} className="text-gray-400 shrink-0 ml-2" />
                }
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="px-4 pb-4 pt-2 md:px-6 md:pb-5 md:pt-2">
                            <StepContent />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── ChannelTabs ──────────────────────────────────────────────────────────────

function ChannelTabs({
    channels,
    activeTab,
    onTabChange,
}: {
    channels: Channel[];
    activeTab: string;
    onTabChange: (id: string) => void;
}) {
    return (
        <div className="flex items-center gap-2 flex-wrap">
            {channels.map((channel) => {
                const Icon = channel.icon;
                const isActive = activeTab === channel.id;
                const isVisible = VISIBLE_CHANNELS.includes(channel.id);
                const isDisabled = DISABLED_CHANNELS.includes(channel.id);

                if (!isVisible) return null;

                return (
                    <button
                        key={channel.id}
                        onClick={() => !isDisabled && onTabChange(channel.id)}
                        disabled={isDisabled}
                        className={`relative flex items-center gap-1.5 md:gap-2 border rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium whitespace-nowrap transition-all
                            ${isDisabled
                                ? "border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed opacity-60"
                                : isActive
                                    ? "border-orange-400 bg-white text-orange-600 shadow-sm"
                                    : "border-gray-300 bg-white text-gray-600 hover:border-gray-400 hover:bg-gray-50"
                            }`}
                    >
                        <Icon />
                        <span>{channel.name}</span>
                        {isDisabled && (
                            <span className="absolute -top-1.5 -right-1.5 bg-blue-500 text-white text-[9px] md:text-[10px] font-bold px-1 md:px-1.5 py-0.5 rounded">
                                BETA
                            </span>
                        )}
                    </button>
                );
            })}

            {SHOW_ADD_CHANNEL_BUTTON && (
                <button className="flex items-center gap-1.5 md:gap-2 border border-dashed border-gray-300 bg-white rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm text-gray-500 hover:border-gray-400 hover:bg-gray-50 transition whitespace-nowrap">
                    <PlusCircle size={15} className="text-gray-400" />
                    <span>Add channel</span>
                </button>
            )}
        </div>
    );
}

// ─── TabContent ───────────────────────────────────────────────────────────────

function TabContent({ activeTab, channel }: { activeTab: string; channel: Channel }) {
    const completedCount = channel.steps.filter((s) => s.completed).length;
    const totalCount = channel.steps.length;

    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
            >
                {/* Card header */}
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between px-4 py-4 md:px-6 md:py-5 border-b border-gray-100">
                    <h2 className="text-sm md:text-base font-semibold text-gray-800">
                        Continue your journey with {channel.name}
                    </h2>
                    <span className="text-xs md:text-sm text-blue-600 font-medium shrink-0">
                        {completedCount}/{totalCount} Completed
                    </span>
                </div>

                {/* Info banner */}
                <div className="mx-4 mt-4 md:mx-6 md:mt-5 flex gap-2 md:gap-3 bg-blue-50 border border-blue-100 rounded-lg px-3 py-2.5 md:px-4 md:py-3">
                    <Info size={15} className="text-blue-500 mt-0.5 shrink-0" />
                    <div className="text-xs md:text-sm text-blue-800 leading-relaxed">
                        Free trial has ended. Upgrade now to continue using Infobip products and services by adding funds to your account. You'll get to keep all the remaining free messages to use for your campaigns.{" "}
                        <a href="#" className="font-semibold underline hover:text-blue-700">
                            Upgrade now
                        </a>
                    </div>
                </div>

                {/* Steps */}
                <div className="px-4 py-4 md:px-6 md:py-5 space-y-2">
                    {channel.steps.map((step) => (
                        <StepItem key={step.id} step={step} />
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}

// ─── BusinessUserGuide ────────────────────────────────────────────────────────

function BusinessUserGuide() {
    const [activeTab, setActiveTab] = useState("sms");
    const channel = BUSINESS_CHANNELS.find((c) => c.id === activeTab)!;

    return (
        <>
            <ChannelTabs channels={BUSINESS_CHANNELS} activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent activeTab={activeTab} channel={channel} />
        </>
    );
}

// ─── DeveloperGuide ───────────────────────────────────────────────────────────

function DeveloperGuide() {
    const [activeTab, setActiveTab] = useState("sms");
    const channel = DEV_CHANNELS.find((c) => c.id === activeTab)!;

    return (
        <>
            <ChannelTabs channels={DEV_CHANNELS} activeTab={activeTab} onTabChange={setActiveTab} />
            <TabContent activeTab={activeTab} channel={channel} />
        </>
    );
}

// ─── UserTypeDropdown ─────────────────────────────────────────────────────────

const USER_TYPES = ["Business user", "Developer"] as const;
type UserType = (typeof USER_TYPES)[number];

function UserTypeDropdown({ value, onChange }: { value: UserType; onChange: (v: UserType) => void }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen((p) => !p)}
                className="flex items-center gap-2 border border-gray-300 bg-white rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm"
            >
                {value}
                <ChevronDown
                    size={14}
                    className={`text-gray-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute left-0 top-full mt-1.5 w-40 md:w-44 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden"
                    >
                        {USER_TYPES.map((type) => (
                            <button
                                key={type}
                                onClick={() => { onChange(type); setOpen(false); }}
                                className={`w-full text-left px-3 py-2 md:px-4 md:py-2.5 text-xs md:text-sm transition-colors
                                    ${value === type
                                        ? "bg-blue-50 text-blue-700 font-medium"
                                        : "text-gray-700 hover:bg-gray-50"
                                    }`}
                            >
                                {type}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Guide() {
    const [userType, setUserType] = useState<UserType>("Business user");

    return (
        <main className="min-h-screen bg-[#f0f2f5] flex items-start justify-center pt-6 md:pt-10 px-4">
            <div className="w-full max-w-full md:max-w-[65vw] space-y-3 md:space-y-4">
                {/* Header row */}
                <div className="flex items-center gap-2 md:gap-3">
                    <h1 className="text-base md:text-xl font-semibold text-gray-800 whitespace-nowrap">
                        Getting started as a
                    </h1>
                    <UserTypeDropdown value={userType} onChange={setUserType} />
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={userType}
                        initial={{ opacity: 0, x: userType === "Developer" ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: userType === "Developer" ? -20 : 20 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-3 md:space-y-4"
                    >
                        {userType === "Business user" ? <BusinessUserGuide /> : <DeveloperGuide />}
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}