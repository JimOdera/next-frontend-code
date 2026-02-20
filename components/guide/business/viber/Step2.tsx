"use client";

import { useState } from "react";

const STATUSES = [
    {
        name: "DELIVERED",
        color: "bg-green-100 text-green-700 border-green-200",
        dot: "bg-green-500",
        desc: "The message reached the recipient's handset successfully.",
    },
    {
        name: "PENDING",
        color: "bg-yellow-100 text-yellow-700 border-yellow-200",
        dot: "bg-yellow-500",
        desc: "The message is queued and waiting for the carrier to deliver it.",
    },
    {
        name: "UNDELIVERABLE",
        color: "bg-red-100 text-red-700 border-red-200",
        dot: "bg-red-500",
        desc: "The carrier rejected the message. Check if the number is valid.",
    },
    {
        name: "EXPIRED",
        color: "bg-gray-100 text-gray-600 border-gray-200",
        dot: "bg-gray-400",
        desc: "The message validity period elapsed before delivery.",
    },
    {
        name: "REJECTED",
        color: "bg-orange-100 text-orange-700 border-orange-200",
        dot: "bg-orange-500",
        desc: "Infobip rejected the message due to content or account issues.",
    },
];

export default function Step2() {
    const [active, setActive] = useState<string | null>(null);
    const activeStatus = STATUSES.find((s) => s.name === active);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                After sending, check the message log to confirm delivery. Every message gets a status
                that tells you exactly what happened — tap each one below to learn what it means.
            </p>

            {/* How to navigate */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Navigate to <strong>Analyze → Logs &amp; Reports → Message Logs</strong>.</> },
                    { step: 2, text: <>Use the <strong>date picker</strong> or search by phone number to find your test message.</> },
                    { step: 3, text: <>Click the row to expand full details — including the carrier's response code.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Interactive status explorer */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Message statuses — tap to learn more</p>
                <div className="flex flex-wrap gap-2 mb-3">
                    {STATUSES.map((s) => (
                        <button
                            key={s.name}
                            onClick={() => setActive(active === s.name ? null : s.name)}
                            className={`flex items-center gap-1.5 border rounded-full px-3 py-1 text-xs font-semibold transition
                                ${active === s.name ? s.color + " shadow-sm" : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"}`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                            {s.name}
                        </button>
                    ))}
                </div>
                {activeStatus && (
                    <div className={`border rounded-lg px-4 py-3 text-sm ${activeStatus.color}`}>
                        <strong>{activeStatus.name}:</strong> {activeStatus.desc}
                    </div>
                )}
            </div>

            {/* Sample log entry */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sample log entry</p>
                <div className="bg-gray-900 rounded-lg p-4 text-xs font-mono text-gray-300 space-y-1 leading-relaxed">
                    <div><span className="text-gray-500">messageId  </span><span className="text-blue-300">2250be2d-4219-3af1-bb62-7ea9c4e2ed0d</span></div>
                    <div><span className="text-gray-500">to         </span><span className="text-white">+447700900000</span></div>
                    <div><span className="text-gray-500">from       </span><span className="text-white">InfoSMS</span></div>
                    <div><span className="text-gray-500">sentAt     </span><span className="text-white">2024-06-01T09:00:00.000+0000</span></div>
                    <div><span className="text-gray-500">status     </span><span className="text-green-400">DELIVERED</span></div>
                    <div><span className="text-gray-500">price      </span><span className="text-white">0.0100 EUR</span></div>
                </div>
            </div>
        </div>
    );
}
