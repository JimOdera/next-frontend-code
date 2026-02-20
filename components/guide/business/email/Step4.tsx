"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronRight, Circle, ExternalLink } from "lucide-react";

const CHECKLIST = [
    {
        id: "domain",
        label: "Verify your sending domain authentication",
        detail: "All three DNS records (SPF, DKIM, DMARC) must show 'Verified' status in Domain Management.",
        link: { label: "Domain Management", href: "#" },
    },
    {
        id: "unsubscribe",
        label: "Add unsubscribe link to email template",
        detail: "Required by law in most countries. Use the built-in unsubscribe tag in your template.",
        link: { label: "Email Templates", href: "#" },
    },
    {
        id: "suppression",
        label: "Import your suppression list",
        detail: "Upload any emails that have previously unsubscribed or bounced to avoid sending to them.",
        link: { label: "Suppression Lists", href: "#" },
    },
    {
        id: "content",
        label: "Test email content for spam triggers",
        detail: "Avoid ALL CAPS, excessive exclamation marks!!!, and spam trigger words like 'FREE' or 'WINNER'.",
        link: null,
    },
    {
        id: "warmup",
        label: "Start with email warm-up if using new domain",
        detail: "Gradually increase sending volume over 2-4 weeks to build sender reputation with ISPs.",
        link: { label: "Warm-up Guide", href: "#" },
    },
    {
        id: "monitoring",
        label: "Set up bounce and complaint monitoring",
        detail: "Configure webhook notifications for bounces and spam complaints to protect your sender reputation.",
        link: { label: "Webhooks", href: "#" },
    },
    {
        id: "limits",
        label: "Check daily sending limits for your account",
        detail: "Trial accounts have volume restrictions. Upgrade to remove limits before large campaigns.",
        link: { label: "Account Limits", href: "#" },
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
                Email deliverability requires careful preparation. Complete this checklist to protect
                your sender reputation and ensure your emails reach the inbox, not spam.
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
                            <div className="flex items-center gap-3 px-4 py-3">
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
                                    {isExpanded ? <ChevronDown size={18} className="text-gray-500" /> : <ChevronRight size={18} className="text-gray-500" />}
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
                        <p className="text-sm font-semibold text-green-800">You're ready for production! 🚀</p>
                        <p className="text-xs text-green-700 mt-0.5">All checks passed. Launch your first email campaign from Campaigns → Email.</p>
                    </div>
                </div>
            )}
        </div>
    );
}