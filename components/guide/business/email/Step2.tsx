"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";

const STATUSES = [
    {
        name: "DELIVERED",
        color: "bg-green-100 text-green-700 border-green-200",
        dot: "bg-green-500",
        desc: "Email successfully delivered to recipient's inbox (Safaricom, Gmail, etc.).",
    },
    {
        name: "OPENED",
        color: "bg-blue-100 text-blue-700 border-blue-200",
        dot: "bg-blue-500",
        desc: "Recipient opened the email. Common on mobile devices in Kenya.",
    },
    {
        name: "CLICKED",
        color: "bg-purple-100 text-purple-700 border-purple-200",
        dot: "bg-purple-500",
        desc: "Recipient clicked a link — track conversions to M-Pesa, product pages, etc.",
    },
    {
        name: "BOUNCED",
        color: "bg-red-100 text-red-700 border-red-200",
        dot: "bg-red-500",
        desc: "Email rejected. Often due to full inbox or invalid @safaricom.co.ke addresses.",
    },
    {
        name: "COMPLAINED",
        color: "bg-orange-100 text-orange-700 border-orange-200",
        dot: "bg-orange-500",
        desc: "Marked as spam. Hurts sender reputation — avoid promotional language.",
    },
    {
        name: "UNSUBSCRIBED",
        color: "bg-gray-100 text-gray-600 border-gray-200",
        dot: "bg-gray-400",
        desc: "Recipient opted out. Required by law in Kenya — always include unsubscribe.",
    },
];

export default function Step2() {
    const [active, setActive] = useState<string | null>(null);
    const activeStatus = STATUSES.find((s) => s.name === active);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Track your email performance with detailed reports. In Kenya, mobile email opens are common —
                monitor delivery rates, engagement, and bounce patterns to optimize your campaigns.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Navigate to <strong>Analyze → Logs &amp; Reports → Email Reports</strong>.</> },
                    { step: 2, text: <>Use the <strong>date range picker</strong> or filter by recipient address.</> },
                    { step: 3, text: <>Click any email row to see full timeline — delivery, opens (often on mobile), and clicks.</> },
                    { step: 4, text: <>Monitor bounce rates — high bounces to @safaricom.co.ke or corporate domains may indicate list quality issues.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Visual Dashboard Preview */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200 flex items-center gap-2">
                    <BarChart3 size={14} className="text-gray-500" />
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Campaign performance dashboard</p>
                </div>
                <div className="p-4 bg-white">
                    {/* Mock metrics */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                        {[
                            { label: "Sent", value: "2,450", color: "text-gray-700" },
                            { label: "Delivered", value: "2,389", color: "text-green-600", percent: "97.5%" },
                            { label: "Opened", value: "1,844", color: "text-blue-600", percent: "77.2%" },
                            { label: "Clicked", value: "412", color: "text-purple-600", percent: "22.3%" },
                        ].map((metric) => (
                            <div key={metric.label} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                                <p className="text-xs text-gray-500 mb-1">{metric.label}</p>
                                <p className={`text-lg font-bold ${metric.color}`}>{metric.value}</p>
                                {metric.percent && <p className="text-xs text-gray-500 mt-0.5">{metric.percent}</p>}
                            </div>
                        ))}
                    </div>

                    {/* Visual bar chart */}
                    <div className="space-y-2">
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-600 w-20">Delivered</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                                <div className="bg-green-500 h-full rounded-full flex items-center justify-end pr-2" style={{ width: '97.5%' }}>
                                    <span className="text-xs font-semibold text-white">97.5%</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-600 w-20">Opened</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                                <div className="bg-blue-500 h-full rounded-full flex items-center justify-end pr-2" style={{ width: '77.2%' }}>
                                    <span className="text-xs font-semibold text-white">77.2%</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-gray-600 w-20">Clicked</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                                <div className="bg-purple-500 h-full rounded-full flex items-center justify-end pr-2" style={{ width: '22.3%' }}>
                                    <span className="text-xs font-semibold text-white">22.3%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Interactive status explorer */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Email statuses — tap to learn more</p>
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

            {/* Kenya-specific insights */}
            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-blue-900 mb-2">🇰🇪 Kenya email insights:</p>
                <ul className="space-y-1.5 text-xs text-blue-800">
                    <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">•</span>
                        <span><strong>Mobile opens dominate:</strong> 78% of Kenyan users check email on smartphones</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">•</span>
                        <span><strong>Peak times:</strong> 8-10 AM and 6-8 PM (commute hours in Nairobi)</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-blue-600 mt-0.5">•</span>
                        <span><strong>M-Pesa links:</strong> Include STK push or Paybill for instant payments</span>
                    </li>
                </ul>
            </div>

            {/* Sample report entry */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sample delivery report (Kenyan recipient)</p>
                <div className="bg-gray-900 rounded-lg p-4 text-xs font-mono text-gray-300 space-y-1 leading-relaxed">
                    <div><span className="text-gray-500">messageId  </span><span className="text-blue-300">8f2a1b3c-5d6e-4f7a-9b8c-1d2e3f4a5b6c</span></div>
                    <div><span className="text-gray-500">to         </span><span className="text-white">customer@safaricom.co.ke</span></div>
                    <div><span className="text-gray-500">from       </span><span className="text-white">hello@yourcompany.co.ke</span></div>
                    <div><span className="text-gray-500">subject    </span><span className="text-white">Lipa na M-Pesa - Special Offer</span></div>
                    <div><span className="text-gray-500">sentAt     </span><span className="text-white">2024-06-15T08:30:00+03:00</span></div>
                    <div><span className="text-gray-500">status     </span><span className="text-green-400">DELIVERED</span></div>
                    <div><span className="text-gray-500">opened     </span><span className="text-blue-400">Yes (2024-06-15T08:45:18 - Mobile)</span></div>
                    <div><span className="text-gray-500">clicked    </span><span className="text-purple-400">Yes (M-Pesa payment link)</span></div>
                    <div><span className="text-gray-500">device     </span><span className="text-white">Android (Gmail app)</span></div>
                </div>
            </div>
        </div>
    );
}