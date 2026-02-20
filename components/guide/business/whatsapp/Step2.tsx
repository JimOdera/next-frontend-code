"use client";

import { useState } from "react";

const STATUSES = [
    {
        name: "DELIVERED",
        color: "bg-green-100 text-green-700 border-green-200",
        dot: "bg-green-500",
        desc: "Message delivered to recipient's WhatsApp. Double check mark (✓✓) shown.",
    },
    {
        name: "READ",
        color: "bg-blue-100 text-blue-700 border-blue-200",
        dot: "bg-blue-500",
        desc: "Recipient opened the message. Blue check marks appear in WhatsApp chat.",
    },
    {
        name: "SENT",
        color: "bg-yellow-100 text-yellow-700 border-yellow-200",
        dot: "bg-yellow-500",
        desc: "Message sent to WhatsApp servers but not yet delivered to device.",
    },
    {
        name: "FAILED",
        color: "bg-red-100 text-red-700 border-red-200",
        dot: "bg-red-500",
        desc: "Message failed. Common reasons: number not on WhatsApp, blocked, or invalid format.",
    },
    {
        name: "REJECTED",
        color: "bg-orange-100 text-orange-700 border-orange-200",
        dot: "bg-orange-500",
        desc: "WhatsApp rejected the message. Often due to policy violations or spam content.",
    },
];

export default function Step2() {
    const [active, setActive] = useState<string | null>(null);
    const activeStatus = STATUSES.find((s) => s.name === active);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Track every WhatsApp message with detailed delivery reports. In Kenya, WhatsApp's high
                read rates (avg. 98%) make it perfect for urgent notifications, M-Pesa confirmations, and customer support.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Navigate to <strong>Analyze → Logs &amp; Reports → WhatsApp Logs</strong>.</> },
                    { step: 2, text: <>Filter by date range or search by recipient number (254 7XX XXX XXX).</> },
                    { step: 3, text: <>Click any message row to see the full event timeline: sent → delivered → read.</> },
                    { step: 4, text: <>Monitor failed messages — check if numbers are on WhatsApp or if template was rejected.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center font-bold mt-0.5">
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
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sample delivery report (Kenyan number)</p>
                <div className="bg-gray-900 rounded-lg p-4 text-xs font-mono text-gray-300 space-y-1 leading-relaxed">
                    <div><span className="text-gray-500">messageId  </span><span className="text-blue-300">wamid.HBgNMjU0NzIyMTIzNDU2FQ</span></div>
                    <div><span className="text-gray-500">to         </span><span className="text-white">+254722123456</span></div>
                    <div><span className="text-gray-500">from       </span><span className="text-white">+254700123456</span></div>
                    <div><span className="text-gray-500">template   </span><span className="text-white">order_confirmation</span></div>
                    <div><span className="text-gray-500">sentAt     </span><span className="text-white">2024-06-15T09:00:00+03:00</span></div>
                    <div><span className="text-gray-500">delivered  </span><span className="text-green-400">2024-06-15T09:00:02+03:00</span></div>
                    <div><span className="text-gray-500">read       </span><span className="text-blue-400">2024-06-15T09:02:15+03:00</span></div>
                    <div><span className="text-gray-500">status     </span><span className="text-green-400">READ</span></div>
                </div>
            </div>

            {/* Kenya insights */}
            <div className="border border-green-100 bg-green-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-green-900 mb-2">🇰🇪 WhatsApp in Kenya:</p>
                <ul className="space-y-1.5 text-xs text-green-800">
                    <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>98% read rate:</strong> Highest engagement channel — perfect for urgent alerts</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>Peak hours:</strong> 7-9 AM, 12-2 PM, 6-9 PM (matches commute & lunch breaks)</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-green-600 mt-0.5">•</span>
                        <span><strong>Use cases:</strong> M-Pesa receipts, order updates, appointment reminders, customer support</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}