"use client";

import { useState } from "react";
import { MessageSquare, Image, Video, FileText, MapPin, Phone as PhoneIcon, ExternalLink, Clock } from "lucide-react";

export default function Step4() {
    const [selectedType, setSelectedType] = useState<"marketing" | "utility" | "authentication">("utility");

    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Businesses can start a conversation by sending a message template that needs to be approved
                by WhatsApp. We have a template editor you can use to create any marketing, utility, or
                authentication message you might need and send it for approval (takes up to 48 hours).
            </p>

            {/* Template types */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Choose template category</p>
                <div className="grid grid-cols-3 gap-3">
                    {[
                        { type: "utility", label: "Utility", desc: "Order updates, receipts, account alerts", color: "blue" },
                        { type: "marketing", label: "Marketing", desc: "Promotions, offers, newsletters", color: "purple" },
                        { type: "authentication", label: "Authentication", desc: "OTP codes, verification", color: "green" },
                    ].map(({ type, label, desc, color }) => (
                        <button
                            key={type}
                            onClick={() => setSelectedType(type as any)}
                            className={`border-2 rounded-lg p-3 text-left transition ${selectedType === type
                                    ? `border-${color}-500 bg-${color}-50`
                                    : "border-gray-200 hover:border-gray-300"
                                }`}
                        >
                            <p className="text-sm font-semibold text-gray-800 mb-1">{label}</p>
                            <p className="text-xs text-gray-600">{desc}</p>
                        </button>
                    ))}
                </div>
            </div>

            {/* Template editor features */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">In the template editor, you can add:</p>
                </div>
                <div className="p-4 space-y-3">
                    <div className="flex items-start gap-3">
                        <MessageSquare size={18} className="text-blue-500 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-gray-800">Placeholders (called parameters in WhatsApp)</p>
                            <p className="text-xs text-gray-600 mt-0.5">Personalize content like {`{{customer_name}}`}, {`{{order_id}}`}, {`{{amount}}`}</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="flex gap-1 mt-0.5 shrink-0">
                            <Image size={16} className="text-purple-500" />
                            <Video size={16} className="text-purple-500" />
                            <FileText size={16} className="text-purple-500" />
                            <MapPin size={16} className="text-purple-500" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-800">Media attachments</p>
                            <p className="text-xs text-gray-600 mt-0.5">Add image, video, document, or location</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <PhoneIcon size={18} className="text-green-500 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-gray-800">3 types of buttons</p>
                            <p className="text-xs text-gray-600 mt-0.5">Quick reply, call button, click to URL (e.g., M-Pesa payment link)</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <FileText size={18} className="text-orange-500 mt-0.5 shrink-0" />
                        <div>
                            <p className="text-sm font-medium text-gray-800">Headers and footers</p>
                            <p className="text-xs text-gray-600 mt-0.5">Add text or media headers, and optional footer text</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Template example */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Example: Order confirmation template (Kenya)</p>
                </div>
                <div className="p-4 bg-[#E5DDD5]" style={{
                    backgroundImage: "url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22%3E%3Cpath d=%22M30 0L60 30L30 60L0 30z%22 fill=%22%23f0f0f0%22 fill-opacity=%220.1%22/%3E%3C/svg%3E')"
                }}>
                    <div className="bg-white rounded-lg rounded-tl-none shadow-sm max-w-xs">
                        {/* Header */}
                        <div className="bg-blue-500 rounded-t-lg p-3 text-white">
                            <p className="text-sm font-semibold">✓ Order Confirmed</p>
                        </div>

                        {/* Body */}
                        <div className="p-3">
                            <p className="text-xs text-gray-800 leading-relaxed">
                                Hi <strong>John</strong>,
                                <br /><br />
                                Your order <strong>#ORD-12345</strong> has been confirmed!
                                <br /><br />
                                Amount: <strong>KES 2,450</strong>
                                <br />
                                Estimated delivery: <strong>Feb 20, 2024</strong>
                                <br /><br />
                                Track your order or contact support if you have questions.
                            </p>
                        </div>

                        {/* Buttons */}
                        <div className="border-t border-gray-100">
                            <button className="w-full text-center text-xs text-blue-600 font-medium py-2.5 hover:bg-gray-50">
                                Track Order
                            </button>
                            <div className="border-t border-gray-100"></div>
                            <button className="w-full text-center text-xs text-blue-600 font-medium py-2.5 hover:bg-gray-50">
                                📞 Call Support
                            </button>
                        </div>

                        {/* Footer */}
                        <div className="px-3 pb-3 pt-2">
                            <p className="text-[10px] text-gray-400">Jumia Kenya • Always here to help</p>
                        </div>

                        <p className="text-[10px] text-gray-400 text-right px-3 pb-2">14:30</p>
                    </div>
                </div>
            </div>

            {/* Template approval */}
            <div className="border border-amber-100 bg-amber-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <Clock size={18} className="text-amber-600 mt-0.5 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-amber-900 mb-1">Template approval</p>
                        <p className="text-xs text-amber-800 leading-relaxed mb-2">
                            When you submit a message template for approval, you'll need to wait for 24 hours to see
                            if Meta approves it. In case Meta doesn't approve your template, they won't tell you why.
                            So it's best to follow <a href="#" className="underline font-medium">message template best practices</a>.
                        </p>
                        <div className="space-y-1 text-xs text-amber-800 ml-4">
                            <p>✓ Keep messages clear and avoid promotional language in utility templates</p>
                            <p>✓ Don't use all caps or excessive punctuation</p>
                            <p>✓ Ensure placeholders make sense (e.g., don't put {`{{name}}`} in a date field)</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kenya examples */}
            <div className="border border-green-100 bg-green-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-green-900 mb-2">Popular template use cases in Kenya:</p>
                <ul className="space-y-1 text-xs text-green-800 ml-4 list-disc">
                    <li><strong>M-Pesa receipts:</strong> "Payment of KES {`{{amount}}`} received from {`{{phone}}`}"</li>
                    <li><strong>Delivery updates:</strong> "Your package is out for delivery to {`{{location}}`}"</li>
                    <li><strong>Appointment reminders:</strong> "Reminder: Your appointment at {`{{time}}`} tomorrow"</li>
                    <li><strong>OTP codes:</strong> "Your verification code is {`{{code}}`}. Valid for 5 minutes."</li>
                </ul>
            </div>

            {/* Action button */}
            <button className="w-full bg-green-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2">
                Continue <ExternalLink size={16} />
            </button>
        </div>
    );
}