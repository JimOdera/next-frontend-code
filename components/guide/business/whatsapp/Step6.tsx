"use client";

import { Radio, Calendar, BarChart3, MousePointer, CheckCircle2 } from "lucide-react";

export default function Step6() {
    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Use Broadcast, our specialized message editor to send all your WhatsApp campaigns. Perfect
                for sending bulk messages to customers in Kenya — from M-Pesa payment reminders to flash sales.
            </p>

            {/* Main features grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <Radio size={20} className="text-green-500 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1">Broadcast for sending one-way messages</h4>
                            <p className="text-xs text-gray-600 leading-relaxed">
                                Send campaigns to thousands of customers at once. Ideal for promotions, announcements,
                                and updates across Kenya.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <Calendar size={20} className="text-blue-500 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1">Plan your campaigns and follow-up</h4>
                            <p className="text-xs text-gray-600 leading-relaxed">
                                Schedule messages for optimal times (peak hours: 8-10 AM, 6-8 PM in Nairobi).
                                Set up automated follow-ups.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <BarChart3 size={20} className="text-purple-500 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1">Track open rates</h4>
                            <p className="text-xs text-gray-600 leading-relaxed">
                                Monitor message delivery and read receipts. WhatsApp in Kenya averages 98% open rates
                                — see your performance in real-time.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                        <MousePointer size={20} className="text-orange-500 shrink-0 mt-0.5" />
                        <div>
                            <h4 className="text-sm font-semibold text-gray-800 mb-1">Track link clicks</h4>
                            <p className="text-xs text-gray-600 leading-relaxed">
                                See which customers clicked your M-Pesa payment links, product pages, or special offers.
                                Measure campaign ROI.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Broadcast workflow */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">How broadcast campaigns work</p>
                </div>
                <div className="p-4">
                    <ol className="space-y-3">
                        {[
                            {
                                step: 1,
                                title: "Select your customer group",
                                text: "Choose from segments like 'VIP Customers in Nairobi' or 'Inactive Users - Last 30 days'"
                            },
                            {
                                step: 2,
                                title: "Pick an approved template",
                                text: "Select from your library of Meta-approved templates (marketing, utility, or authentication)"
                            },
                            {
                                step: 3,
                                title: "Personalize with variables",
                                text: "Add customer names, order IDs, amounts — makes each message feel personal"
                            },
                            {
                                step: 4,
                                title: "Schedule or send now",
                                text: "Send immediately or schedule for peak engagement times in Kenya"
                            },
                            {
                                step: 5,
                                title: "Track performance",
                                text: "Monitor delivery, reads, clicks, and conversions in real-time dashboard"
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
            </div>

            {/* Example campaigns */}
            <div className="border border-green-100 bg-green-50 rounded-lg p-4">
                <p className="text-xs font-semibold text-green-900 mb-3">Popular broadcast campaigns in Kenya:</p>
                <div className="space-y-2">
                    {[
                        { icon: "💰", title: "M-Pesa Payment Reminders", desc: "Send payment links to customers with pending orders" },
                        { icon: "🎉", title: "Flash Sales", desc: "Limited-time offers with countdown timers" },
                        { icon: "📦", title: "Delivery Updates", desc: "Track your package notifications with ETA" },
                        { icon: "🎂", title: "Birthday Greetings", desc: "Personalized messages with special discount codes" },
                    ].map(({ icon, title, desc }) => (
                        <div key={title} className="flex items-start gap-2 bg-white rounded border border-green-200 p-2">
                            <span className="text-lg">{icon}</span>
                            <div>
                                <p className="text-xs font-medium text-green-900">{title}</p>
                                <p className="text-xs text-green-700">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Best practices */}
            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-blue-600 mt-0.5 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-blue-900 mb-2">Best practices for Kenya:</p>
                        <ul className="space-y-1.5 text-xs text-blue-800">
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span><strong>Peak times:</strong> Send between 8-10 AM (morning commute) or 6-8 PM (evening)</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span><strong>Language:</strong> Mix English and Swahili for better engagement (e.g., "Habari! Your order...")</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span><strong>Keep it short:</strong> Mobile users prefer brief messages — get to the point quickly</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-blue-600 mt-0.5">•</span>
                                <span><strong>Include CTAs:</strong> Add M-Pesa payment buttons, "Call Now", or "Track Order" links</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Action button */}
            <button className="w-full bg-green-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-green-700 transition">
                Start Your First Broadcast Campaign
            </button>
        </div>
    );
}