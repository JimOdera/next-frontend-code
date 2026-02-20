"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Circle, ExternalLink } from "lucide-react";

const CHECKLIST = [
    {
        id: "funds",
        label: "Add funds to your account",
        detail: "Go to Billing → Add Funds. Minimum top-up is $10. Funds never expire.",
        link: { label: "Go to Billing", href: "#" },
    },
    {
        id: "sender",
        label: "Verify your sender ID or number is approved",
        detail: "Check Channels & Numbers → Numbers. Your number should show status: Active.",
        link: null,
    },
    {
        id: "test",
        label: "Test with at least 3 different numbers",
        detail: "Testing across different carriers catches network-specific delivery issues early.",
        link: null,
    },
    {
        id: "optout",
        label: "Set up opt-out / STOP handling",
        detail: "Go to SMS Settings → Opt-out Management and configure your keyword and response.",
        link: { label: "SMS Settings", href: "#" },
    },
    {
        id: "webhook",
        label: "Configure delivery report notifications (optional)",
        detail: "Settings → Push Notifications. Paste your endpoint to receive real-time delivery events.",
        link: { label: "Push Notifications", href: "#" },
    },
    {
        id: "balance",
        label: "Set a low balance alert",
        detail: "Billing → Alerts. Get notified by email before you run out of credit.",
        link: null,
    },
];

export default function Step4() {
    const [checked, setChecked] = useState<Set<string>>(new Set());
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggle = (id: string) =>
        setChecked((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });

    const progress = Math.round((checked.size / CHECKLIST.length) * 100);
    const allDone = checked.size === CHECKLIST.length;

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Before going live with real customers, complete this checklist. Each item is a best
                practice that prevents common issues and protects your sender reputation.
            </p>

            {/* Progress bar */}
            <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-500">
                    <span>{checked.size} of {CHECKLIST.length} completed</span>
                    <span className="font-semibold text-gray-700">{progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Checklist */}
            <div className="space-y-2">
                {CHECKLIST.map((item) => {
                    const isChecked = checked.has(item.id);
                    const isExpanded = expanded === item.id;

                    return (
                        <div
                            key={item.id}
                            className={`border rounded-lg overflow-hidden transition-colors ${isChecked ? "border-green-200 bg-green-50/40" : "border-gray-200 bg-white"}`}
                        >
                            <div className="flex items-start gap-3 px-4 py-3">
                                <button
                                    onClick={() => toggle(item.id)}
                                    className="mt-0.5 shrink-0 text-gray-400 hover:text-green-500 transition-colors"
                                >
                                    {isChecked
                                        ? <CheckCircle2 size={18} className="text-green-500" />
                                        : <Circle size={18} />
                                    }
                                </button>
                                <div className="flex-1 min-w-0">
                                    <button
                                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                                        className="w-full text-left"
                                    >
                                        <span className={`text-sm font-medium ${isChecked ? "line-through text-gray-400" : "text-gray-700"}`}>
                                            {item.label}
                                        </span>
                                    </button>
                                    {isExpanded && (
                                        <div className="mt-2 space-y-2">
                                            <p className="text-xs text-gray-500 leading-relaxed">{item.detail}</p>
                                            {item.link && (
                                                <a href={item.link.href} className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium hover:underline">
                                                    {item.link.label} <ExternalLink size={10} />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                                <button
                                    onClick={() => setExpanded(isExpanded ? null : item.id)}
                                    className="text-xs text-gray-400 hover:text-gray-600 shrink-0 mt-0.5"
                                >
                                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Done state */}
            {allDone && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-green-800">You're ready to go live! 🚀</p>
                        <p className="text-xs text-green-700 mt-0.5">All checks passed. Start your first real campaign from Campaigns → SMS.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
