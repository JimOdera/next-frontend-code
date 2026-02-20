'use client';

import { FeedbackSVG } from '@/components/SVG';
import { Send, Smile, Webhook, CheckCircle, Clock, XCircle } from 'lucide-react';
import React, { useState } from 'react'
import DataTable from '@/components/DataTable';
import Dashboard from '@/components/charts/DashboardChart';

const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
};

const DashboardPage = () => {

    const stats = [
        { id: 1, label: 'Total Campaigns', value: 5000000, icon: <FeedbackSVG />, iconClass: 'transform scale-x-[-1] text-gray-700' },
        { id: 2, label: 'Messages Sent', value: 2500000, icon: <Send strokeWidth={1.25} />, iconClass: 'text-gray-700' },
        { id: 3, label: 'Subscribers', value: 15000000, icon: <Smile strokeWidth={1.25} />, iconClass: 'text-gray-700' },
        { id: 4, label: 'Total API Requests', value: 7000, icon: <Webhook strokeWidth={1.25} />, iconClass: 'text-gray-700' },
    ]

    const campaignStatusStyles: Record<string, string> = {
        Active: 'bg-emerald-100 text-emerald-700',
        Scheduled: 'bg-blue-100 text-blue-600',
        Completed: 'bg-gray-100 text-gray-600',
    }

    const campaignStatusIcons: Record<string, React.ReactNode> = {
        Active: <CheckCircle size={13} />,
        Scheduled: <Clock size={13} />,
        Completed: <CheckCircle size={13} />,
    }

    const apiStatusStyles: Record<string, string> = {
        Approved: 'bg-emerald-100 text-emerald-700',
        Pending: 'bg-yellow-100 text-yellow-600',
        Denied: 'bg-red-100 text-red-600',
    }

    const [campaigns, setCampaigns] = useState([
        { name: 'Summer Sale Blast', status: 'Active', groupName: 'VIP Customers', groupSize: 12400, deliveryRate: '94%', scheduledStart: '2026-02-10 09:00' },
        { name: 'Re-engagement Push', status: 'Scheduled', groupName: 'Inactive Users', groupSize: 8750, deliveryRate: '—', scheduledStart: '2026-02-20 14:00' },
        { name: 'Product Launch', status: 'Completed', groupName: 'All Subscribers', groupSize: 50000, deliveryRate: '88%', scheduledStart: '2026-01-15 08:00' },
        { name: 'Flash Promo', status: 'Active', groupName: 'New Signups', groupSize: 3200, deliveryRate: '91%', scheduledStart: '2026-02-17 10:00' },
    ])

    const apiRequests = [
        { requestId: 'REQ-00421', requestedBy: 'james@company.com', timestamp: '2026-02-17 08:32', status: 'Approved', apiKey: '****412b' },
        { requestId: 'REQ-00422', requestedBy: 'sara@company.com', timestamp: '2026-02-17 09:15', status: 'Pending', apiKey: '****b9ef' },
        { requestId: 'REQ-00423', requestedBy: 'mike@company.com', timestamp: '2026-02-17 10:44', status: 'Denied', apiKey: '****35cd' },
        { requestId: 'REQ-00424', requestedBy: 'anna@company.com', timestamp: '2026-02-17 11:02', status: 'Approved', apiKey: '****7a1f' },
    ]

    const handleCampaignEdit = (updatedRow: Record<string, any>, index: number) => {
        setCampaigns((prev) => {
            const next = [...prev]
            next[index] = { ...next[index], ...updatedRow }
            return next
        })
    }

    const handleCampaignDelete = (_row: Record<string, any>, index: number) => {
        setCampaigns((prev) => prev.filter((_, i) => i !== index))
    }

    const campaignColumns = [
        { label: 'Name', key: 'name' },
        {
            label: 'Status', key: 'status',
            render: (value: string) => (
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md ${campaignStatusStyles[value]}`}>
                    {campaignStatusIcons[value]}
                    {value}
                </span>
            )
        },
        { label: 'Customer Group Name', key: 'groupName' },
        { label: 'Customer Group Size', key: 'groupSize', render: (value: number) => formatNumber(value) },
        { label: 'Delivery Rate', key: 'deliveryRate', centered: true },
        { label: 'Scheduled Start', key: 'scheduledStart' },
    ]

    // API requests table — no edit or delete, read-only
    const apiRequestColumns = [
        { label: 'Request ID', key: 'requestId' },
        { label: 'Requested By', key: 'requestedBy' },
        { label: 'Timestamp', key: 'timestamp' },
        {
            label: 'Status', key: 'status',
            render: (value: string) => (
                <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-md ${apiStatusStyles[value]}`}>
                    {value === 'Approved' && <CheckCircle size={13} />}
                    {value === 'Pending' && <Clock size={13} />}
                    {value === 'Denied' && <XCircle size={13} />}
                    {value}
                </span>
            )
        },
        { label: 'API Key', key: 'apiKey' },
    ]

    return (
        <main className="w-full md:w-[65vw] mx-auto space-y-6 md:space-y-10">

            {/* Header */}
            <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                <h1 className='text-xl md:text-3xl font-semibold'>General Overview</h1>
                <button className='self-start sm:self-auto px-3 py-2.5 md:px-4 md:py-3 bg-slate-900 text-xs text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap'>
                    CREATE A NEW CAMPAIGN
                </button>
            </div>

            {/* Stats */}
            <div className='space-y-3 md:space-y-4'>
                <p className='text-sm md:text-base text-gray-600'>Discover how your channels are performing with these key indicators.</p>
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
                    {stats.map(({ id, label, value, icon, iconClass }) => (
                        <div key={id} className="bg-white px-4 py-4 md:px-6 md:py-5 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                            <div className="flex gap-3 md:gap-4 items-start">
                                <span className={`${iconClass} flex-shrink-0`}>{icon}</span>
                                <div className="min-w-0">
                                    <p className="text-xs md:text-sm text-gray-600 mb-0.5 md:mb-1">{label}</p>
                                    <p className="text-lg md:text-3xl font-semibold text-gray-900 truncate">{formatNumber(value)}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chart */}
            <Dashboard />

            {/* Current Running Campaigns — edit + delete enabled */}
            <div className='space-y-3 md:space-y-4 bg-white p-4 md:p-6 rounded-lg border border-gray-200'>
                <div className='flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between'>
                    <div>
                        <h2 className='text-base md:text-xl font-semibold'>Current Running Campaigns</h2>
                        <p className='text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1'>Live and scheduled campaigns across all channels.</p>
                    </div>
                </div>
                <DataTable
                    columns={campaignColumns}
                    data={campaigns}
                    gridTemplateColumns="1.2fr 0.8fr 1fr 0.8fr 0.7fr 1fr"
                    showPagination={false}
                    onEdit={handleCampaignEdit}
                    onDelete={handleCampaignDelete}
                    deleteLabel={(row) => row.name}
                />
            </div>

            {/* Recent API Requests — read-only, no actions */}
            <div className='space-y-3 md:space-y-4 bg-white p-4 md:p-6 rounded-lg border border-gray-200'>
                <div>
                    <h2 className='text-base md:text-xl font-semibold'>Recent API Requests</h2>
                    <p className='text-xs md:text-sm text-gray-500 mt-0.5 md:mt-1'>Latest inbound requests made against your API keys.</p>
                </div>
                <DataTable
                    columns={apiRequestColumns}
                    data={apiRequests}
                    gridTemplateColumns="0.8fr 1.2fr 1fr 0.8fr 0.6fr"
                    showPagination={false}
                />
            </div>

        </main>
    )
}

export default DashboardPage