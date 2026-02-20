"use client";

import { useState } from "react";

const AUTH_RECORDS = [
    {
        type: "SPF",
        purpose: "Verify sender IP",
        example: "v=spf1 include:_spf.infobip.com ~all",
        impact: "Required for delivery",
        color: "bg-red-50 border-red-200 text-red-700"
    },
    {
        type: "DKIM",
        purpose: "Sign message integrity",
        example: "v=DKIM1; k=rsa; p=MIGfMA0GCSqG...",
        impact: "Required for delivery",
        color: "bg-red-50 border-red-200 text-red-700"
    },
    {
        type: "DMARC",
        purpose: "Set policy for failures",
        example: "v=DMARC1; p=quarantine; rua=mailto:...",
        impact: "Recommended",
        color: "bg-yellow-50 border-yellow-200 text-yellow-700"
    },
];

export default function Step3() {
    const [domain, setDomain] = useState("");

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Before sending to real customers, you must authenticate your sending domain with DNS
                records. This proves you own the domain and dramatically improves deliverability by
                preventing your emails from landing in spam.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Go to <strong>Channels &amp; Numbers → Email → Domain Management</strong>.</> },
                    { step: 2, text: <>Click <strong>Add Domain</strong> and enter your sending domain (e.g. <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">yourdomain.com</code>).</> },
                    { step: 3, text: <>Copy the SPF, DKIM, and DMARC records provided by Infobip.</> },
                    { step: 4, text: <>Add these records to your domain's DNS settings (usually via your domain registrar).</> },
                    { step: 5, text: <>Return to Infobip and click <strong>Verify</strong> — it may take up to 48 hours to propagate.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* DNS records explanation */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Required DNS records</p>
                <div className="space-y-2">
                    {AUTH_RECORDS.map((record) => (
                        <div key={record.type} className={`border rounded-lg p-3 ${record.color}`}>
                            <div className="flex items-center justify-between mb-1">
                                <span className="font-semibold text-sm">{record.type}</span>
                                <span className="text-xs font-medium">{record.impact}</span>
                            </div>
                            <p className="text-xs mb-2">{record.purpose}</p>
                            <code className="block text-xs bg-white/50 rounded px-2 py-1 overflow-x-auto">
                                {record.example}
                            </code>
                        </div>
                    ))}
                </div>
            </div>

            {/* Domain checker */}
            <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Check your domain status</p>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Enter your domain..."
                        value={domain}
                        onChange={(e) => setDomain(e.target.value)}
                        className="flex-1 text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition">
                        Verify DNS
                    </button>
                </div>
            </div>

            <a href="#" className="inline-flex items-center gap-1 text-sm text-blue-600 font-medium hover:underline">
                Full domain authentication guide →
            </a>
        </div>
    );
}