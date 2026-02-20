"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function Step1() {
    const [sent, setSent] = useState(false);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Send your first SMS directly from the Infobip portal — no code needed. This confirms
                your account is active and your free trial credits are ready to use.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Go to <strong>Channels &amp; Numbers → SMS</strong> in the left sidebar.</> },
                    { step: 2, text: <>Click the <strong>Send message</strong> button in the top right corner.</> },
                    { step: 3, text: <>Enter a destination number in international format, e.g. <code className="bg-gray-100 text-gray-700 px-1.5 py-0.5 rounded text-xs">+447700900000</code>.</> },
                    { step: 4, text: <>Type a short message in the text field and click <strong>Send</strong>.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Tip */}
            <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <span className="text-base">💡</span>
                <p className="text-sm text-amber-800">
                    <strong>Tip:</strong> Use your own mobile number for the first test — you'll get instant
                    confirmation when it arrives.
                </p>
            </div>

            {/* What counts as a free message */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Free trial limits</p>
                </div>
                <div className="grid grid-cols-3 divide-x divide-gray-200 text-center">
                    {[
                        { label: "Free SMS credits", value: "20" },
                        { label: "Max destinations", value: "5" },
                        { label: "Trial validity", value: "60 days" },
                    ].map(({ label, value }) => (
                        <div key={label} className="py-3 px-2">
                            <p className="text-lg font-bold text-gray-800">{value}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mark as done */}
            <button
                onClick={() => setSent(true)}
                disabled={sent}
                className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium border transition
                    ${sent
                        ? "bg-green-50 border-green-300 text-green-700 cursor-default"
                        : "bg-white border-gray-300 text-gray-700 hover:bg-gray-50"
                    }`}
            >
                {sent ? <><CheckCircle2 size={16} className="text-green-500" /> Message sent!</> : "I've sent my first message"}
            </button>
        </div>
    );
}
