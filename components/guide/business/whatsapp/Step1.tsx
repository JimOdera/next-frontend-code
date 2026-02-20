"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Smartphone, User, Phone } from "lucide-react";

export default function Step1() {
    const [sent, setSent] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<"text" | "image">("text");

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Send your first WhatsApp message using a pre-approved template. In Kenya, WhatsApp is the
                most popular messaging platform — test with a Safaricom, Airtel, or Telkom number.
            </p>

            {/* Steps */}
            <ol className="space-y-3">
                {[
                    { step: 1, text: <>Go to <strong>Channels → WhatsApp</strong> in the left sidebar.</> },
                    { step: 2, text: <>Click <strong>Send your test message</strong> at the top.</> },
                    { step: 3, text: <>Add a recipient — during free trial, up to 5 verified numbers (254 7XX XXX XXX format).</> },
                    { step: 4, text: <>Enter your sender phone number (the WhatsApp Business number).</> },
                    { step: 5, text: <>Choose between 2 message templates: simple text or image with button.</> },
                    { step: 6, text: <>Click <strong>Send Message</strong> and check your phone!</> },
                ].map(({ step, text }) => (
                    <li key={step} className="flex gap-3 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs flex items-center justify-center font-bold mt-0.5">
                            {step}
                        </span>
                        <span className="leading-relaxed pt-0.5">{text}</span>
                    </li>
                ))}
            </ol>

            {/* Form Mockup */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-green-600" />
                        <h3 className="text-sm font-semibold text-gray-800">Send your test message</h3>
                    </div>
                </div>

                <div className="p-5 space-y-4 bg-white">
                    {/* Recipients */}
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                                Recipients <User size={14} className="text-gray-400" />
                            </label>
                            <span className="text-xs text-gray-500">1/5</span>
                        </div>
                        <div className="border border-gray-300 rounded-lg px-3 py-2 bg-gray-50">
                            <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded px-2 py-1 text-sm">
                                James Nyang'oma
                                <button className="text-gray-400 hover:text-gray-600">×</button>
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">During the free trial, you can add up to 5 verified recipients.</p>
                    </div>

                    {/* Sender Phone */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-1 mb-2">
                            Sender phone number <Phone size={14} className="text-gray-400" />
                        </label>
                        <input
                            type="tel"
                            value="447860099299"
                            disabled
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-gray-50 text-gray-700"
                        />
                    </div>

                    {/* Template Selection */}
                    <div>
                        <label className="text-sm font-medium text-gray-700 mb-2 block">
                            Choose between 2 message templates to test.
                        </label>
                        <p className="text-xs text-gray-600 mb-3">Approved templates is how chats are started on WhatsApp.</p>

                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setSelectedTemplate("text")}
                                className={`border-2 rounded-lg p-4 text-left transition ${selectedTemplate === "text"
                                        ? "border-green-500 bg-green-50"
                                        : "border-gray-200 hover:border-gray-300"
                                    }`}
                            >
                                <p className="text-sm font-semibold text-gray-800 mb-2">Simple text template</p>
                                <div className="bg-white border border-gray-200 rounded p-2 text-xs text-gray-600 space-y-1">
                                    <div className="h-1.5 bg-gray-200 rounded w-full"></div>
                                    <div className="h-1.5 bg-gray-200 rounded w-4/5"></div>
                                    <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
                                </div>
                            </button>

                            <button
                                onClick={() => setSelectedTemplate("image")}
                                className={`border-2 rounded-lg p-4 text-left transition ${selectedTemplate === "image"
                                        ? "border-green-500 bg-green-50"
                                        : "border-gray-200 hover:border-gray-300"
                                    }`}
                            >
                                <p className="text-sm font-semibold text-gray-800 mb-2">Image and button template</p>
                                <div className="bg-white border border-gray-200 rounded p-2 space-y-2">
                                    <div className="bg-orange-100 rounded h-8 flex items-center justify-center">
                                        <MessageCircle size={16} className="text-orange-400" />
                                    </div>
                                    <div className="bg-gray-100 rounded h-4 w-3/4"></div>
                                </div>
                            </button>
                        </div>
                    </div>

                    <button className="w-full bg-gray-200 text-gray-400 text-sm font-semibold py-2.5 rounded-lg cursor-not-allowed">
                        SEND MESSAGE
                    </button>
                </div>
            </div>

            {/* WhatsApp Preview on Phone */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
                        <Smartphone size={14} /> How it appears on WhatsApp
                    </p>
                </div>
                <div className="p-4 bg-gradient-to-b from-gray-50 to-white">
                    {/* Phone mockup */}
                    <div className="max-w-sm mx-auto bg-white rounded-3xl shadow-xl border-8 border-gray-800 overflow-hidden">
                        {/* Phone notch */}
                        <div className="bg-gray-800 h-6 flex items-center justify-center">
                            <div className="w-24 h-4 bg-gray-900 rounded-full"></div>
                        </div>

                        {/* WhatsApp header */}
                        <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                                <MessageCircle size={16} className="text-gray-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-white">447860099299</p>
                                <p className="text-xs text-green-100">Active now</p>
                            </div>
                        </div>

                        {/* Message bubble */}
                        <div className="bg-[#E5DDD5] p-4 min-h-[300px]" style={{
                            backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22%3E%3Cpath d=%22M30 0L60 30L30 60L0 30z%22 fill=%22%23f0f0f0%22 fill-opacity=%220.1%22/%3E%3C/svg%3E')"
                        }}>
                            <div className="bg-white rounded-lg rounded-tl-none shadow-sm p-3 max-w-[85%]">
                                <p className="text-xs text-gray-800 mb-2">
                                    Hi 👋 congratulations on sending your first message. Go ahead and check the delivery report in the next step. Happy testing! 👍
                                </p>
                                <p className="text-[10px] text-gray-400 text-right">14:30</p>
                            </div>
                        </div>

                        {/* WhatsApp input */}
                        <div className="bg-[#F0F0F0] px-2 py-2 flex items-center gap-2">
                            <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-xs text-gray-400">
                                Message
                            </div>
                            <div className="w-8 h-8 rounded-full bg-[#075E54] flex items-center justify-center">
                                <MessageCircle size={16} className="text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kenya tip */}
            <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
                <span className="text-base">💡</span>
                <p className="text-sm text-amber-800">
                    <strong>Tip for Kenya:</strong> Use a local 254 7XX number. Most Kenyans use WhatsApp on
                    Safaricom, Airtel, or Telkom. Test during business hours (8 AM - 6 PM) for best engagement.
                </p>
            </div>

            {/* Trial limits */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Free trial limits</p>
                </div>
                <div className="grid grid-cols-3 divide-x divide-gray-200 text-center">
                    {[
                        { label: "Free messages", value: "250" },
                        { label: "Max recipients", value: "5" },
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
                {sent ? <><CheckCircle2 size={16} className="text-green-500" /> Message sent!</> : "I've sent my first WhatsApp message"}
            </button>
        </div>
    );
}