"use client";

import { useState } from "react";
import { CheckCircle2, Circle, ExternalLink, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";

const CHECKLIST = [
    {
        id: "envswap",
        label: "Swap to production API key",
        detail: "Update INFOBIP_API_KEY in your production environment. Never reuse a test key in production.",
        urgent: true,
    },
    {
        id: "errors",
        label: "Implement error handling & retries",
        detail: "Handle 4xx (client errors) and 5xx (server errors) differently. Only retry on 5xx with exponential back-off. Never retry on 400 or 403.",
        urgent: true,
    },
    {
        id: "ratelimits",
        label: "Understand your rate limits",
        detail: "Default limit is 100 requests/second. Each request can include up to 1000 messages. Check your plan limits in Settings → Account.",
        urgent: false,
    },
    {
        id: "logging",
        label: "Log messageId for every sent message",
        detail: "Store the messageId returned in each API response. You'll need it to match delivery reports and to investigate issues with support.",
        urgent: false,
    },
    {
        id: "optout",
        label: "Handle STOP / opt-out events",
        detail: "Subscribe to MO (mobile-originated) messages to detect STOP keywords. Sending to opted-out numbers can get your account suspended.",
        urgent: true,
    },
    {
        id: "alerts",
        label: "Set up delivery rate alerting",
        detail: "Monitor your delivery rate via the reporting API or dashboards. Alert when rates drop below 90% — could indicate a routing or sender ID issue.",
        urgent: false,
    },
];

const RATE_LIMITS = [
    { label: "Max messages/request", value: "1,000" },
    { label: "Default RPS", value: "100 req/s" },
    { label: "Max SMS length (GSM-7)", value: "160 chars" },
    { label: "Max SMS length (Unicode)", value: "70 chars" },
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

    const urgentItems = CHECKLIST.filter((i) => i.urgent);
    const urgentDone = urgentItems.every((i) => checked.has(i.id));
    const allDone = CHECKLIST.every((i) => checked.has(i.id));
    const progress = Math.round((checked.size / CHECKLIST.length) * 100);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Before switching to production traffic, complete the checklist below.
                Items marked <span className="inline-flex items-center gap-1 text-orange-600 font-medium"><AlertTriangle size={11} />critical</span> are
                required — the rest are strong recommendations.
            </p>

            {/* Progress bar */}
            <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-500">
                    <span>{checked.size} of {CHECKLIST.length} completed</span>
                    <span className="font-semibold text-gray-700">{progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-violet-500 rounded-full transition-all duration-500"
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
                            className={`border rounded-lg overflow-hidden transition-colors
                                ${isChecked ? "border-green-200 bg-green-50/40" : item.urgent ? "border-orange-200 bg-orange-50/20" : "border-gray-200 bg-white"}`}
                        >
                            <div className="flex items-start gap-3 px-4 py-3">
                                <button onClick={() => toggle(item.id)} className="mt-0.5 shrink-0">
                                    {isChecked
                                        ? <CheckCircle2 size={18} className="text-green-500" />
                                        : <Circle size={18} className="text-gray-400 hover:text-violet-500 transition-colors" />
                                    }
                                </button>
                                <div className="flex-1 min-w-0">
                                    <button onClick={() => setExpanded(isExpanded ? null : item.id)} className="w-full text-left">
                                        <div className="flex items-center gap-2">
                                            <span className={`text-sm font-medium ${isChecked ? "line-through text-gray-400" : "text-gray-700"}`}>
                                                {item.label}
                                            </span>
                                            {item.urgent && !isChecked && (
                                                <span className="inline-flex items-center gap-0.5 text-xs text-orange-600 font-medium">
                                                    <AlertTriangle size={10} /> critical
                                                </span>
                                            )}
                                        </div>
                                    </button>
                                    {isExpanded && (
                                        <p className="mt-1.5 text-xs text-gray-500 leading-relaxed">{item.detail}</p>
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

            {/* Rate limit reference */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Default rate limits</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-gray-200 text-center">
                    {RATE_LIMITS.map(({ label, value }) => (
                        <div key={label} className="py-3 px-2">
                            <p className="text-sm font-bold text-gray-800">{value}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Docs link */}
            <a
                href="#"
                className="inline-flex items-center gap-1.5 text-sm text-violet-600 font-medium hover:underline"
            >
                <ExternalLink size={13} /> SMS API reference
            </a>

            {/* Done state */}
            {allDone && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-green-800">All checks passed — go live! 🚀</p>
                        <p className="text-xs text-green-700 mt-0.5">
                            Flip your environment to production and start sending.
                        </p>
                    </div>
                </div>
            )}

            {!allDone && urgentDone && (
                <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                    <AlertTriangle size={16} className="text-blue-500 shrink-0" />
                    <p className="text-sm text-blue-800">
                        Critical items done — you can go live, but complete the remaining items soon.
                    </p>
                </div>
            )}
        </div>
    );
}
