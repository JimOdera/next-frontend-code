"use client";

import { useState } from "react";

const COUNTRIES = [
    { country: "🇺🇸 United States", requirement: "10DLC registration", type: "Long code", notes: "Required for A2P messaging" },
    { country: "🇬🇧 United Kingdom", requirement: "Sender ID pre-approval", type: "Alphanumeric", notes: "Approved per operator" },
    { country: "🇮🇳 India", requirement: "DLT registration + templates", type: "6-char Sender ID", notes: "Mandatory TRAI compliance" },
    { country: "🇦🇺 Australia", requirement: "None (best effort)", type: "Long code / short code", notes: "Shared short codes available" },
    { country: "🇩🇪 Germany", requirement: "Sender ID registration", type: "Alphanumeric", notes: "Applied per network" },
    { country: "🇿🇦 South Africa", requirement: "None (best effort)", type: "Long code", notes: "Delivery subject to network" },
];

export default function Step3() {
    const [search, setSearch] = useState("");

    const filtered = COUNTRIES.filter((c) =>
        c.country.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                SMS regulations vary significantly by country. Before sending to real customers you
                need the correct sender type and — in some regions — a formal registration. Use the
                table below to check your target market.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Go to <strong>Channels &amp; Numbers → Numbers</strong> and click <strong>Buy number</strong>.</> },
                    { step: 2, text: <>Select your target country and choose the number type that matches the table below.</> },
                    { step: 3, text: <>If registration is required, follow the on-screen form or contact Infobip support to begin the process.</> },
                    { step: 4, text: <>Once approved, set the number as the <strong>default sender</strong> for your SMS channel.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Country table */}
            <div>
                <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Country requirements</p>
                    <input
                        type="text"
                        placeholder="Filter country..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="text-xs border border-gray-200 rounded-lg px-3 py-1.5 w-36 focus:outline-none focus:ring-1 focus:ring-blue-400"
                    />
                </div>
                <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <table className="w-full text-xs">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-200">
                                <th className="text-left px-3 py-2.5 text-gray-500 font-semibold">Country</th>
                                <th className="text-left px-3 py-2.5 text-gray-500 font-semibold">Requirement</th>
                                <th className="text-left px-3 py-2.5 text-gray-500 font-semibold hidden sm:table-cell">Notes</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filtered.map((c) => (
                                <tr key={c.country} className="hover:bg-gray-50">
                                    <td className="px-3 py-2.5 font-medium text-gray-700">{c.country}</td>
                                    <td className="px-3 py-2.5">
                                        <span className="inline-block bg-blue-50 text-blue-700 border border-blue-100 rounded px-1.5 py-0.5">
                                            {c.requirement}
                                        </span>
                                    </td>
                                    <td className="px-3 py-2.5 text-gray-500 hidden sm:table-cell">{c.notes}</td>
                                </tr>
                            ))}
                            {filtered.length === 0 && (
                                <tr>
                                    <td colSpan={3} className="px-3 py-4 text-center text-gray-400">
                                        No match — <a href="#" className="text-blue-600 underline">view full country guide</a>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <a href="#" className="inline-flex items-center gap-1 text-sm text-blue-600 font-medium hover:underline">
                Full country regulations guide →
            </a>
        </div>
    );
}
