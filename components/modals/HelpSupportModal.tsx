'use client';

import React, { useState } from 'react';
import { X, HelpCircle, MessageSquare, Send, Search } from 'lucide-react';

interface HelpSupportModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const HELP_SECTIONS = [
    {
        title: "Getting Started",
        items: [
            { label: "Quick Start Guide", href: "/guide" },
            { label: "Video Tutorials", href: "#" },
            { label: "System Requirements", href: "#" },
        ]
    },
    {
        title: "Features",
        items: [
            { label: "Campaigns Management", href: "#" },
            { label: "Customer Groups", href: "#" },
            { label: "API Documentation", href: "#" },
            { label: "Reporting & Analytics", href: "#" },
        ]
    },
    {
        title: "Support",
        items: [
            { label: "Contact Support", href: "#" },
            { label: "FAQs", href: "#" },
            { label: "Community Forum", href: "#" },
        ]
    }
];

const HelpSupportModal: React.FC<HelpSupportModalProps> = ({ isOpen, onClose }) => {
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <div
            className={`
                fixed top-0 right-0 h-full w-full md:w-[480px] bg-white shadow-2xl z-50
                transform transition-transform duration-300 ease-in-out
                ${isOpen ? "translate-x-0" : "translate-x-full"}
                hidden md:block
            `}
        >
            <div className="h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 flex-shrink-0">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <HelpCircle className="text-blue-600" size={20} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Help & Support</h2>
                            <p className="text-xs text-gray-500">Find answers and get assistance</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100 transition"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Search */}
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search help articles..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-2 gap-3">
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition text-left">
                            <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center mb-2">
                                <MessageSquare className="text-green-600" size={16} />
                            </div>
                            <p className="text-sm font-medium text-gray-900">Live Chat</p>
                            <p className="text-xs text-gray-500 mt-0.5">Chat with support</p>
                        </button>
                        <button className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition text-left">
                            <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center mb-2">
                                <Send className="text-purple-600" size={16} />
                            </div>
                            <p className="text-sm font-medium text-gray-900">Email Us</p>
                            <p className="text-xs text-gray-500 mt-0.5">support@nano.com</p>
                        </button>
                    </div>

                    {/* Help Sections */}
                    {HELP_SECTIONS.map((section) => (
                        <div key={section.title}>
                            <h3 className="text-sm font-semibold text-gray-900 mb-3">{section.title}</h3>
                            <div className="space-y-1">
                                {section.items.map((item) => (
                                    <a
                                        key={item.label}
                                        href={item.href}
                                        className="block px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition"
                                    >
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>
                    ))}

                    {/* Contact Info */}
                    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Need more help?</h4>
                        <p className="text-xs text-gray-600 mb-3">Our support team is available 24/7</p>
                        <div className="space-y-2 text-xs text-gray-600">
                            <div className="flex items-center gap-2">
                                <span className="font-medium">Phone:</span>
                                <span>+254 700 000 000</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-medium">Email:</span>
                                <span>support@nano.com</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
};

export default HelpSupportModal;