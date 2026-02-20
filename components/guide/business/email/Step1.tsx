"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Smartphone } from "lucide-react";

export default function Step1() {
    const [sent, setSent] = useState(false);
    const [previewEmail, setPreviewEmail] = useState("customer@safaricom.co.ke");
    const [previewSubject, setPreviewSubject] = useState("Welcome to Infobip Kenya");
    const [previewMessage, setPreviewMessage] = useState("Habari! Thank you for joining our platform. We're excited to help you connect with your customers across Kenya.");

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Send your first email directly from the Infobip portal to verify your account is set up
                correctly. We'll use a Kenyan example to show how your emails will look to customers.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Go to <strong>Channels &amp; Numbers → Email</strong> in the left sidebar.</> },
                    { step: 2, text: <>Click the <strong>Send email</strong> button in the top right.</> },
                    { step: 3, text: <>Fill in the recipient email address — try a Safaricom, Airtel, or your business email.</> },
                    { step: 4, text: <>Enter a subject line and compose your message. Keep it friendly and professional.</> },
                    { step: 5, text: <>Select your sender email or use the default trial address, then click <strong>Send</strong>.</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Interactive Email Composer */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">📧 Try it — compose your test email</p>
                </div>
                <div className="p-4 space-y-3 bg-white">
                    <div>
                        <label className="text-xs font-medium text-gray-600 mb-1 block">To:</label>
                        <input
                            type="email"
                            value={previewEmail}
                            onChange={(e) => setPreviewEmail(e.target.value)}
                            placeholder="customer@example.co.ke"
                            className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600 mb-1 block">Subject:</label>
                        <input
                            type="text"
                            value={previewSubject}
                            onChange={(e) => setPreviewSubject(e.target.value)}
                            placeholder="Your subject line"
                            className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-gray-600 mb-1 block">Message:</label>
                        <textarea
                            value={previewMessage}
                            onChange={(e) => setPreviewMessage(e.target.value)}
                            rows={4}
                            placeholder="Your message here..."
                            className="w-full text-sm border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
                        />
                    </div>
                </div>
            </div>

            {/* Mobile Preview */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
                        <Smartphone size={14} /> How it looks on mobile (Gmail app)
                    </p>
                </div>
                <div className="p-4 bg-gradient-to-b from-gray-50 to-white">
                    {/* Phone mockup */}
                    <div className="max-w-sm mx-auto bg-white rounded-3xl shadow-xl border-8 border-gray-800 overflow-hidden">
                        {/* Phone notch */}
                        <div className="bg-gray-800 h-6 flex items-center justify-center">
                            <div className="w-24 h-4 bg-gray-900 rounded-full"></div>
                        </div>

                        {/* Gmail header */}
                        <div className="bg-white border-b border-gray-200 px-4 py-3">
                            <div className="flex items-center gap-2">
                                <Mail size={20} className="text-red-500" />
                                <span className="text-sm font-semibold">Inbox</span>
                            </div>
                        </div>

                        {/* Email preview */}
                        <div className="bg-white p-4">
                            <div className="flex items-start gap-3 mb-3">
                                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-semibold text-sm shrink-0">
                                    I
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="font-semibold text-sm text-gray-900">Infobip Kenya</span>
                                        <span className="text-xs text-gray-500">now</span>
                                    </div>
                                    <div className="text-xs text-gray-600 mb-1">to me</div>
                                </div>
                            </div>

                            <h3 className="text-base font-semibold text-gray-900 mb-3">{previewSubject}</h3>

                            <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {previewMessage}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tip */}
            <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <span className="text-base">💡</span>
                <p className="text-sm text-amber-800">
                    <strong>Tip for Kenya:</strong> Use your personal email first (Gmail, Yahoo, or corporate email).
                    Many Kenyan businesses use Gmail, so test there to ensure perfect formatting.
                </p>
            </div>

            {/* Trial limits */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Free trial limits</p>
                </div>
                <div className="grid grid-cols-3 divide-x divide-gray-200 text-center">
                    {[
                        { label: "Free email credits", value: "100" },
                        { label: "Max recipients", value: "10" },
                        { label: "Trial validity", value: "60 days" },
                    ].map(({ label, value }) => (
                        <div key={label} className="py-3 px-2">
                            <p className="text-lg font-bold text-gray-800">{value}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Common Kenyan email providers */}
            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-blue-900 mb-2">📱 Popular email providers in Kenya:</p>
                <div className="flex flex-wrap gap-2">
                    {['Gmail', 'Yahoo Mail', 'Outlook', 'Safaricom Email', 'Corporate Email'].map((provider) => (
                        <span key={provider} className="text-xs bg-white border border-blue-200 text-blue-700 rounded-full px-3 py-1">
                            {provider}
                        </span>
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
                {sent ? <><CheckCircle2 size={16} className="text-green-500" /> Email sent!</> : "I've sent my first email"}
            </button>
        </div>
    );
}