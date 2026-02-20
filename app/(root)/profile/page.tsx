'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
    Camera,
    ChevronDown,
    Edit2,
    Info,
    ArrowLeft,
    ExternalLink,
} from 'lucide-react';

// ─── Dev Config ───────────────────────────────────────────────────────────────
// Set to `true` to enable a tab for development, or `false` to keep it disabled.
// Once a tab is ready for production, move it to the `PRODUCTION_ENABLED` set below.
const DEV_ENABLED_TABS: Record<string, boolean> = {
    'Queues': false,
    'Capacity': false,
    'Call Wrap-Up': false,
    'Performance': false,
    'Utilization': false,
};

// Tabs listed here are permanently enabled (no dev flag needed).
const PRODUCTION_ENABLED_TABS = new Set(['User details']);
// ─────────────────────────────────────────────────────────────────────────────

// ─── Constants ────────────────────────────────────────────────────────────────
const STATUS_OPTIONS = [
    { label: "Available", color: "bg-green-500" },
    { label: "Away", color: "bg-orange-400" },
    { label: "Busy", color: "bg-red-500" },
    { label: "Offline", color: "bg-gray-400" },
];

const TABS = [
    'User details',
    'Queues',
    'Capacity',
    'Call Wrap-Up',
    'Performance',
    'Utilization',
];

const isTabEnabled = (tab: string) =>
    PRODUCTION_ENABLED_TABS.has(tab) || DEV_ENABLED_TABS[tab] === true;

// ─── Profile Component ────────────────────────────────────────────────────────
const Profile = () => {
    const [editingName, setEditingName] = useState(false);
    const [editingTitle, setEditingTitle] = useState(false);
    const [name, setName] = useState("James Nyang'oma");
    const [title, setTitle] = useState("");
    const [status, setStatus] = useState("Busy");
    const [statusDropdownOpen, setStatusDropdownOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(0);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const titleInputRef = useRef<HTMLInputElement>(null);
    const statusDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (editingName && nameInputRef.current) nameInputRef.current.focus();
    }, [editingName]);

    useEffect(() => {
        if (editingTitle && titleInputRef.current) titleInputRef.current.focus();
    }, [editingTitle]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (statusDropdownRef.current && !statusDropdownRef.current.contains(event.target as Node)) {
                setStatusDropdownOpen(false);
            }
        };
        if (statusDropdownOpen) document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [statusDropdownOpen]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, setter: (value: boolean) => void) => {
        if (e.key === 'Enter' || e.key === 'Escape') setter(false);
    };

    const currentStatusColor = STATUS_OPTIONS.find((opt) => opt.label === status)?.color;

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-6">
            {/* Back Button */}
            <div className="mb-6">
                <a
                    href="/"
                    className="inline-flex items-center gap-2 text-[#00A0B0] text-sm font-medium hover:text-[#008A98] transition-colors group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    BACK
                </a>
            </div>

            {/* Profile Cards Row */}
            <div className="flex flex-col md:flex-row gap-6">
                {/* Left Profile Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 w-full md:w-[380px] p-6 flex flex-col items-center">
                    {/* Avatar */}
                    <div className="relative">
                        <div className="h-24 w-24 rounded-full flex items-center justify-center bg-gradient-to-br from-orange-100/50 to-orange-50/50 text-orange-600 border border-orange-200/50 text-2xl font-semibold select-none">
                            JN
                        </div>
                        <button
                            className="absolute bottom-0 right-0 bg-white rounded-full border border-gray-300 p-1.5 hover:bg-gray-50 hover:shadow-md transition-all duration-200"
                            title="Upload photo"
                            aria-label="Upload photo"
                            type="button"
                            style={{ transform: "translate(25%, 25%)" }}
                        >
                            <Camera className="w-4 h-4 text-gray-500" />
                        </button>
                    </div>

                    {/* Status Dropdown */}
                    <div className="relative flex items-center mt-4 w-full" ref={statusDropdownRef}>
                        <button
                            type="button"
                            className="flex items-center space-x-2 text-gray-600 w-full focus:outline-none hover:text-gray-800 transition-colors"
                            onClick={() => setStatusDropdownOpen((prev) => !prev)}
                            aria-haspopup="listbox"
                            aria-expanded={statusDropdownOpen}
                        >
                            <span className={`h-2 w-2 rounded-full ${currentStatusColor} inline-block`} />
                            <span className="text-sm font-medium">{status}</span>
                            <ChevronDown className={`w-4 h-4 ml-auto text-gray-400 transition-transform duration-200 ${statusDropdownOpen ? 'rotate-180' : ''}`} />
                        </button>

                        {statusDropdownOpen && (
                            <div className="absolute left-0 top-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10 w-full overflow-hidden">
                                <ul tabIndex={-1} role="listbox" className="py-1">
                                    {STATUS_OPTIONS.map((option) => (
                                        <li
                                            key={option.label}
                                            role="option"
                                            aria-selected={status === option.label}
                                            className={`flex items-center px-3 py-2 cursor-pointer hover:bg-gray-50 transition-colors ${status === option.label ? "bg-gray-50" : ""}`}
                                            onClick={() => {
                                                setStatus(option.label);
                                                setStatusDropdownOpen(false);
                                            }}
                                        >
                                            <span className={`h-2 w-2 rounded-full ${option.color} inline-block mr-2.5`} />
                                            <span className="text-sm text-gray-700">{option.label}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>

                    {/* Name Editor */}
                    <div className="flex items-center mt-4 w-full justify-center">
                        {editingName ? (
                            <input
                                ref={nameInputRef}
                                className="text-lg font-semibold text-gray-900 border-b border-gray-300 bg-transparent focus:outline-none focus:border-[#00A0B0] px-1 w-full text-center"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                onBlur={() => setEditingName(false)}
                                onKeyDown={(e) => handleKeyDown(e, setEditingName)}
                                aria-label="Edit name"
                                maxLength={40}
                            />
                        ) : (
                            <div className="flex items-center gap-2">
                                <span className="text-lg font-semibold text-gray-900">{name}</span>
                                <button
                                    type="button"
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                    title="Edit name"
                                    aria-label="Edit name"
                                    onClick={() => setEditingName(true)}
                                >
                                    <Edit2 className="w-4 h-4" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Title Editor */}
                    <div className="flex items-center mt-1 w-full justify-center">
                        {editingTitle ? (
                            <input
                                ref={titleInputRef}
                                className="text-sm text-gray-600 border-b border-gray-300 bg-transparent focus:outline-none focus:border-[#00A0B0] px-1 w-full text-center"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                onBlur={() => setEditingTitle(false)}
                                onKeyDown={(e) => handleKeyDown(e, setEditingTitle)}
                                aria-label="Edit title"
                                maxLength={40}
                                placeholder="Enter title"
                            />
                        ) : (
                            <div className="flex items-center gap-1.5">
                                <span className={`text-sm ${title ? "text-gray-600" : "text-gray-400"}`}>
                                    {title || "Enter title"}
                                </span>
                                <button
                                    type="button"
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                    title="Edit title"
                                    aria-label="Edit title"
                                    onClick={() => setEditingTitle(true)}
                                >
                                    <Edit2 className="w-3 h-3" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Agent Profile Card */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 w-full p-6">
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-2 text-gray-700 font-medium">
                            Agent profile
                            <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <div className="text-right">
                            <div className="text-xs font-semibold text-gray-900 mb-1">ENABLED</div>
                            <div className="text-xs text-gray-500">26/09/2024 at 05:04 PM</div>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex items-center gap-2 text-gray-700 font-medium mb-3">
                            Workload
                            <Info className="w-4 h-4 text-gray-400" />
                        </div>
                        <div className="flex flex-wrap gap-6 text-sm">
                            <div>
                                <span className="font-semibold text-gray-900">0/3</span>
                                <span className="ml-2 text-gray-500">Live chat</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">0/5</span>
                                <span className="ml-2 text-gray-500">Email</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">0/10</span>
                                <span className="ml-2 text-gray-500">Instant messaging</span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <div className="text-gray-700 font-medium mb-3">Account information</div>
                        <div className="flex flex-wrap gap-6 text-sm">
                            <div>
                                <span className="font-semibold text-gray-900">19/02/2026</span>
                                <span className="ml-2 text-gray-500">Last login</span>
                            </div>
                            <div>
                                <span className="font-semibold text-gray-900">26/09/2024</span>
                                <span className="ml-2 text-gray-500">Last password change</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200">
                <div className="flex gap-8 overflow-x-auto overflow-y-hidden">
                    {TABS.map((tab, idx) => {
                        const enabled = isTabEnabled(tab);
                        const isActive = activeTab === idx && enabled;

                        return (
                            <button
                                key={tab}
                                onClick={() => enabled && setActiveTab(idx)}
                                disabled={!enabled}
                                title={!enabled ? 'Coming soon' : undefined}
                                className={`pb-3 text-sm font-medium relative whitespace-nowrap transition-colors
                                    ${isActive ? 'text-gray-900' : ''}
                                    ${enabled && !isActive ? 'text-gray-500 hover:text-gray-700' : ''}
                                    ${!enabled ? 'text-gray-300 cursor-not-allowed' : 'cursor-pointer'}
                                `}
                                type="button"
                                aria-disabled={!enabled}
                            >
                                {tab}
                                {isActive && (
                                    <span className="absolute left-0 right-0 -bottom-[1px] h-0.5 bg-orange-500" />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Tab Content - User Details */}
            {activeTab === 0 && (
                <div className="space-y-6">
                    {/* Info Banner */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                        <div className="text-sm text-gray-700">
                            Change the details for the user in their user profile. Go to{' '}
                            <a href="#" className="text-blue-600 font-medium hover:text-blue-700 inline-flex items-center gap-1">
                                Users and Teams
                                <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">First name</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value="James"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">Last name</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value="Nyang'oma"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">Username</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value="james.nyangoma4"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">Email</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value="james.nyangoma4@gmail.com"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">Mobile number</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value=""
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-600 mb-2">Time zone</label>
                                <input
                                    className="w-full rounded-md bg-gray-50 border border-gray-200 px-3 py-2 text-sm text-gray-400"
                                    disabled
                                    value=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Profile;