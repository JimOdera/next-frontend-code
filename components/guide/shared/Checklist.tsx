"use client";

import { useState } from "react";
import { CheckCircle2, Circle, ExternalLink, AlertTriangle } from "lucide-react";

export interface ChecklistItem {
    id: string;
    label: string;
    detail?: string;
    /** Shows an orange "critical" badge */
    urgent?: boolean;
    link?: { label: string; href: string };
}

interface ChecklistProps {
    items: ChecklistItem[];
    /** "blue" for business, "violet" for developer */
    variant?: "blue" | "violet";
    /** Message shown when all items are checked */
    doneMessage?: string;
    doneDetail?: string;
    /** If provided, shown when only urgent items are done */
    partialMessage?: string;
}

/**
 * Interactive checklist with progress bar, expand-for-detail, and
 * a completion banner. Used in Step4 components.
 *
 * Usage:
 *   <Checklist
 *     variant="violet"
 *     items={[
 *       { id: "key",  label: "Swap to production API key", urgent: true,
 *         detail: "Update INFOBIP_API_KEY in your prod environment." },
 *       { id: "logs", label: "Enable request logging" },
 *     ]}
 *     doneMessage="All checks passed — go live!"
 *   />
 */
export function Checklist({
    items,
    variant = "blue",
    doneMessage = "You're all set!",
    doneDetail,
    partialMessage,
}: ChecklistProps) {
    const [checked, setChecked] = useState<Set<string>>(new Set());
    const [expanded, setExpanded] = useState<string | null>(null);

    const toggle = (id: string) =>
        setChecked((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });

    const progress = Math.round((checked.size / items.length) * 100);
    const allDone = checked.size === items.length;
    const urgentItems = items.filter((i) => i.urgent);
    const urgentDone = urgentItems.length > 0 && urgentItems.every((i) => checked.has(i.id));

    const barColor = variant === "violet" ? "bg-violet-500" : "bg-blue-500";
    const accentColor = variant === "violet" ? "text-violet-600" : "text-blue-600";

    return (
        <div className="space-y-4">
            {/* Progress bar */}
            <div className="space-y-1.5">
                <div className="flex justify-between text-xs text-gray-500">
                    <span>{checked.size} of {items.length} completed</span>
                    <span className="font-semibold text-gray-700">{progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Items */}
            <div className="space-y-2">
                {items.map((item) => {
                    const isChecked = checked.has(item.id);
                    const isExpanded = expanded === item.id;
                    const hasDetail = !!item.detail || !!item.link;

                    return (
                        <div
                            key={item.id}
                            className={`border rounded-lg overflow-hidden transition-colors
                                ${isChecked
                                    ? "border-green-200 bg-green-50/40"
                                    : item.urgent
                                        ? "border-orange-200 bg-orange-50/20"
                                        : "border-gray-200 bg-white"
                                }`}
                        >
                            <div className="flex items-start gap-3 px-4 py-3">
                                {/* Checkbox */}
                                <button
                                    onClick={() => toggle(item.id)}
                                    className="mt-0.5 shrink-0"
                                    aria-label={isChecked ? `Uncheck ${item.label}` : `Check ${item.label}`}
                                >
                                    {isChecked
                                        ? <CheckCircle2 size={18} className="text-green-500" />
                                        : <Circle size={18} className={`text-gray-300 hover:${accentColor} transition-colors`} />
                                    }
                                </button>

                                {/* Label + detail */}
                                <div className="flex-1 min-w-0">
                                    <button
                                        onClick={() => hasDetail && setExpanded(isExpanded ? null : item.id)}
                                        className={`w-full text-left ${hasDetail ? "cursor-pointer" : "cursor-default"}`}
                                    >
                                        <div className="flex items-center gap-2 flex-wrap">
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
                                        <div className="mt-2 space-y-1.5">
                                            {item.detail && (
                                                <p className="text-xs text-gray-500 leading-relaxed">{item.detail}</p>
                                            )}
                                            {item.link && (
                                                <a
                                                    href={item.link.href}
                                                    className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium hover:underline"
                                                >
                                                    {item.link.label} <ExternalLink size={10} />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Expand toggle */}
                                {hasDetail && (
                                    <button
                                        onClick={() => setExpanded(isExpanded ? null : item.id)}
                                        className="text-xs text-gray-400 hover:text-gray-600 shrink-0 mt-0.5 transition-transform"
                                        aria-label={isExpanded ? "Collapse" : "Expand"}
                                    >
                                        {isExpanded ? "▲" : "▼"}
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Banners */}
            {allDone && (
                <div className="flex items-center gap-3 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
                    <CheckCircle2 size={20} className="text-green-500 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-green-800">{doneMessage}</p>
                        {doneDetail && <p className="text-xs text-green-700 mt-0.5">{doneDetail}</p>}
                    </div>
                </div>
            )}

            {!allDone && urgentDone && partialMessage && (
                <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
                    <AlertTriangle size={16} className="text-blue-500 shrink-0" />
                    <p className="text-sm text-blue-800">{partialMessage}</p>
                </div>
            )}
        </div>
    );
}
