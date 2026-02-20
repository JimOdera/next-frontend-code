"use client";

import { useState } from "react";
import { CheckCircle2, Facebook, Phone, Building, FileText, AlertCircle } from "lucide-react";

export default function Step3() {
    const [hasAccount, setHasAccount] = useState<boolean | null>(null);

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                To start sending messages on WhatsApp, you need to register a phone number with Meta.
                Part of this process will happen over your Facebook Business Account.
            </p>

            {/* What you'll need */}
            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
                <h4 className="text-sm font-semibold text-blue-900 mb-3">What you'll need to set up WhatsApp</h4>
                <div className="space-y-3">
                    <div className="flex items-start gap-3">
                        <Facebook size={18} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-blue-900">Facebook Business Account with administrator access</p>
                            <p className="text-xs text-blue-700 mt-0.5">If you don't have one, you will be offered an option to create a new account.</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Phone size={18} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-blue-900">Phone number that:</p>
                            <ul className="text-xs text-blue-700 mt-1 space-y-0.5 ml-4 list-disc">
                                <li>Can receive SMS or call</li>
                                <li>Meets <a href="#" className="underline">WhatsApp requirements</a></li>
                                <li>For Kenya: Use a Safaricom, Airtel, or Telkom number (254 7XX XXX XXX)</li>
                            </ul>
                            <p className="text-xs text-blue-700 mt-1">We will guide you through buying a new number if needed.</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <Building size={18} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-blue-900">Information about your business to share with Meta</p>
                            <p className="text-xs text-blue-700 mt-0.5">Company name, address, business category, website (optional)</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <FileText size={18} className="text-blue-600 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-blue-900">Display name that follows <a href="#" className="underline">WhatsApp policies</a></p>
                            <p className="text-xs text-blue-700 mt-0.5">Keep it professional and match your business name (e.g., "Safaricom Care", "Jumia Support")</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Do you have Facebook Business Account */}
            <div className="border border-gray-200 rounded-lg p-4">
                <p className="text-sm font-medium text-gray-800 mb-3">Do you have a Facebook Business Account?</p>
                <div className="flex gap-3">
                    <button
                        onClick={() => setHasAccount(true)}
                        className={`flex-1 border-2 rounded-lg px-4 py-3 text-sm font-medium transition ${hasAccount === true
                                ? "border-green-500 bg-green-50 text-green-700"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                    >
                        Yes, I have one
                    </button>
                    <button
                        onClick={() => setHasAccount(false)}
                        className={`flex-1 border-2 rounded-lg px-4 py-3 text-sm font-medium transition ${hasAccount === false
                                ? "border-green-500 bg-green-50 text-green-700"
                                : "border-gray-200 hover:border-gray-300 text-gray-700"
                            }`}
                    >
                        No, I need to create one
                    </button>
                </div>

                {hasAccount !== null && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        {hasAccount ? (
                            <p className="text-xs text-gray-600">
                                ✓ Great! You'll be prompted to connect your existing Facebook Business Account during setup.
                                Make sure you have admin access.
                            </p>
                        ) : (
                            <p className="text-xs text-gray-600">
                                ✓ No problem! Infobip will guide you through creating a new Facebook Business Account.
                                You'll need basic business info and a Facebook personal account.
                            </p>
                        )}
                    </div>
                )}
            </div>

            {/* Registration steps */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Registration process</p>
                <ol className="space-y-3">
                    {[
                        {
                            step: 1,
                            title: "Connect Facebook Business Account",
                            text: "Link your existing account or create a new one. You'll be redirected to Facebook to authorize."
                        },
                        {
                            step: 2,
                            title: "Verify your phone number",
                            text: "Enter your business WhatsApp number. You'll receive a 6-digit code via SMS or call."
                        },
                        {
                            step: 3,
                            title: "Submit business information",
                            text: "Provide your company details, display name, and business category for Meta approval."
                        },
                        {
                            step: 4,
                            title: "Wait for approval (1-3 days)",
                            text: "Meta reviews your submission. You'll receive an email when approved."
                        },
                    ].map(({ step, title, text }) => (
                        <li key={step} className="flex gap-3">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center font-bold mt-0.5">
                                {step}
                            </span>
                            <div>
                                <p className="text-sm font-medium text-gray-800">{title}</p>
                                <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{text}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>

            {/* Kenya-specific tip */}
            <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <AlertCircle size={18} className="text-amber-600 mt-0.5 shrink-0" />
                <div className="text-sm text-amber-800">
                    <p className="font-semibold mb-1">Important for Kenya:</p>
                    <ul className="space-y-1 text-xs ml-4 list-disc">
                        <li>Use a dedicated business line, not your personal number</li>
                        <li>Safaricom numbers are most common for business WhatsApp in Kenya</li>
                        <li>Keep your number active — WhatsApp will disable inactive numbers after 14 days</li>
                    </ul>
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
                <button className="flex-1 bg-green-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-green-700 transition">
                    Start with WhatsApp
                </button>
                <button className="flex-1 border border-gray-300 text-gray-700 text-sm font-semibold py-3 rounded-lg hover:bg-gray-50 transition">
                    Skip for now
                </button>
            </div>
        </div>
    );
}