"use client";

import { MessageSquare, Reply, Clock, Zap, DollarSign } from "lucide-react";

export default function Step5() {
    return (
        <div className="space-y-5">
            <p className="text-sm text-gray-600 leading-relaxed">
                Understanding WhatsApp's message types and pricing windows is crucial for managing costs
                and staying compliant. In Kenya, most businesses use utility templates for confirmations
                and free-form messages for support.
            </p>

            {/* Message types */}
            <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Message types (charged per message)
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start gap-3 mb-2">
                            <MessageSquare size={20} className="text-blue-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-sm font-semibold text-gray-800">Template messages</h4>
                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                    Messages that need to be made in advance and sent to Meta for content approval
                                    before you can use them to start or continue chats (utility, authentication, marketing).
                                </p>
                            </div>
                        </div>
                        <div className="bg-blue-50 border border-blue-100 rounded px-3 py-2 mt-3">
                            <p className="text-xs text-blue-800">
                                <strong>Use case:</strong> Order confirmations, OTP codes, promotional offers
                            </p>
                        </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start gap-3 mb-2">
                            <Reply size={20} className="text-green-500 shrink-0 mt-0.5" />
                            <div>
                                <h4 className="text-sm font-semibold text-gray-800">Free-form messages</h4>
                                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                                    Messages that do not need to be previously approved but can only be used to reply
                                    to customer-initiated conversations.
                                </p>
                            </div>
                        </div>
                        <div className="bg-green-50 border border-green-100 rounded px-3 py-2 mt-3">
                            <p className="text-xs text-green-800">
                                <strong>Use case:</strong> Customer support responses, answering questions
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Response window */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-2">
                        <Clock size={14} /> Response window (customer service window)
                    </p>
                </div>
                <div className="p-4 space-y-4">
                    <p className="text-sm text-gray-700 leading-relaxed">
                        A <strong>24-hour window</strong> opens when a customer messages you. During this window, you can send:
                    </p>

                    <div className="space-y-2">
                        <div className="flex items-start gap-3 bg-green-50 border border-green-100 rounded-lg p-3">
                            <Zap size={16} className="text-green-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-green-900">Utility template messages</p>
                                <p className="text-xs text-green-700 mt-0.5">Free of charge ✓</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 bg-blue-50 border border-blue-100 rounded-lg p-3">
                            <DollarSign size={16} className="text-blue-600 mt-0.5 shrink-0" />
                            <div>
                                <p className="text-sm font-medium text-blue-900">Free-form messages, other template messages</p>
                                <p className="text-xs text-blue-700 mt-0.5">Charged per message</p>
                            </div>
                        </div>
                    </div>

                    {/* Visual timeline */}
                    <div className="bg-gray-50 rounded-lg p-4 mt-4">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="flex-1">
                                <div className="h-2 bg-green-200 rounded-full relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-600 rounded-full" style={{ width: '100%' }}></div>
                                </div>
                                <p className="text-xs text-gray-600 mt-1 text-center">24-hour response window</p>
                            </div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>Customer messages →</span>
                            <span>Window closes</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Free entry points */}
            <div className="border border-purple-100 bg-purple-50 rounded-lg p-4">
                <div className="flex items-start gap-3">
                    <Zap size={18} className="text-purple-600 mt-0.5 shrink-0" />
                    <div>
                        <p className="text-sm font-semibold text-purple-900 mb-2">Free entry points</p>
                        <p className="text-xs text-purple-800 leading-relaxed mb-2">
                            If someone contacts you by interacting with a <strong>Click to WhatsApp Ad</strong> or
                            a <strong>Facebook Page Call-to-Action</strong>, an additional <strong>72-hour messaging
                                window</strong> opens after you reply. During this time, you can send any type of
                            template message for free.
                        </p>
                        <p className="text-xs text-purple-700">
                            💡 <strong>Tip:</strong> This is great for running promotions on Facebook/Instagram
                            that lead to WhatsApp conversations.
                        </p>
                    </div>
                </div>
            </div>

            {/* Pricing grid */}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-4 py-2.5 border-b border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Kenya pricing (per conversation)</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="text-left px-4 py-2.5 font-semibold text-gray-700">Conversation Type</th>
                                <th className="text-left px-4 py-2.5 font-semibold text-gray-700">Cost (USD)</th>
                                <th className="text-left px-4 py-2.5 font-semibold text-gray-700">Common Use</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            <tr className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-800">Marketing</td>
                                <td className="px-4 py-3 text-gray-600">$0.0325</td>
                                <td className="px-4 py-3 text-gray-600">Promotions, newsletters</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-800">Utility</td>
                                <td className="px-4 py-3 text-gray-600">$0.0124</td>
                                <td className="px-4 py-3 text-gray-600">Order updates, receipts</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-800">Authentication</td>
                                <td className="px-4 py-3 text-gray-600">$0.0093</td>
                                <td className="px-4 py-3 text-gray-600">OTP codes, verification</td>
                            </tr>
                            <tr className="hover:bg-gray-50">
                                <td className="px-4 py-3 font-medium text-gray-800">Service</td>
                                <td className="px-4 py-3 text-gray-600">$0.0093</td>
                                <td className="px-4 py-3 text-gray-600">Customer support replies</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="bg-amber-50 border-t border-amber-100 px-4 py-3">
                    <p className="text-xs text-amber-800">
                        💰 <strong>Note:</strong> First 1,000 conversations per month are free. Perfect for small businesses in Kenya!
                    </p>
                </div>
            </div>

            {/* Unified inbox */}
            <div className="border border-blue-100 bg-blue-50 rounded-lg p-4">
                <p className="text-sm font-semibold text-blue-900 mb-2">Unified inbox and 2-way messaging</p>
                <p className="text-xs text-blue-800 leading-relaxed mb-2">
                    To set up your own support center, contact center, or helpdesk on WhatsApp, you can
                    subscribe to our <a href="#" className="underline font-medium">team inbox</a>.
                </p>
                <p className="text-xs text-blue-700">
                    Perfect for businesses that need multiple agents handling customer conversations.
                </p>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-3 gap-3">
                <button className="border border-gray-300 text-gray-700 text-sm font-semibold py-3 rounded-lg hover:bg-gray-50 transition">
                    Check pricing
                </button>
                <button className="border border-gray-300 text-gray-700 text-sm font-semibold py-3 rounded-lg hover:bg-gray-50 transition">
                    Add funds
                </button>
                <button className="bg-green-600 text-white text-sm font-semibold py-3 rounded-lg hover:bg-green-700 transition">
                    Continue
                </button>
            </div>
        </div>
    );
}